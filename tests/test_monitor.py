import tempfile
import unittest
import json
import os
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from uuid import uuid4

import joblib
import numpy as np
from fastapi.testclient import TestClient
from scipy.stats import ks_2samp

from sentinel.api import create_app
from sentinel.drift import compare_numeric, holm_flags, ks_distance, numeric_profile
from sentinel.engine import simulate
from sentinel.schema import ARTIFACTS, BATCH_SIZE, DEFAULT_CONTROLS, inspect_inputs, load_records
from sentinel.store import ModelChangedError, Store


class MonitoringTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.bundle = joblib.load(ARTIFACTS / "model.joblib")
        cls.records = load_records()

    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.store = Store(Path(temp.name) / "test.sqlite3", self.records, self.bundle)
        self.run = str(uuid4())
        self.store.create(self.run, warmup=False)

    def test_ties_constant_and_no_data(self):
        a = np.array([1, 1, 1, 2, 4, 5])
        b = np.array([0, 1, 4, 4, 4])
        self.assertAlmostEqual(ks_distance(a, b), ks_2samp(a, b).statistic)
        ref = {"numeric": {"x": numeric_profile(np.ones(200))}, "cutoff": 0.15}
        self.assertGreater(compare_numeric("x", np.zeros(128), ref)["psi"], 0)
        self.assertEqual(compare_numeric("x", [], ref)["status"], "insufficient")
        raw = self.records.iloc[:128].copy()
        raw.loc[0, "torque"] = np.inf
        raw.loc[1, "type"] = "new"
        clean, quality = inspect_inputs(raw)
        self.assertEqual(quality["torque"]["invalid"], 1)
        self.assertTrue(np.isnan(clean.loc[0, "torque"]))
        self.assertEqual(quality["type"]["invalid"], 1)

    def test_retry_and_concurrent_advances(self):
        def post(request):
            self.store.append(self.run, request, "normal", DEFAULT_CONTROLS)

        with ThreadPoolExecutor(max_workers=4) as pool:
            list(pool.map(post, ["same", "same", "two", "three"]))
        state = self.store.snapshot(self.run)
        self.assertEqual(state["batches"], 3)
        self.assertEqual([r["seq"] for r in state["history"]], [1, 2, 3])

    def test_label_delay_sources_and_reopen(self):
        original = self.store.append(self.run, "a", "normal", DEFAULT_CONTROLS)["latest"]
        self.assertIsNone(self.store.batch(self.run, 1)["performance"])
        for i in range(3):
            state = self.store.append(
                self.run, str(i), "cooling", DEFAULT_CONTROLS | {"air_delta": 4, "rpm_delta": -270}
            )
            self.assertAlmostEqual(state["latest"]["applied"]["air_delta"], 4 * (i + 1) / 3)
        released = self.store.batch(self.run, 1)
        self.assertEqual(released["released_seq"], 4)
        self.assertEqual(released["risk"], original["risk"])
        self.assertEqual(released["performance"]["rows"], BATCH_SIZE)
        state = self.store.release(self.run)
        self.assertEqual(state["pending"], 0)
        self.assertEqual(state["cohorts"]["recorded"]["labelled"], BATCH_SIZE)
        self.assertEqual(state["cohorts"]["simulated"]["labelled"], BATCH_SIZE * 3)
        reopened = Store(self.store.path, self.records, self.bundle)
        self.assertEqual(reopened.snapshot(self.run), state)
        self.assertEqual(reopened.release(self.run), state)

    def test_api_quality_evidence_and_acknowledgement(self):
        with TestClient(create_app(self.store)) as client:
            path = "/api/runs/" + self.run
            body = {"request_id": str(uuid4()), "scenario": "dropout", "controls": {"dropout": 100}}
            state = client.post(path + "/batches", json=body).json()
            self.assertEqual(state["latest"]["features"]["torque"]["status"], "insufficient")
            self.assertEqual(state["latest"]["origin"], "recorded")
            item = next(i for i in state["incidents"] if i["kind"] == "quality")
            self.assertEqual(item["value"], 1)
            updated = client.post(path + f"/incidents/{item['id']}/acknowledge").json()
            self.assertTrue(
                next(i for i in updated["incidents"] if i["id"] == item["id"])["acknowledged"]
            )
            self.assertEqual(client.post(path + "/batches", json=body).json()["batches"], 1)
            body["controls"]["dropout"] = 101
            self.assertEqual(client.post(path + "/batches", json=body).status_code, 422)
            self.assertEqual(client.get(path + "/batches/9").status_code, 404)

    def test_model_and_benchmark_support(self):
        meta = self.bundle["metadata"]
        self.assertEqual(meta["holdout"]["positives"], 39)
        self.assertEqual(meta["holdout"]["rows"], 2000)
        self.assertEqual(sum(map(sum, meta["holdout"]["confusion_matrix"])), 2000)
        self.assertLess(
            meta["benchmark"]["calibrated_rule"]["false_alerts"],
            meta["benchmark"]["reference_rule"]["false_alerts"],
        )

    def test_control_change_scores_the_same_rows(self):
        args = (self.records, self.bundle, 42, 5)
        base = simulate(*args, DEFAULT_CONTROLS, "normal", 1)[0]
        edited = simulate(
            *args, DEFAULT_CONTROLS | {"air_delta": 4, "rpm_delta": -270}, "custom", 1
        )[0]
        self.assertEqual(base["risk"], edited["unedited_risk"])
        self.assertNotEqual(edited["risk"], edited["unedited_risk"])

    def test_shared_histograms_and_input_quality(self):
        state = self.store.append(self.run, "drop", "dropout", DEFAULT_CONTROLS | {"dropout": 100})
        missing = state["latest"]["features"]["torque"]
        self.assertEqual(sum(missing["histogram"]["current"]), 0)
        self.assertEqual(sum(missing["histogram"]["reference"]), 1500)
        self.assertEqual(missing["status"], "insufficient")
        score = state["latest"]["features"]["score"]["histogram"]
        self.assertEqual(len(score["reference"]), len(score["cuts"]) + 1)
        self.assertEqual(sum(score["current"]), BATCH_SIZE)
        _, quality = inspect_inputs(self.records.iloc[:128].drop(columns=["rpm"]))
        self.assertTrue(quality["rpm"]["absent"])
        self.assertEqual(quality["rpm"]["missing_rate"], 1)
        ref = {"numeric": {"x": numeric_profile(np.ones(200))}, "cutoff": 0.15}
        self.assertTrue(compare_numeric("x", np.zeros(128), ref)["new_value_observed"])
        self.assertEqual(holm_flags({"a": 0.005, "b": 0.026, "c": 0.04}), {"a"})
        self.assertEqual(self.bundle["metadata"]["quality_benchmark"]["median_delay_batches"], 1)

    def test_saved_cli_run_matches_the_dashboard_api(self):
        env = {**os.environ, "SENTINEL_DB": str(self.store.path)}
        args = [sys.executable, "-m", "sentinel.demo"]

        def cli(*options):
            return json.loads(subprocess.check_output([*args, *options, "--json"], env=env))

        saved = cli("--save")
        run = saved["run"]["id"]
        with TestClient(create_app(self.store)) as client:
            self.assertEqual(saved, client.get("/api/runs/" + run).json())
            self.store.append(run, "dashboard-step", "normal", DEFAULT_CONTROLS)
            self.assertEqual(cli("--show", run), client.get("/api/runs/" + run).json())

    def test_saved_run_keeps_its_original_threshold_and_baseline(self):
        self.store.append(self.run, "first", "normal", DEFAULT_CONTROLS)
        replacement = dict(
            self.bundle, threshold=0, metadata=self.bundle["metadata"] | {"fingerprint": "other"}
        )
        updated_server = Store(self.store.path, self.records, replacement)
        self.assertEqual(updated_server.snapshot(self.run)["model"], self.bundle["metadata"])
        with self.assertRaises(ModelChangedError):
            updated_server.append(self.run, "next", "normal", DEFAULT_CONTROLS)
        updated_server.release(self.run)
        batch = updated_server.batch(self.run, 1)
        predicted_positive = sum(row[1] for row in batch["performance"]["confusion_matrix"])
        self.assertEqual(predicted_positive, round(batch["flag_rate"] * BATCH_SIZE))


if __name__ == "__main__":
    unittest.main()
