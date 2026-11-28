"""Independent checks for the report. No changes to the application or trained model."""
import numpy as np
from scipy.stats import ks_2samp, binomtest
from sklearn.base import clone
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import precision_recall_curve
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler


def compare_classifier(clean, y, bundle, prepare, performance):
    x = prepare(clean)
    model = make_pipeline(clone(bundle['model'].named_steps['features']), StandardScaler(),
                          LogisticRegression(C=1, class_weight='balanced', max_iter=2000, solver='lbfgs'))
    model.fit(x.iloc[:5000], y[:5000])
    score = model.predict_proba(x.iloc[5000:])[:, 1]
    p, r, candidates = precision_recall_curve(y[5000:6500], score[:1500])
    f1 = 2*p[:-1]*r[:-1]/np.maximum(p[:-1]+r[:-1],1e-12)
    threshold = float(candidates[np.argmax(f1)])
    return dict(threshold=threshold, holdout=performance(y[8000:],score[3000:],threshold))


def detector_audit(clean, score, bundle, names):
    """Replay seed 913 using SciPy's KS and independently computed frequencies."""
    arrays = {key:clean[key].to_numpy() for key in names}
    edges = {key:np.unique(np.quantile(v,np.linspace(0,1,11))) for key,v in arrays.items()}
    reference_shares = {}
    for key,e in edges.items():
        e[0],e[-1] = -np.inf,np.inf
        reference_shares[key] = np.clip(np.histogram(arrays[key],e)[0]/len(clean),1e-6,None)
    ref_type = clean.type.value_counts(normalize=True)
    cutoff = bundle['reference']['cutoff']
    raw = {rule:[] for rule in ('reference_rule','holm_rule','calibrated_rule')}
    shifts = [0,.1,.3,.7,1.5]
    stable_seven = 0
    rng = np.random.default_rng(913)
    for ep in range(60):
        for step, offset in enumerate(shifts):
            idx = rng.choice(len(clean),128)
            flags = {rule:[] for rule in raw}
            probs = {}
            for key,v in arrays.items():
                batch = v[idx] + (offset if key=='air' else 0)
                test = ks_2samp(v,batch)
                probs[key] = test.pvalue
                a=reference_shares[key]
                q=np.clip(np.histogram(batch,edges[key])[0]/len(batch),1e-6,None)
                if test.pvalue<.05 or np.sum((q-a)*np.log(q/a))>=.2:
                    flags['reference_rule'].append(key)
                if test.statistic>cutoff:
                    flags['calibrated_rule'].append(key)
            ordered=sorted(probs,key=probs.get)
            for i,key in enumerate(ordered):
                if probs[key] > .05/(len(names)-i):
                    break
                flags['holm_rule'].append(key)
            if step==0:
                mix=clean.type.iloc[idx].value_counts(normalize=True).reindex(ref_type.index,fill_value=0)
                stable_seven += int(bool(flags['calibrated_rule']) or
                                    ks_2samp(score,score[idx]).statistic>cutoff or
                                    (mix-ref_type).abs().sum()/2>cutoff)
            for rule, found in flags.items():
                raw[rule].append(found)
    results={}
    for rule,found in raw.items():
        start=np.asarray([bool(x) for x in found[::5]])
        tp=sum('air' in x for i,x in enumerate(found) if i%5)
        fp=sum(map(len,found))-tp
        delays=[next((j for j,x in enumerate(found[i+1:i+5]) if 'air' in x),None) for i in range(0,len(found),5)]
        stored=bundle['metadata']['benchmark'][rule]
        assert start.sum()==stored['false_alerts'] and sum(x is not None for x in delays)==stored['episodes_detected']
        assert np.allclose([tp/(tp+fp),tp/240,np.median([x for x in delays if x is not None])],
                           [stored['feature_precision'],stored['feature_recall'],stored['median_delay_batches']])
        results[rule]=dict(tp=tp,fp=fp,fn=240-tp,first_by_step=[delays.count(j) for j in range(4)])
    first=np.array([bool(x) for x in raw['reference_rule'][::5]])
    second=np.array([bool(x) for x in raw['calibrated_rule'][::5]])
    a=int(sum(first & ~second)); b=int(sum(second & ~first))
    return dict(feature_counts=results, stable_seven=stable_seven, paired=dict(
        both=int(sum(first & second)), reference_only=a, calibrated_only=b, neither=int(sum(~(first | second))),
        exact_two_sided_p=binomtest(a,a+b,.5).pvalue if a+b else 1.0))
