"""Reproduce the supplementary tables from the bundled model. Run from any directory."""
from pathlib import Path
import hashlib
import json
import sys
import tempfile
import argparse
from unittest.mock import patch

import joblib
import numpy as np
import pandas as pd
from sklearn.metrics import average_precision_score, roc_auc_score
from scipy.stats import binomtest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))
from sentinel.schema import ARTIFACTS, DATA, load_records, inspect_inputs, model_inputs
from sentinel.train import performance
from sentinel.drift import inspect_drift, benchmark, benchmark_quality
from sentinel.demo import replay
from sentinel.store import Store
from defense_checks import compare_classifier, detector_audit
from sentinel.schema import NUMERIC


def block_interval(labels, scores, threshold, length):
    """Circular moving-block percentile intervals with a fixed trained model."""
    rng = np.random.default_rng(2026 + length)
    estimates = []
    for _ in range(1000):
        starts = rng.integers(len(labels), size=int(np.ceil(len(labels) / length)))
        idx = ((starts[:, None] + np.arange(length)) % len(labels)).ravel()[:len(labels)]
        y, s = labels[idx], scores[idx]
        if not y.any():
            continue
        positive = s >= threshold
        tp = np.sum(positive & (y == 1))
        estimates.append((2 * tp / (positive.sum() + y.sum()), average_precision_score(y, s)))
    return dict(intervals=np.quantile(estimates, [.025, .975], axis=0).T.tolist(), usable=len(estimates))


def audit():
    meta = json.loads((ARTIFACTS / 'training.json').read_text())
    b = joblib.load(ARTIFACTS / 'model.joblib')
    assert hashlib.sha256(DATA.read_bytes()).hexdigest() == meta['dataset_sha256']
    assert meta == b['metadata']
    x = load_records()
    raw = pd.read_csv(DATA)
    clean, quality = inspect_inputs(x)
    y = x.failure.to_numpy()
    s = b['model'].predict_proba(model_inputs(clean))[:, 1]
    t = b['threshold']
    splits = {}
    for name, a, z in [('training', 0, 5000), ('validation', 5000, 6500), ('reference', 6500, 8000), ('holdout', 8000, 10000)]:
        m = performance(y[a:z], s[a:z], t)
        if name != 'training':
            assert m == meta[name]
        splits[name] = dict(rows=z-a, positives=int(y[a:z].sum()), roc_auc=float(roc_auc_score(y[a:z], s[a:z])))
    frozen = clean.iloc[6500:8000]
    assert benchmark(frozen, b['reference']) == meta['benchmark']
    assert benchmark_quality(frozen) == meta['quality_benchmark']
    modes = raw[['TWF','HDF','PWF','OSF','RNF']].any(axis=1).astype(int)
    sub = {}
    for group in ('L','M','H'):
        mask = x.type.iloc[8000:].to_numpy() == group
        sub[group] = performance(y[8000:][mask], s[8000:][mask], t)
    chronology = []
    for a in range(8000, 10000 - 127, 128):
        z = a + 128
        details = inspect_drift(clean.iloc[a:z], s[a:z], b['reference'])
        chronology.append(dict(first=a+1,last=z, failures=int(y[a:z].sum()), mean=float(s[a:z].mean()),
                               shifted=[k for k,v in details.items() if v['status']=='shift']))
    with tempfile.TemporaryDirectory() as folder:
        store = Store.open(Path(folder)/'analysis.sqlite3')
        state = replay(store,'00000000-0000-0000-0000-000000000042')
        seqs = [store.batch(state['run']['id'], i) for i in range(1,8)]
    intervals = {}
    (_,fp),(fn,tp) = meta['holdout']['confusion_matrix']
    proportions = [('precision',tp,tp+fp), ('recall',tp,tp+fn)]
    for name, rule in [('false_alert_reference','reference_rule'), ('false_alert_calibrated','calibrated_rule')]:
        counts = meta['benchmark'][rule]
        proportions.append((name,counts['false_alerts'],counts['stable_batches']))
    for name, k,n in proportions:
        ci = binomtest(k,n).proportion_ci(method='wilson')
        intervals[name] = [ci.low,ci.high]
    return dict(model=meta, splits=splits, feature_summary=clean.describe().round(3).to_dict(),
                raw_failures=int(y.sum()), product_counts=x.type.value_counts().to_dict(), quality=quality,
                disagreement={'target_only':int(((y==1)&(modes==0)).sum()),'mode_only':int(((y==0)&(modes==1)).sum())},
                subgroup=sub, chronological=chronology, wilson=intervals,
                audit=detector_audit(frozen,s[6500:8000],b,list(NUMERIC)),
                logistic=compare_classifier(clean,y,b,model_inputs,performance),
                block={k:block_interval(y[8000:],s[8000:],t,k) for k in (32,128)},
                demo=[{k:q[k] for k in ('seq','scenario','risk','unedited_risk','output_drift','quality_flags','input_flags','flag_rate','released_seq','origin','performance')} for q in seqs],
                cohorts=state['cohorts'])


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--verify-refit', action='store_true',
                        help='Repeat the original training in a temporary directory and compare every archived result.')
    if parser.parse_args().verify_refit:
        from sentinel import train
        original = json.loads((ARTIFACTS / 'training.json').read_text())
        with tempfile.TemporaryDirectory() as folder, patch.object(train, 'ARTIFACTS', Path(folder)):
            rebuilt = train.train()
        if rebuilt != original:
            raise ValueError('The refitted training evidence differs from artifacts/training.json.')
        print('Verified full refit and model fingerprint:', rebuilt['fingerprint'], file=sys.stderr)
    print(json.dumps(audit(), indent=2, allow_nan=False))
