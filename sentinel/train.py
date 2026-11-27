"""Train and evaluate the frozen milling-machine model: python -m sentinel.train."""

import hashlib
import json
import os
import tempfile
from importlib.metadata import version
from pathlib import Path

import joblib
import numpy as np
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestClassifier
from sklearn.impute import SimpleImputer
from sklearn.metrics import (
    average_precision_score,
    confusion_matrix,
    f1_score,
    precision_recall_curve,
    precision_score,
    recall_score,
)
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder

from .drift import benchmark, benchmark_quality, make_reference
from .schema import (
    ARTIFACTS,
    BATCH_SIZE,
    DATA,
    MODEL_ID,
    NUMERIC,
    inspect_inputs,
    load_records,
    model_inputs,
)


def performance(labels, scores, threshold):
    labels = np.asarray(labels, dtype=int)
    scores = np.asarray(scores, dtype=float)
    predicted = scores >= threshold
    positives = int(labels.sum())
    return {
        "rows": len(labels),
        "positives": positives,
        "precision": float(precision_score(labels, predicted, zero_division=0))
        if predicted.any()
        else None,
        "recall": float(recall_score(labels, predicted, zero_division=0)) if positives else None,
        "f1": float(f1_score(labels, predicted, zero_division=0)) if positives else None,
        "average_precision": float(average_precision_score(labels, scores)) if positives else None,
        "confusion_matrix": confusion_matrix(labels, predicted, labels=[0, 1]).tolist(),
    }


def train():
    records = load_records()
    clean, _ = inspect_inputs(records)
    x = model_inputs(clean)
    y = records["failure"].to_numpy()
    preprocess = ColumnTransformer(
        [
            (
                "numeric",
                SimpleImputer(strategy="median"),
                [*NUMERIC, "cooling_gap", "power_kw", "wear_load"],
            ),
            ("product", OneHotEncoder(handle_unknown="ignore", sparse_output=False), ["type"]),
        ]
    )
    pipeline = Pipeline(
        [
            ("features", preprocess),
            (
                "forest",
                RandomForestClassifier(
                    n_estimators=96,
                    max_depth=9,
                    min_samples_leaf=3,
                    random_state=42,
                    class_weight="balanced_subsample",
                    n_jobs=1,
                ),
            ),
        ]
    )
    pipeline.fit(x.iloc[:5000], y[:5000])
    scores = pipeline.predict_proba(x)[:, 1]
    precision, recall, thresholds = precision_recall_curve(y[5000:6500], scores[5000:6500])
    f1 = 2 * precision[:-1] * recall[:-1] / np.maximum(precision[:-1] + recall[:-1], 1e-12)
    threshold = float(thresholds[np.argmax(f1)])
    ref_rows = slice(6500, 8000)
    reference = make_reference(clean.iloc[ref_rows], scores[ref_rows])
    evidence = {
        "model_id": MODEL_ID,
        "algorithm": "Random forest",
        "trees": 96,
        "seed": 42,
        "fingerprint": joblib.hash((pipeline, threshold, reference)),
        "dataset_sha256": hashlib.sha256(DATA.read_bytes()).hexdigest(),
        "versions": {
            pkg: version(pkg) for pkg in ("scikit-learn", "numpy", "pandas", "scipy", "joblib")
        },
        "split_rows": {"training": 5000, "validation": 1500, "reference": 1500, "test": 2000},
        "threshold": threshold,
        "batch_size": BATCH_SIZE,
        "drift_cutoff": reference["cutoff"],
        "reference_risk": reference["mean_risk"],
        "risk_band": reference["risk_band"],
        "reference_flag_rate": float((scores[ref_rows] >= threshold).mean()),
        "validation": performance(y[5000:6500], scores[5000:6500], threshold),
        "reference": performance(y[ref_rows], scores[ref_rows], threshold),
        "holdout": performance(y[8000:], scores[8000:], threshold),
        "benchmark": benchmark(clean.iloc[ref_rows], reference),
        "quality_benchmark": benchmark_quality(clean.iloc[ref_rows]),
    }
    artifact = {
        "model": pipeline,
        "threshold": threshold,
        "reference": reference,
        "metadata": evidence,
    }
    ARTIFACTS.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(dir=ARTIFACTS) as temp:
        path = Path(temp)
        joblib.dump(artifact, path / "model.joblib", compress=3)
        (path / "training.json").write_text(json.dumps(evidence, indent=2) + "\n", encoding="utf-8")
        os.replace(path / "model.joblib", ARTIFACTS / "model.joblib")
        os.replace(path / "training.json", ARTIFACTS / "training.json")
    return evidence


if __name__ == "__main__":
    print(json.dumps(train(), indent=2))
