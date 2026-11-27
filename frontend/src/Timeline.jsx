import { useEffect, useId, useRef, useState } from 'react';
import { Activity, ChartNoAxesCombined } from 'lucide-react';
import { batchId, featureNames, number, percent } from './ui';

const modes = {
  risk: { label: 'Mean risk', axis: 'Mean failure score', format: (n) => percent(n, 1) },
  output_drift: { label: 'Output drift', axis: 'KS distance', format: (n) => number(n, 3) },
  sensor: { label: 'Sensor drift', axis: 'Sensor distance', format: (n) => number(n, 3) },
  flag_rate: {
    label: 'Predicted positive',
    axis: 'Predictions above decision threshold',
    format: (n) => percent(n, 1),
  },
  f1: { label: 'Labelled F1', axis: 'F1 score', format: (n) => number(n, 2) },
};

export default function Timeline({ history, model, onBatch }) {
  const [mode, setMode] = useState('risk');
  const [range, setRange] = useState(16);
  const [hover, setHover] = useState(null);
  const [sensor, setSensor] = useState('air');
  const plot = useRef(null);
  const [width, setWidth] = useState(720);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.max(180, Math.round(entry.contentRect.width)));
    });
    observer.observe(plot.current);
    return () => observer.disconnect();
  }, []);
  const gradient = useId().replaceAll(':', '');
  const rows = history.slice(-range);
  const values = rows.map((r) => (mode === 'sensor' ? r.sensor_distances?.[sensor] : r[mode]));
  const def = modes[mode];
  const references = {
    risk: model.reference_risk,
    flag_rate: model.reference_flag_rate,
    output_drift: model.drift_cutoff,
    sensor: model.drift_cutoff,
    f1: model.reference.f1,
  };
  const reference = references[mode];
  const band = mode === 'risk' ? model.risk_band : null;
  const maxValue = Math.max(reference, band?.[1] || 0, ...values.map((v) => v ?? 0));
  const step = mode === 'risk' && maxValue < 0.14 ? 0.02 : maxValue <= 0.4 ? 0.05 : 0.1;
  const max =
    mode === 'f1' ? 1 : Math.min(1, Math.max(step * 3, Math.ceil((maxValue * 1.14) / step) * step));
  const L = width < 400 ? 37 : 47,
    R = width - 20,
    T = 13,
    B = 156;
  const x = (i) => (rows.length < 2 ? (L + R) / 2 : L + (i * (R - L)) / (rows.length - 1));
  const y = (v) => B - (v / max) * (B - T);
  let path = '',
    pen = false;
  values.forEach((v, i) => {
    if (v == null) {
      pen = false;
      return;
    }
    path += (pen ? 'L' : 'M') + x(i) + ',' + y(v) + ' ';
    pen = true;
  });
  const selected = rows.findIndex((r) => r.seq === hover);
  const tickEvery = Math.max(1, Math.ceil(rows.length / (width < 400 ? 4 : 7)));
  return (
    <section className="panel timeline">
      <div className="panel-head">
        <div className="heading-icon">
          <ChartNoAxesCombined size={19} />
          <h2>Signal timeline</h2>
        </div>
        <select
          aria-label="Chart window"
          value={range}
          onChange={(e) => setRange(Number(e.target.value))}
        >
          {[16, 32, 64].map((n) => (
            <option key={n} value={n}>
              Last {n} batches
            </option>
          ))}
        </select>
      </div>
      <div className="chart-tools">
        <div className="segmented" aria-label="Chart signal">
          {Object.entries(modes).map(([id, m]) => (
            <button
              key={id}
              aria-pressed={mode === id}
              onClick={() => {
                setMode(id);
                setHover(null);
              }}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>
      {mode === 'sensor' && (
        <label className="sensor-select">
          Feature
          <select
            aria-label="Sensor drift feature"
            value={sensor}
            onChange={(e) => setSensor(e.target.value)}
          >
            {Object.entries(featureNames)
              .filter(([key]) => key !== 'score')
              .map(([key, name]) => (
                <option key={key} value={key}>
                  {name}
                </option>
              ))}
          </select>
        </label>
      )}
      <div className="chart-readout">
        <span>
          {mode === 'sensor'
            ? featureNames[sensor] + ' · ' + (sensor === 'type' ? 'total variation' : 'KS distance')
            : def.axis}
        </span>
        {selected >= 0 && (
          <strong>
            {batchId(hover)} · {def.format(values[selected])}
            {mode === 'f1' && ' · ' + rows[selected].origin + ' labels'}
          </strong>
        )}
      </div>
      <svg
        className="main-chart"
        ref={plot}
        viewBox={'0 0 ' + width + ' 188'}
        role="group"
        aria-label={def.axis + ' by batch'}
        onMouseLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#45e0bc" stopOpacity=".23" />
            <stop offset="100%" stopColor="#45e0bc" stopOpacity=".015" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3, 4].map((i) => {
          const v = (i * max) / 4;
          return (
            <g key={i}>
              <line x1={L} x2={R} y1={y(v)} y2={y(v)} className="grid-line" />
              <text x={L - 8} y={y(v) + 4} textAnchor="end">
                {mode === 'risk' || mode === 'flag_rate'
                  ? Number((v * 100).toFixed(2)) + '%'
                  : number(v, 2)}
              </text>
            </g>
          );
        })}
        {band && (
          <rect
            x={L}
            width={R - L}
            y={y(band[1])}
            height={y(band[0]) - y(band[1])}
            fill="#7997cb"
            opacity=".075"
          />
        )}
        <line
          x1={L}
          x2={R}
          y1={y(reference)}
          y2={y(reference)}
          stroke="#a4a0e2"
          strokeDasharray="5 5"
          opacity=".85"
        />
        {values.length > 1 && values.every((v) => v != null) && (
          <path
            d={path + 'L' + x(rows.length - 1) + ',' + B + ' L' + x(0) + ',' + B + ' Z'}
            fill={'url(#' + gradient + ')'}
          />
        )}
        <path d={path} stroke="#57e7c2" strokeWidth="2.7" fill="none" strokeLinejoin="round" />
        {rows.map((r, i) => (
          <g key={r.seq}>
            {(i === 0 || i === rows.length - 1 || (i % tickEvery === 0 && i < rows.length - 2)) && (
              <text x={x(i)} y="179" textAnchor="middle">
                {batchId(r.seq)}
              </text>
            )}
            {values[i] != null && (
              <>
                <circle
                  cx={x(i)}
                  cy={y(values[i])}
                  r={i === selected ? 5 : 3.3}
                  fill="#71f3d2"
                  stroke="#112c29"
                  strokeWidth="1.5"
                />
                <circle
                  className="chart-point"
                  cx={x(i)}
                  cy={y(values[i])}
                  r="10"
                  fill="transparent"
                  tabIndex="0"
                  role="button"
                  aria-label={'Inspect ' + batchId(r.seq) + ', ' + def.format(values[i])}
                  onFocus={() => setHover(r.seq)}
                  onBlur={() => setHover(null)}
                  onMouseEnter={() => setHover(r.seq)}
                  onClick={() => onBatch(r.seq)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onBatch(r.seq);
                    }
                  }}
                />
              </>
            )}
          </g>
        ))}
      </svg>
      {mode === 'f1' && (
        <p className="chart-note">
          Points appear after labels arrive for a batch with at least five failures.
        </p>
      )}
      <div className="chart-legend">
        <span>
          <i className="legend-line" />
          {def.label}
        </span>
        <span>
          <i className="legend-ref" />
          {mode === 'output_drift' || mode === 'sensor' ? 'Alert threshold' : 'Frozen reference'}
        </span>
        <span className="chart-count">
          <Activity size={13} />
          {rows.length} batches
        </span>
      </div>
    </section>
  );
}
