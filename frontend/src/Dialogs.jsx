import { useEffect, useRef } from 'react';
import { Boxes, CheckCheck, Database, FlaskConical, FolderClock, Plus, X } from 'lucide-react';
import { batchId, number, percent, scenarioName } from './ui';
import { Evidence } from './Monitor';
import Distribution from './Distribution';

export function Dialog({ title, children, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="dialog-content">
        <div className="dialog-head">
          <h2>{title}</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close dialog">
            <X size={19} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

export function ModelReport({ model }) {
  const test = model.holdout,
    ref = model.benchmark.reference_rule,
    next = model.benchmark.calibrated_rule;
  return (
    <div className="report page-space">
      <div className="page-title">
        <span className="eyebrow">
          <Boxes size={15} /> FROZEN BASELINE
        </span>
        <h1>Model report</h1>
        <p>Training evidence for the model scoring this milling cell.</p>
      </div>
      <section className="panel report-block">
        <div className="heading-icon">
          <Boxes size={19} />
          <h2>Failure classifier</h2>
        </div>
        <p className="small-body">
          {model.trees}-tree random forest · {model.model_id} · decision threshold{' '}
          {number(model.threshold, 3)}
        </p>
        <div className="report-metrics">
          {[
            ['Precision', test.precision],
            ['Recall', test.recall],
            ['F1', test.f1],
            ['Average precision', test.average_precision],
          ].map(([k, v]) => (
            <div key={k}>
              <span>{k}</span>
              <strong>{number(v, 3)}</strong>
            </div>
          ))}
        </div>
        <p className="control-hint">
          {test.rows.toLocaleString()} held-out records in file order, including {test.positives}{' '}
          failures. Each prediction uses only measurements available for its record. Mean risk is
          the average model score on a 0–100% scale. The experiment evaluates ranking and threshold
          decisions.
        </p>
        <div className="table-scroll">
          <table>
            <caption>Held-out confusion matrix</caption>
            <thead>
              <tr>
                <th>Outcome</th>
                <th>Predicted normal</th>
                <th>Predicted failure</th>
              </tr>
            </thead>
            <tbody>
              {test.confusion_matrix.map((row, i) => (
                <tr key={i}>
                  <th>{i ? 'Actual failure' : 'Actual normal'}</th>
                  <td>{row[0]}</td>
                  <td>{row[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="panel report-block">
        <div className="heading-icon">
          <FlaskConical size={19} />
          <h2>Alert benchmark</h2>
        </div>
        <p className="small-body">
          The rules saw the same {ref.stable_batches} stable resamples and {ref.stable_batches}{' '}
          gradual air-temperature shifts. Delay starts at the first shifted batch.
        </p>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Rule</th>
                <th>False alerts</th>
                <th>Feature precision</th>
                <th>Feature recall</th>
                <th>Median delay</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Reference KS / PSI', ref],
                ['Holm-adjusted KS', model.benchmark.holm_rule],
                ['Calibrated distance', next],
              ]
                .filter(([, r]) => r)
                .map(([name, r]) => (
                  <tr key={name}>
                    <th>{name}</th>
                    <td>
                      {r.false_alerts} / {r.stable_batches}
                    </td>
                    <td>{percent(r.feature_precision)}</td>
                    <td>{percent(r.feature_recall)}</td>
                    <td>{r.median_delay_batches ?? '—'} batches</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        <p className="control-hint">
          The stable resamples come from one frozen reference. Unedited chronological replay may
          still reveal historical distribution changes.
        </p>
        {model.quality_benchmark && (
          <p className="small-body">
            Torque dropout was detected in {model.quality_benchmark.detected} of{' '}
            {model.quality_benchmark.episodes} episodes, with a median delay of{' '}
            {model.quality_benchmark.median_delay_batches} batch. The injected missing share
            progressed through 2%, 8%, 20%, and 100%.
          </p>
        )}
      </section>
      <section className="panel report-block">
        <div className="heading-icon">
          <Database size={19} />
          <h2>Data and label sources</h2>
        </div>
        <p className="small-body">
          AI4I 2020 contains synthetic industrial measurements. The first 5,000 rows train the
          model, the next 1,500 select its threshold, the next 1,500 define the reference, and the
          final 2,000 supply the replay. Physical edits use an independent simulated outcome rule.
          Sensor dropout preserves the original physical outcome.
        </p>
        <a
          className="text-link"
          href="https://archive.ics.uci.edu/dataset/601/ai4i+2020+predictive+maintenance+dataset"
          target="_blank"
          rel="noreferrer"
        >
          UCI dataset and licence
        </a>
      </section>
    </div>
  );
}

export function RunList({ runs, current, onSwitch, onNew, busy }) {
  return (
    <>
      <button disabled={busy} className="btn primary" onClick={onNew}>
        <Plus size={16} />
        New run
      </button>
      <div className="run-list">
        {runs.map((r) => (
          <button className="run-row" key={r.id} disabled={busy} onClick={() => onSwitch(r.id)}>
            <FolderClock size={19} />
            <span>
              <b>Run {r.id.slice(0, 8)}</b>
              <small>
                {new Date(r.created).toLocaleString()} · {r.batches} batches
              </small>
            </span>
            {r.id === current && <CheckCheck size={18} />}
          </button>
        ))}
      </div>
    </>
  );
}

export function BatchDetails({ data }) {
  if (!data) return <p>Loading batch evidence…</p>;
  const perf = data.performance;
  return (
    <>
      <p className="small-body">
        {scenarioName(data.scenario)} · {data.rows} readings · {data.origin} outcomes
      </p>
      <div className="report-metrics">
        <div>
          <span>Mean risk</span>
          <strong>{percent(data.risk)}</strong>
        </div>
        {data.unedited_risk != null && (
          <div>
            <span>Same rows unedited</span>
            <strong>{percent(data.unedited_risk)}</strong>
          </div>
        )}
        <div>
          <span>Flagged predictions</span>
          <strong>{percent(data.flag_rate)}</strong>
        </div>
        <div>
          <span>Output KS</span>
          <strong>{number(data.output_drift, 3)}</strong>
        </div>
      </div>
      <h3>Applied changes</h3>
      <p className="small-body">
        Air {data.applied.air_delta.toFixed(1)} K · speed {Math.round(data.applied.rpm_delta)} rpm ·
        torque {number(data.applied.torque_delta, 1)} Nm · wear{' '}
        {Math.round(data.applied.wear_delta)} min · torque missing {data.applied.dropout}%
      </p>
      <h3>Performance evidence</h3>
      <p className="small-body">
        {perf
          ? 'Labels released at ' +
            batchId(data.released_seq) +
            '. ' +
            perf.positives +
            ' failures. ' +
            (perf.positives >= 5
              ? 'F1 ' + number(perf.f1, 3) + ' · recall ' + percent(perf.recall) + '.'
              : 'At least five failures are needed to display batch F1 and recall.')
          : 'Awaiting ground-truth labels.'}
      </p>
      <Evidence batch={data} detailed />
      <Distribution batch={data} />
    </>
  );
}
