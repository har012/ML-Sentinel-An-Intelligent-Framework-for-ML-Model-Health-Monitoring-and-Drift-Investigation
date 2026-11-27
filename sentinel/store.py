import json
import os
import sqlite3
from contextlib import contextmanager
from datetime import datetime, timezone
from pathlib import Path
from uuid import UUID
import joblib

from .engine import simulate
from .schema import ARTIFACTS, ROOT, BATCH_SIZE, DEFAULT_CONTROLS, MODEL_ID, load_records
from .train import performance


class ModelChangedError(Exception):
    pass


def now():
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def encode(value):
    return json.dumps(value, separators=(",", ":"), allow_nan=False)


class Store:
    @classmethod
    def open(cls, path=None):
        location = path or os.environ.get("SENTINEL_DB", ROOT / ".runtime" / "sentinel.sqlite3")
        return cls(location, load_records(), joblib.load(ARTIFACTS / "model.joblib"))

    def __init__(self, path, records, bundle):
        self.path, self.records, self.bundle = Path(path), records, bundle
        self.path.parent.mkdir(parents=True, exist_ok=True)
        with self.connection() as db:
            db.execute("PRAGMA journal_mode=WAL")
            db.executescript("""
                CREATE TABLE IF NOT EXISTS runs (
                    id TEXT PRIMARY KEY, created TEXT NOT NULL, seed INTEGER NOT NULL, model TEXT NOT NULL,
                    metadata TEXT NOT NULL);
                CREATE TABLE IF NOT EXISTS batches (
                    run TEXT NOT NULL REFERENCES runs(id), seq INTEGER NOT NULL, request TEXT NOT NULL,
                    data TEXT NOT NULL, scores TEXT NOT NULL, outcomes TEXT NOT NULL, origin TEXT NOT NULL,
                    released_at TEXT, released_seq INTEGER, metrics TEXT, tp INTEGER, fp INTEGER, fn INTEGER,
                    PRIMARY KEY(run,seq), UNIQUE(run,request));
                CREATE TABLE IF NOT EXISTS incidents (
                    id INTEGER PRIMARY KEY, run TEXT NOT NULL, seq INTEGER NOT NULL, evidence TEXT NOT NULL,
                    acknowledged TEXT, FOREIGN KEY(run,seq) REFERENCES batches(run,seq));
                CREATE INDEX IF NOT EXISTS incident_run ON incidents(run,seq);
            """)
            if "metadata" not in {row["name"] for row in db.execute("PRAGMA table_info(runs)")}:
                db.execute("ALTER TABLE runs ADD COLUMN metadata TEXT")
                db.execute(
                    "UPDATE runs SET metadata=? WHERE model=?",
                    (encode(bundle["metadata"]), MODEL_ID),
                )

    @contextmanager
    def connection(self):
        db = sqlite3.connect(self.path, timeout=20)
        db.row_factory = sqlite3.Row
        db.execute("PRAGMA foreign_keys=ON")
        try:
            with db:
                yield db
        finally:
            db.close()

    def require_run(self, db, run):
        row = db.execute("SELECT * FROM runs WHERE id=?", (run,)).fetchone()
        if row is None:
            raise KeyError("Run not found")
        return row

    def create(self, run, warmup=True, seed=None):
        with self.connection() as db:
            db.execute("BEGIN IMMEDIATE")
            if db.execute("SELECT 1 FROM runs WHERE id=?", (run,)).fetchone() is None:
                if seed is None:
                    seed = UUID(run).int % (2**31)
                db.execute(
                    "INSERT INTO runs(id,created,seed,model,metadata) VALUES(?,?,?,?,?)",
                    (run, now(), seed, MODEL_ID, encode(self.bundle["metadata"])),
                )
                for seq in range(1, 9 if warmup else 1):
                    self._append(db, run, seed, f"initial-{seq}", "normal", DEFAULT_CONTROLS)
        return self.snapshot(run)

    def _append(self, db, run, seed, request, scenario, controls):
        prev = db.execute(
            "SELECT seq,data FROM batches WHERE run=? ORDER BY seq DESC LIMIT 1", (run,)
        ).fetchone()
        seq = prev["seq"] + 1 if prev else 1
        previous = json.loads(prev["data"]) if prev else {}
        same = previous.get("scenario") == scenario and previous.get("controls") == controls
        streak = previous["streak"] + 1 if same else 1
        result, scores, labels, alerts = simulate(
            self.records, self.bundle, seed, seq, controls, scenario, streak
        )
        result["created"] = now()
        db.execute(
            "INSERT INTO batches(run,seq,request,data,scores,outcomes,origin) VALUES(?,?,?,?,?,?,?)",
            (run, seq, request, encode(result), encode(scores), encode(labels), result["origin"]),
        )
        self.insert_alerts(db, run, seq, alerts)
        self._release(db, run, seq - 3, seq)

    def append(self, run, request, scenario, controls):
        with self.connection() as db:
            db.execute("BEGIN IMMEDIATE")
            row = self.require_run(db, run)
            if not db.execute(
                "SELECT 1 FROM batches WHERE run=? AND request=?", (run, request)
            ).fetchone():
                original = json.loads(row["metadata"] or "{}")
                if original.get("fingerprint") != self.bundle["metadata"].get("fingerprint"):
                    raise ModelChangedError(
                        "This run uses an earlier baseline. Start a new run to score with the current model."
                    )
                self._append(db, run, row["seed"], request, scenario, controls)
        return self.snapshot(run)

    def insert_alerts(self, db, run, seq, alerts):
        db.executemany(
            "INSERT INTO incidents(run,seq,evidence) VALUES(?,?,?)",
            [(run, seq, encode(alert)) for alert in alerts],
        )

    def _release(self, db, run, through, arrival):
        pending = db.execute(
            "SELECT * FROM batches WHERE run=? AND seq<=? AND released_at IS NULL", (run, through)
        ).fetchall()
        for row in pending:
            data = json.loads(row["data"])
            metrics = performance(
                json.loads(row["outcomes"]),
                json.loads(row["scores"]),
                data.get("threshold", self.bundle["threshold"]),
            )
            (_, fp), (fn, tp) = metrics["confusion_matrix"]
            db.execute(
                """UPDATE batches SET released_at=?,released_seq=?,metrics=?,tp=?,fp=?,fn=?
                          WHERE run=? AND seq=?""",
                (now(), arrival, encode(metrics), tp, fp, fn, run, row["seq"]),
            )
            limit = max(
                0, data.get("reference_f1", self.bundle["metadata"]["reference"]["f1"]) - 0.10
            )
            if metrics["positives"] >= 5 and metrics["f1"] < limit:
                self.insert_alerts(
                    db,
                    run,
                    row["seq"],
                    [
                        {
                            "kind": "performance",
                            "feature": "f1",
                            "severity": "warning",
                            "title": "Labelled F1 below limit",
                            "measure": "F1",
                            "value": metrics["f1"],
                            "limit": limit,
                            "unit": "score",
                            "detail": f"{metrics['positives']} positive {row['origin']} outcomes. Labels released at batch {arrival}.",
                        }
                    ],
                )

    def release(self, run):
        with self.connection() as db:
            db.execute("BEGIN IMMEDIATE")
            self.require_run(db, run)
            last = db.execute(
                "SELECT COALESCE(MAX(seq),0) FROM batches WHERE run=?", (run,)
            ).fetchone()[0]
            self._release(db, run, last, last)
        return self.snapshot(run)

    def acknowledge(self, run, incident):
        with self.connection() as db:
            changed = db.execute(
                "UPDATE incidents SET acknowledged=COALESCE(acknowledged,?) WHERE run=? AND id=?",
                (now(), run, incident),
            )
            if not changed.rowcount:
                raise KeyError("Incident not found")
        return self.snapshot(run)

    def batch(self, run, seq):
        with self.connection() as db:
            row = db.execute("SELECT * FROM batches WHERE run=? AND seq=?", (run, seq)).fetchone()
            if row is None:
                raise KeyError("Batch not found")
            return dict(
                json.loads(row["data"]),
                released_at=row["released_at"],
                released_seq=row["released_seq"],
                performance=json.loads(row["metrics"]) if row["metrics"] else None,
            )

    def list_runs(self):
        with self.connection() as db:
            return [
                dict(row)
                for row in db.execute("""
                SELECT r.id,r.created,r.model,COUNT(b.seq) AS batches FROM runs r
                LEFT JOIN batches b ON b.run=r.id GROUP BY r.id ORDER BY r.created DESC,r.rowid DESC""")
            ]

    def snapshot(self, run):
        with self.connection() as db:
            db.execute("BEGIN")
            info = dict(self.require_run(db, run))
            model = json.loads(info.pop("metadata") or "{}")
            rows = db.execute(
                """SELECT data,released_at,metrics FROM batches WHERE run=?
                                 ORDER BY seq DESC LIMIT 64""",
                (run,),
            ).fetchall()
            history, latest = [], None
            for row in reversed(rows):
                latest = json.loads(row["data"])
                perf = json.loads(row["metrics"]) if row["metrics"] else None
                history.append(
                    {
                        key: latest[key]
                        for key in (
                            "seq",
                            "risk",
                            "flag_rate",
                            "output_drift",
                            "input_flags",
                            "quality_flags",
                            "scenario",
                            "origin",
                        )
                    }
                    | {
                        "released": bool(row["released_at"]),
                        "f1": perf["f1"] if perf and perf["positives"] >= 5 else None,
                        "sensor_distances": {
                            key: detail["score"]
                            for key, detail in latest["features"].items()
                            if key != "score"
                        },
                    }
                )
            incidents = [
                dict(
                    json.loads(row["evidence"]),
                    id=row["id"],
                    seq=row["seq"],
                    acknowledged=row["acknowledged"],
                )
                for row in db.execute(
                    "SELECT * FROM incidents WHERE run=? ORDER BY id DESC", (run,)
                )
            ]
            groups = db.execute(
                """SELECT origin,COUNT(*) AS n,COUNT(released_at) AS done,
                                   SUM(tp) AS tp,SUM(fp) AS fp,SUM(fn) AS fn FROM batches WHERE run=? GROUP BY origin""",
                (run,),
            ).fetchall()
            cohorts = {}
            for group in groups:
                tp, fp, fn = [group[k] or 0 for k in ("tp", "fp", "fn")]
                enough = tp + fn >= 5
                cohorts[group["origin"]] = {
                    "labelled": group["done"] * BATCH_SIZE,
                    "total": group["n"] * BATCH_SIZE,
                    "positives": tp + fn,
                    "prevalence": (tp + fn) / (group["done"] * BATCH_SIZE)
                    if group["done"]
                    else None,
                    "f1": 2 * tp / (2 * tp + fp + fn) if enough else None,
                    "recall": tp / (tp + fn) if enough else None,
                    "precision": tp / (tp + fp) if enough and tp + fp else None,
                }
            return {
                "run": info,
                "model": model,
                "history": history,
                "latest": latest,
                "incidents": incidents,
                "cohorts": cohorts,
                "pending": sum(g["n"] - g["done"] for g in groups),
                "batches": sum(g["n"] for g in groups),
            }
