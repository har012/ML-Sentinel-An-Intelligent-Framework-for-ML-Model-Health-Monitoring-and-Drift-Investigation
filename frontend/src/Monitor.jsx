import {
  Activity,
  AudioWaveform,
  Database,
  Fan,
  Gauge,
  Layers3,
  ListFilter,
  Radio,
  RotateCcw,
  ScanLine,
  SlidersHorizontal,
} from 'lucide-react';
import Timeline from './Timeline';
import Distribution from './Distribution';
import { batchId, featureNames, number, percent, presets, units } from './ui';

const sliders = [
  ['air_delta', 'Air temperature offset', -6, 6, 0.5, 'K'],
  ['rpm_delta', 'Spindle speed offset', -500, 500, 10, 'rpm'],
  ['torque_delta', 'Torque offset', -15, 20, 0.5, 'Nm'],
  ['wear_delta', 'Tool wear offset', -80, 140, 5, 'min'],
  ['dropout', 'Torque readings missing', 0, 100, 5, '%'],
];
const symbols = { normal: Activity, cooling: Fan, dropout: Radio };

function Spark({ list, tone }) {
  if (list.length < 2) return null;
  const hi = Math.max(...list),
    lo = Math.min(...list),
    span = hi - lo || 1;
  const d = list
    .map(
      (v, i) =>
        (i ? 'L' : 'M') + (2 + (i * 76) / (list.length - 1)) + ',' + (22 - ((v - lo) / span) * 16),
    )
    .join(' ');
  return (
    <svg className={'spark ' + tone} aria-hidden="true" viewBox="0 0 80 28">
      <path d={d} />
    </svg>
  );
}
function Metric({ Icon, title, value, caption, tone = 'mint', series }) {
  return (
    <article className={'metric ' + tone}>
      <div className="metric-top">
        <Icon size={17} />
        <span>{title}</span>
      </div>
      <div className="metric-main">
        <strong>{value}</strong>
        {series && <Spark tone={tone} list={series} />}
      </div>
      <span className="metric-caption">{caption}</span>
    </article>
  );
}

export function Metrics({ state, model }) {
  const latest = state.latest,
    hist = state.history,
    labelled = Object.values(state.cohorts).reduce((n, g) => n + g.labelled, 0);
  return (
    <section className="metrics" aria-label="Latest batch metrics">
      <Metric
        Icon={Gauge}
        title="Mean failure risk"
        value={percent(latest?.risk)}
        caption={
          latest?.unedited_risk != null && latest.scenario !== 'normal'
            ? 'Same rows unedited ' + percent(latest.unedited_risk)
            : 'Reference ' + percent(model.reference_risk)
        }
        series={hist.map((b) => b.risk)}
      />
      <Metric
        Icon={AudioWaveform}
        title="Output drift"
        tone="violet"
        value={number(latest?.output_drift, 3)}
        caption={'KS limit ' + number(model.drift_cutoff, 3)}
        series={hist.map((b) => b.output_drift)}
      />
      <Metric
        Icon={ScanLine}
        title="Features shifted"
        tone="amber"
        value={(latest?.input_flags ?? '—') + ' / 6'}
        caption="Latest sensor comparison"
        series={hist.map((b) => b.input_flags)}
      />
      <Metric
        Icon={Layers3}
        title="Label coverage"
        tone="blue"
        value={state.batches ? percent(labelled / (state.batches * model.batch_size), 0) : '—'}
        caption={labelled.toLocaleString() + ' labelled readings'}
      />
    </section>
  );
}

function Controls({ controls, scenario, busy, onPreset, onDraft, onCommit }) {
  return (
    <section className="panel conditions">
      <div className="panel-head">
        <div className="heading-icon">
          <SlidersHorizontal size={19} />
          <h2>Operating conditions</h2>
        </div>
        <button
          className="icon-btn"
          title="Reset to normal operation"
          aria-label="Reset to normal operation"
          disabled={busy}
          onClick={() => onPreset('normal')}
        >
          <RotateCcw size={16} />
        </button>
      </div>
      <div className="preset-list" aria-label="Operating preset">
        {Object.entries(presets).map(([id, p]) => {
          const Icon = symbols[id];
          return (
            <button
              type="button"
              key={id}
              aria-pressed={scenario === id}
              disabled={busy}
              onClick={() => onPreset(id)}
            >
              <Icon size={16} />
              {p.label}
            </button>
          );
        })}
      </div>
      <p className="control-hint">Choose a preset or release a slider to score a batch.</p>
      <div className="sliders">
        {sliders.map(([key, label, min, max, step, unit]) => {
          const value = controls[key];
          return (
            <label className="slider-row" key={key}>
              <span>{label}</span>
              <output>
                {value > 0 && key !== 'dropout' ? '+' : ''}
                {value} {unit}
              </output>
              <input
                type="range"
                aria-label={label}
                min={min}
                max={max}
                step={step}
                value={value}
                style={{ '--fill': ((value - min) * 100) / (max - min) + '%' }}
                disabled={busy}
                onChange={(e) => onDraft(key, Number(e.target.value))}
                onPointerUp={(e) => onCommit(key, Number(e.currentTarget.value))}
                onKeyUp={(e) => {
                  if (
                    [
                      'ArrowLeft',
                      'ArrowRight',
                      'ArrowUp',
                      'ArrowDown',
                      'PageUp',
                      'PageDown',
                      'Home',
                      'End',
                    ].includes(e.key)
                  )
                    onCommit(key, Number(e.currentTarget.value));
                }}
              />
            </label>
          );
        })}
      </div>
    </section>
  );
}

