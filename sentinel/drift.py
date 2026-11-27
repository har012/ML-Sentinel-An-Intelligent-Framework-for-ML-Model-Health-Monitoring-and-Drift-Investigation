"""Effect sizes, reference-fitted comparisons, and small-batch alert calibration."""

import numpy as np
from scipy.stats import ks_2samp

from .schema import BATCH_SIZE, NUMERIC, affected_quality, inspect_inputs


def numeric_profile(values):
    values = np.sort(np.asarray(values, dtype=float))
    interior = np.unique(np.quantile(values, np.arange(1, 10) / 10))
    constant = float(values[0]) if values[0] == values[-1] else None
    profile = {"sample": values, "edges": np.r_[-np.inf, interior, np.inf], "constant": constant}
    profile["counts"] = bin_counts(values, profile)
    return profile


def bin_counts(values, profile):
    point = profile["constant"]
    if point is not None:
        return np.array([(values < point).sum(), (values == point).sum(), (values > point).sum()])
    return np.histogram(values, bins=profile["edges"])[0]


def ks_distance(sorted_reference, current):
    """Evaluate both empirical CDFs at the left and right of each observed step."""
    current = np.sort(current)
    left = np.searchsorted(sorted_reference, current, side="left") / len(sorted_reference)
    right = np.searchsorted(sorted_reference, current, side="right") / len(sorted_reference)
    current_left = np.searchsorted(current, current, side="left") / len(current)
    current_right = np.searchsorted(current, current, side="right") / len(current)
    return float(
        max(
            np.max(current_right - right),
            np.max(left - current_left),
            np.max(current_left - left),
            np.max(right - current_right),
        )
    )


def type_distance(reference, values):
    names, counts = np.unique(values, return_counts=True)
    current = dict(zip(names, counts / len(values)))
    return float(
        sum(
            abs(reference.get(name, 0) - current.get(name, 0))
            for name in set(reference) | set(current)
        )
        / 2
    )


def make_reference(clean, probabilities, seed=2701):
    arrays = {name: clean[name].to_numpy() for name in NUMERIC}
    arrays["score"] = probabilities
    numeric = {key: numeric_profile(values) for key, values in arrays.items()}
    types = clean["type"].to_numpy()
    categories = clean["type"].value_counts(normalize=True).to_dict()
    maxima, means = [], []
    rng = np.random.default_rng(seed)
    for _ in range(320):
        indices = rng.choice(len(clean), BATCH_SIZE, replace=True)
        scores = [
            ks_distance(numeric[key]["sample"], values[indices]) for key, values in arrays.items()
        ]
        scores.append(type_distance(categories, types[indices]))
        maxima.append(max(scores))
        means.append(float(probabilities[indices].mean()))
    return {
        "numeric": numeric,
        "categories": categories,
        "cutoff": float(max(0.10, np.quantile(maxima, 0.95, method="higher"))),
        "risk_band": np.quantile(means, [0.025, 0.975]).tolist(),
        "mean_risk": float(probabilities.mean()),
        "size": len(clean),
    }


def compare_numeric(key, values, reference):
    values = np.asarray(values, dtype=float)
    values = values[np.isfinite(values)]
    profile = reference["numeric"][key]
    cutoff = reference["cutoff"]
    counts = bin_counts(values, profile)
    result = {
        "metric": "KS distance",
        "cutoff": cutoff,
        "valid": len(values),
        "reference_valid": len(profile["sample"]),
        "new_value_observed": bool(
            profile["constant"] is not None and np.any(values != profile["constant"])
        ),
        "histogram": {
            "cuts": profile["edges"][1:-1].tolist(),
            "constant": profile["constant"],
            "reference": profile["counts"].tolist(),
            "current": counts.tolist(),
        },
        "reference_mean": float(profile["sample"].mean()),
        "score": None,
        "psi": None,
        "current_mean": None,
        "status": "insufficient",
    }
    if len(values) < BATCH_SIZE // 2:
        return result
    ref = profile["counts"] + 0.5
    cur = counts + 0.5
    ref, cur = ref / ref.sum(), cur / cur.sum()
    distance = ks_distance(profile["sample"], values)
    result.update(
        score=distance,
        psi=float(np.sum((cur - ref) * np.log(cur / ref))),
        current_mean=float(values.mean()),
        status="shift" if distance > cutoff else "stable",
    )
    return result


def inspect_drift(clean, probabilities, reference):
    details = {key: compare_numeric(key, clean[key], reference) for key in NUMERIC}
    types = clean.loc[clean["type"] != "Missing", "type"].to_numpy()
    distance = (
        type_distance(reference["categories"], types) if len(types) >= BATCH_SIZE // 2 else None
    )
    status = (
        "insufficient"
        if distance is None
        else ("shift" if distance > reference["cutoff"] else "stable")
    )
    details["type"] = {
        "metric": "Total variation",
        "score": distance,
        "psi": None,
        "cutoff": reference["cutoff"],
        "valid": len(types),
        "reference_valid": reference["size"],
        "unseen_categories": sorted(set(types) - set(reference["categories"])),
        "status": status,
        "reference_shares": reference["categories"],
        "current_shares": clean.loc[clean["type"] != "Missing", "type"]
        .value_counts(normalize=True)
        .to_dict(),
    }
    details["score"] = compare_numeric("score", probabilities, reference)
    return details


