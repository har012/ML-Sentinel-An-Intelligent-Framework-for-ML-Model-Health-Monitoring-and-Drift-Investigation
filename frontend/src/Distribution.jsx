import { useState } from 'react';
import { ChartColumnIncreasing } from 'lucide-react';
import { batchId, featureNames, percent, units } from './ui';

function binRows(key, feature) {
  if (key === 'type') {
    const categories = [
      ...new Set([
        ...Object.keys(feature.reference_shares),
        ...Object.keys(feature.current_shares),
      ]),
    ].sort();
    return categories.map((label) => ({
      label,
      reference: feature.reference_shares[label] || 0,
      current: feature.current_shares[label] || 0,
    }));
  }
  const hist = feature.histogram;
  if (!hist) return [];
  const format = (value) =>
    key === 'score' ? percent(value, 2) : Number(value.toFixed(3)) + ' ' + units[key];
  const labels =
    hist.constant != null
      ? ['Below ', 'Equal to ', 'Above '].map((pre) => pre + format(hist.constant))
      : hist.current.map((_, i) =>
          i === 0
            ? 'Below ' + format(hist.cuts[0])
            : i === hist.cuts.length
              ? 'At least ' + format(hist.cuts[i - 1])
              : format(hist.cuts[i - 1]) + ' to below ' + format(hist.cuts[i]),
        );
  return labels.map((label, i) => ({
    label,
    reference: hist.reference[i] / feature.reference_valid,
    current: feature.valid ? hist.current[i] / feature.valid : 0,
  }));
}

export default function Distribution({ batch }) {
  const [key, setKey] = useState('score');
  const [selected, setSelected] = useState(null);
  if (!batch) return null;
  const feature = batch.features[key],
    rows = binRows(key, feature);
  const upper = Math.max(
    0.1,
    Math.ceil(10 * Math.max(0, ...rows.flatMap((r) => [r.current, r.reference]))) / 10,
  );
  const focus = rows[selected ?? 0];
  return (
    <section className="panel distribution" aria-label="Distribution comparison">
      <div className="panel-head">
        <div className="heading-icon">
          <ChartColumnIncreasing size={19} />
          <h2>Distribution comparison</h2>
        </div>
        <select
          aria-label="Distribution feature"
          value={key}
          onChange={(e) => {
            setKey(e.target.value);
            setSelected(null);
          }}
        >
          {['score', ...Object.keys(featureNames).filter((k) => k !== 'score')].map((k) => (
            <option key={k} value={k}>
              {featureNames[k]}
            </option>
          ))}
        </select>
      </div>
      {rows.length ? (
        <>
          <p className="control-hint">
            {batchId(batch.seq)} · {feature.valid} valid current readings ·{' '}
            {feature.reference_valid ?? '—'} reference readings
          </p>
          <div className="hist-plot">
            <div className="hist-axis">
              <span>{percent(upper, 0)}</span>
              <span>{percent(upper / 2, 0)}</span>
              <span>0%</span>
            </div>
            <div className="hist-bins">
              {rows.map((bin, i) => (
                <button
                  type="button"
                  className="hist-bin"
                  key={i}
                  aria-label={
                    bin.label +
                    ', reference ' +
                    percent(bin.reference) +
                    ', current ' +
                    percent(bin.current)
                  }
                  aria-pressed={i === (selected ?? 0)}
                  onMouseEnter={() => setSelected(i)}
                  onFocus={() => setSelected(i)}
                  onClick={() => setSelected(i)}
                >
                  <i className="hist-ref" style={{ height: (100 * bin.reference) / upper + '%' }} />
                  <i
                    className="hist-current"
                    style={{ height: (100 * bin.current) / upper + '%' }}
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="chart-legend">
            <span>
              <i className="legend-ref" />
              Reference share
            </span>
            <span>
              <i className="legend-line" />
              Current share
            </span>
          </div>
          <p className="hist-reading">
            <strong>{focus?.label}</strong> · Reference {percent(focus?.reference)} · Current{' '}
            {percent(focus?.current)}
          </p>
          {feature.valid === 0 && (
            <p className="control-hint">
              No valid current readings. Distribution evidence is insufficient.
            </p>
          )}
        </>
      ) : (
        <p className="control-hint">
          This older batch has no saved histogram. Run a new batch to see its distribution.
        </p>
      )}
    </section>
  );
}
