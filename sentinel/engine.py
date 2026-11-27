import numpy as np

from .drift import inspect_drift
from .schema import (
    BATCH_SIZE,
    NUMERIC,
    QUALITY_LIMIT,
    affected_quality,
    inspect_inputs,
    model_inputs,
)


NAMES = {
    **{key: meta[0] for key, meta in NUMERIC.items()},
    "type": "Product type",
    "score": "Failure score",
}


def synthetic_outcomes(physical, rng):
    """Transparent independent counterfactual outcome model inspired by UCI's failure modes."""
    gap = physical["process"] - physical["air"]
    power = physical["rpm"] * physical["torque"] * 2 * np.pi / 60
    stress = physical["torque"] * physical["wear"]
    limit = physical["type"].map({"L": 11000, "M": 12000, "H": 13000})
    wear = physical["wear"]
    wear_event = wear.between(200, 240) & (rng.random(len(wear)) < 0.35)
    failure = ((gap < 8.6) & (physical["rpm"] < 1380)) | (power < 3500) | (power > 9000)
    failure |= (stress > limit) | wear_event | (rng.random(len(wear)) < 0.001)
    return failure.astype(int).to_numpy()


def simulate(records, bundle, seed, seq, controls, scenario, streak):
    replay = records.iloc[8000:]
    # Take adjacent observations in file order. Repeat only after completing the tail.
    start = (seed % len(replay) + (seq - 1) * BATCH_SIZE) % len(replay)
    indices = (np.arange(BATCH_SIZE) + start) % len(replay)
    physical = replay.iloc[indices].copy().reset_index(drop=True)
    rng = np.random.default_rng([seed, seq])
    factor = min(1, streak / 3) if scenario == "cooling" else 1
    applied = dict(controls)
    for key, column in [
        ("air_delta", "air"),
        ("rpm_delta", "rpm"),
        ("torque_delta", "torque"),
        ("wear_delta", "wear"),
    ]:
        applied[key] = controls[key] * factor
        physical[column] = (physical[column] + applied[key]).clip(lower=0)
    changed = any(
        applied[key] != 0 for key in ("air_delta", "rpm_delta", "torque_delta", "wear_delta")
    )
    labels = synthetic_outcomes(physical, rng) if changed else physical["failure"].to_numpy()
    source = "simulated" if changed else "recorded"
    observed = physical.copy()
    missing_count = int(round(BATCH_SIZE * controls["dropout"] / 100))
    observed.loc[rng.choice(BATCH_SIZE, missing_count, replace=False), "torque"] = np.nan
    clean, quality = inspect_inputs(observed)
    scores = bundle["model"].predict_proba(model_inputs(clean))[:, 1]
    unedited_risk = float(scores.mean())
    if changed or missing_count:
        original, _ = inspect_inputs(replay.iloc[indices])
        unedited_risk = float(bundle["model"].predict_proba(model_inputs(original))[:, 1].mean())
    details = inspect_drift(clean, scores, bundle["reference"])
    alarms = []
    for key, fraction in affected_quality(quality, BATCH_SIZE).items():
        counts = quality[key]
        alarms.append(
            {
                "kind": "quality",
                "feature": key,
                "severity": "critical",
                "title": f"{NAMES[key]} quality alert",
                "measure": "Missing or invalid share",
                "value": fraction,
                "limit": QUALITY_LIMIT,
                "unit": "share",
                "detail": f"{counts['missing']} missing and {counts['invalid']} invalid of {BATCH_SIZE} readings.",
            }
        )
    for key, result in details.items():
        if result["status"] == "shift":
            alarms.append(
                {
                    "kind": "output" if key == "score" else "input",
                    "feature": key,
                    "severity": "warning",
                    "title": f"{NAMES[key]} distribution shifted",
                    "measure": result["metric"],
                    "value": result["score"],
                    "limit": result["cutoff"],
                    "unit": "distance",
                    "detail": f"{result['valid']} valid readings compared with the frozen reference.",
                }
            )
    stats = {
        key: (float(clean[key].mean()) if clean[key].notna().any() else None) for key in NUMERIC
    }
    result = {
        "seq": seq,
        "scenario": scenario,
        "controls": controls,
        "applied": applied,
        "threshold": bundle["threshold"],
        "reference_f1": bundle["metadata"]["reference"]["f1"],
        "streak": streak,
        "origin": source,
        "rows": BATCH_SIZE,
        "sensors": stats,
        "risk": float(scores.mean()),
        "unedited_risk": unedited_risk,
        "flag_rate": float((scores >= bundle["threshold"]).mean()),
        "output_drift": details["score"]["score"],
        "input_flags": sum(x["kind"] == "input" for x in alarms),
        "quality_flags": sum(x["kind"] == "quality" for x in alarms),
        "features": details,
        "quality": quality,
    }
    return result, scores.tolist(), labels.tolist(), alarms
