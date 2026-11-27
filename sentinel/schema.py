from pathlib import Path

import numpy as np
import pandas as pd


ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data" / "ai4i2020.csv"
ARTIFACTS = ROOT / "artifacts"
BATCH_SIZE = 128
QUALITY_LIMIT = 0.05
MODEL_ID = "mill-rf-v1"
NUMERIC = {
    "air": ("Air temperature", "K", 270, 330),
    "process": ("Process temperature", "K", 275, 360),
    "rpm": ("Spindle speed", "rpm", 200, 4500),
    "torque": ("Torque", "Nm", 1, 130),
    "wear": ("Tool wear", "min", 0, 600),
}
FEATURES = [*NUMERIC, "type"]
CSV_COLUMNS = {
    "Air temperature [K]": "air",
    "Process temperature [K]": "process",
    "Rotational speed [rpm]": "rpm",
    "Torque [Nm]": "torque",
    "Tool wear [min]": "wear",
    "Type": "type",
    "Machine failure": "failure",
}
DEFAULT_CONTROLS = {
    "air_delta": 0.0,
    "rpm_delta": 0,
    "torque_delta": 0.0,
    "wear_delta": 0,
    "dropout": 0.0,
}


def load_records():
    return pd.read_csv(DATA, usecols=list(CSV_COLUMNS)).rename(columns=CSV_COLUMNS)


def inspect_inputs(raw):
    """Preserve quality evidence before the prediction pipeline imputes any values."""
    clean = raw.reindex(columns=FEATURES).copy()
    quality = {}
    for key, (_, _, low, high) in NUMERIC.items():
        values = pd.to_numeric(clean[key], errors="coerce")
        missing = clean[key].isna()
        invalid = ~missing & ~values.between(low, high)
        quality[key] = {"missing": int(missing.sum()), "invalid": int(invalid.sum())}
        clean[key] = values.mask(invalid)
    missing = clean["type"].isna()
    unknown = ~missing & ~clean["type"].isin(["L", "M", "H"])
    quality["type"] = {"missing": int(missing.sum()), "invalid": int(unknown.sum())}
    clean["type"] = clean["type"].fillna("Missing").astype(str)
    for key, counts in quality.items():
        counts["absent"] = key not in raw.columns
        counts["missing_rate"] = counts["missing"] / len(raw) if len(raw) else None
        counts["invalid_rate"] = counts["invalid"] / len(raw) if len(raw) else None
    return clean, quality


def affected_quality(quality, size):
    if not size:
        return {}
    shares = {
        key: (counts["missing"] + counts["invalid"]) / size for key, counts in quality.items()
    }
    return {key: share for key, share in shares.items() if share >= QUALITY_LIMIT}


def model_inputs(clean):
    values = clean[FEATURES].copy()
    values["cooling_gap"] = values["process"] - values["air"]
    values["power_kw"] = values["torque"] * values["rpm"] * (2 * np.pi / 60000)
    values["wear_load"] = values["wear"] * values["torque"]
    return values
