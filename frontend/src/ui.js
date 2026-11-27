export const zero = { air_delta: 0, rpm_delta: 0, torque_delta: 0, wear_delta: 0, dropout: 0 };
export const presets = {
  normal: { label: 'Normal operation', controls: { ...zero } },
  cooling: { label: 'Cooling stress', controls: { ...zero, air_delta: 4, rpm_delta: -270 } },
  dropout: { label: 'Sensor dropout', controls: { ...zero, dropout: 35 } },
};
export const scenarioName = (id) => presets[id]?.label || 'Custom conditions';
export const featureNames = {
  air: 'Air temperature',
  process: 'Process temperature',
  rpm: 'Spindle speed',
  torque: 'Torque',
  wear: 'Tool wear',
  type: 'Product type',
  score: 'Failure score',
};
export const units = { air: 'K', process: 'K', rpm: 'rpm', torque: 'Nm', wear: 'min' };
export const kindName = {
  quality: 'Input quality',
  input: 'Input drift',
  output: 'Output drift',
  performance: 'Performance',
};
export const percent = (value, places = 1) =>
  value == null ? '—' : (value * 100).toFixed(places) + '%';
export const number = (value, places = 2) => (value == null ? '—' : value.toFixed(places));
export const batchId = (n) => 'B' + String(n).padStart(3, '0');
export const measure = (alert, value) =>
  alert.unit === 'share' ? percent(value, 0) : number(value, 3);

export async function api(path, body) {
  const res = await fetch(
    '/api' + path,
    body === undefined
      ? {}
      : {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        },
  );
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    const error = new Error(
      typeof data.detail === 'string'
        ? data.detail
        : 'The monitoring service could not complete this request.',
    );
    error.status = res.status;
    throw error;
  }
  return res.json();
}