export function Evidence({ batch, detailed = false }) {
  if (!batch) return null;
  return (
    <section className="panel evidence">
      <div className="panel-head">
        <div className="heading-icon">
          <ListFilter size={19} />
          <h2>Feature evidence</h2>
        </div>
        <span className="batch-tag">{batchId(batch.seq)}</span>
      </div>
      {detailed && (
        <p className="control-hint">
          Distance limit {number(batch.features.score.cutoff, 3)}. Numeric sensors use KS distance.
          Product mix uses total variation.
        </p>
      )}
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">Feature</th>
              <th scope="col">Reference</th>
              <th scope="col">Current</th>
              <th scope="col">Distance</th>
              {detailed && <th scope="col">PSI</th>}
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(batch.features)
              .filter(([key]) => key !== 'score')
              .map(([key, row]) => {
                const bad = batch.quality[key].invalid + batch.quality[key].missing;
                return (
                  <tr key={key}>
                    <th scope="row">{featureNames[key]}</th>
                    <td data-label="Reference">
                      {key === 'type'
                        ? 'L ' + percent(row.reference_shares.L, 0)
                        : number(row.reference_mean, 1) + ' ' + units[key]}
                    </td>
                    <td data-label="Current">
                      {key === 'type'
                        ? 'L ' + percent(row.current_shares.L || 0, 0)
                        : row.current_mean == null
                          ? '—'
                          : number(row.current_mean, 1) + ' ' + units[key]}
                    </td>
                    <td data-label="Distance">{number(row.score, 3)}</td>
                    {detailed && <td data-label="PSI">{number(row.psi, 3)}</td>}
                    <td>
                      <span className={'result-tag ' + row.status}>
                        {row.status === 'shift'
                          ? 'Shifted'
                          : row.status === 'stable'
                            ? 'Stable'
                            : 'Insufficient'}
                      </span>
                      {row.new_value_observed && (
                        <span className="result-tag quality">New value observed</span>
                      )}
                      {batch.quality[key].absent && (
                        <span className="result-tag quality">Absent column</span>
                      )}
                      {bad > 0 && <span className="result-tag quality">{bad} invalid/missing</span>}
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Labels({ state, busy, onRelease }) {
  const origin = state.latest?.origin || 'recorded',
    group = state.cohorts[origin];
  return (
    <section className="panel labels">
      <div className="panel-head">
        <div className="heading-icon">
          <Database size={18} />
          <h2>Ground truth</h2>
        </div>
      </div>
      <p className="small-body">
        Labels arrive three batches later. Release pending labels to inspect performance now.
      </p>
      <div className="label-scores">
        <span>
          Labelled F1<strong>{number(group?.f1, 3)}</strong>
        </span>
        <span>
          Recall<strong>{percent(group?.recall)}</strong>
        </span>
        <span>
          Failure prevalence<strong>{percent(group?.prevalence)}</strong>
        </span>
      </div>
      <p className="control-hint">
        {origin === 'recorded' ? 'Recorded' : 'Simulated'} outcomes · {group?.positives || 0}{' '}
        labelled failures. Scores need five.
      </p>
      <button className="btn small wide" disabled={busy || !state.pending} onClick={onRelease}>
        <Database size={15} />
        Release labels ({state.pending})
      </button>
    </section>
  );
}

export default function Monitor(props) {
  const { state, model, onBatch } = props;
  return (
    <>
      <Metrics state={state} model={model} />
      <div className="monitor-grid">
        <div className="column">
          <Timeline history={state.history} model={model} onBatch={onBatch} />
          <Distribution batch={state.latest} />
          <Evidence batch={state.latest} />
        </div>
        <div className="column">
          <Controls {...props} />
          <Labels {...props} />
        </div>
      </div>
    </>
  );
}