def holm_flags(pvalues, alpha=0.05):
    """Holm's step-down family-wise error correction for one batch."""
    flagged = set()
    for rank, (name, pvalue) in enumerate(sorted(pvalues.items(), key=lambda pair: pair[1])):
        if pvalue > alpha / (len(pvalues) - rank):
            break
        flagged.add(name)
    return flagged


def benchmark_quality(clean, seed=417, trials=60):
    rng = np.random.default_rng(seed)
    delays, stable_alerts, affected = [], 0, 0
    for _ in range(trials):
        first = None
        for step, share in enumerate([0, 0.02, 0.08, 0.20, 1]):
            batch = clean.iloc[rng.choice(len(clean), BATCH_SIZE)].copy().reset_index(drop=True)
            batch.loc[
                rng.choice(BATCH_SIZE, round(BATCH_SIZE * share), replace=False), "torque"
            ] = np.nan
            _, quality = inspect_inputs(batch)
            flagged = affected_quality(quality, len(batch))
            if not step:
                stable_alerts += bool(flagged)
            elif "torque" in flagged:
                affected += 1
                if first is None:
                    first = step - 1
        if first is not None:
            delays.append(first)
    return {
        "episodes": trials,
        "stable_alerts": stable_alerts,
        "detected": len(delays),
        "affected_batches": trials * 4,
        "flagged_batches": affected,
        "median_delay_batches": float(np.median(delays)) if delays else None,
    }


def benchmark(clean, reference, seed=913, trials=60):
    """Compare three rules on identical five-sensor batches with known injections."""
    rng = np.random.default_rng(seed)
    legacy = {}
    for key in NUMERIC:
        sample = reference["numeric"][key]["sample"]
        edges = np.unique(np.quantile(sample, np.linspace(0, 1, 11)))
        if len(edges) >= 3:
            edges[0], edges[-1] = -np.inf, np.inf
            legacy[key] = (edges, np.clip(np.histogram(sample, edges)[0] / len(sample), 1e-6, None))
    tallies = {
        name: {
            "false_alerts": 0,
            "hits": 0,
            "feature_tp": 0,
            "feature_fp": 0,
            "feature_fn": 0,
            "delays": [],
        }
        for name in ("reference_rule", "holm_rule", "calibrated_rule")
    }
    for _ in range(trials):
        first = {}
        for step, shift in enumerate([0, 0.10, 0.30, 0.70, 1.50]):
            batch = clean.iloc[rng.choice(len(clean), BATCH_SIZE)].copy()
            batch["air"] += shift
            flags = {key: set() for key in tallies}
            pvalues = {}
            for key in NUMERIC:
                values = batch[key].to_numpy()
                result = compare_numeric(key, values, reference)
                test = ks_2samp(reference["numeric"][key]["sample"], values)
                pvalues[key] = test.pvalue
                psi = 0
                if key in legacy:
                    edges, ref_pct = legacy[key]
                    cur_pct = np.clip(np.histogram(values, edges)[0] / len(values), 1e-6, None)
                    psi = np.sum((cur_pct - ref_pct) * np.log(cur_pct / ref_pct))
                if test.pvalue < 0.05 or psi >= 0.2:
                    flags["reference_rule"].add(key)
                if result["status"] == "shift":
                    flags["calibrated_rule"].add(key)
            flags["holm_rule"] = holm_flags(pvalues)
            for name, found in flags.items():
                tally = tallies[name]
                truth = {"air"} if step else set()
                tally["feature_tp"] += len(found & truth)
                tally["feature_fp"] += len(found - truth)
                tally["feature_fn"] += len(truth - found)
                if not step:
                    tally["false_alerts"] += bool(found)
                elif "air" in found and name not in first:
                    first[name] = step - 1
        for name, delay in first.items():
            tallies[name]["hits"] += 1
            tallies[name]["delays"].append(delay)
    result = {}
    for name, t in tallies.items():
        result[name] = {
            "stable_batches": trials,
            "false_alerts": t["false_alerts"],
            "false_alert_rate": t["false_alerts"] / trials,
            "episodes_detected": t["hits"],
            "feature_precision": t["feature_tp"] / max(1, t["feature_tp"] + t["feature_fp"]),
            "feature_recall": t["feature_tp"] / max(1, t["feature_tp"] + t["feature_fn"]),
            "median_delay_batches": float(np.median(t["delays"])) if t["delays"] else None,
        }
    return result
