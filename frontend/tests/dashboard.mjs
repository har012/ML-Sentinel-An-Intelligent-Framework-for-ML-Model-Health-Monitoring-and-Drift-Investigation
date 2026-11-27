import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { startBrowser } from './local-browser.mjs';

const url = process.env.SENTINEL_URL || 'http://127.0.0.1:8765';
const executablePath =
  process.env.CHROME_PATH ||
  [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ].find(existsSync);
if (!executablePath) throw new Error('Set CHROME_PATH to an installed Chromium browser.');
const { browser, close } = await startBrowser(executablePath);
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 960 },
    reducedMotion: 'reduce',
  });
  page.setDefaultTimeout(15000);
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(url);
  await page.getByRole('heading', { name: 'Telemetry overview' }).waitFor();
  await page.locator('.machine-scene canvas').waitFor();
  const runId = await page.evaluate(() => localStorage.getItem('ml-sentinel.active.v1'));
  const base = '/api/runs/' + runId;
  const snapshot = async () => (await page.request.get(url + base)).json();
  async function act(action, endpoint = '/batches') {
    const [response] = await Promise.all([
      page.waitForResponse(
        (r) => r.url().endsWith(base + endpoint) && r.request().method() === 'POST',
      ),
      action(),
    ]);
    assert.equal(response.status(), 200);
    const next = await response.json();
    await page.waitForFunction(() => !document.querySelector('.hero-actions button:disabled'));
    return next;
  }
  const initial = await snapshot();
  assert.equal(initial.batches, 8);
  const shots = process.env.SENTINEL_SCREENSHOTS;
  if (shots) {
    mkdirSync(shots, { recursive: true });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(shots, 'desktop.png'), fullPage: true });
  }
  let state = await act(() =>
    page.getByRole('button', { name: 'Cooling stress', exact: true }).click(),
  );
  assert.equal(state.latest.origin, 'simulated');
  state = await act(() => page.getByRole('button', { name: 'Run one batch', exact: true }).click());
  state = await act(() => page.getByRole('button', { name: 'Run one batch', exact: true }).click());
  assert.equal(state.latest.applied.air_delta, 4);
  assert.equal(state.latest.applied.rpm_delta, -270);
  await page
    .getByText('Same rows unedited ' + (state.latest.unedited_risk * 100).toFixed(1) + '%')
    .waitFor();
  assert.equal(
    await page.locator('.metric-main strong').first().innerText(),
    (state.latest.risk * 100).toFixed(1) + '%',
  );
  await page.getByRole('button', { name: 'Output drift', exact: true }).click();
  assert.equal(await page.locator('.chart-point').count(), state.history.length);
  await page.getByRole('button', { name: 'Predicted positive', exact: true }).click();
  await page.getByText('Predictions above decision threshold', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Sensor drift', exact: true }).click();
  await page.getByLabel('Sensor drift feature').selectOption('torque');
  await page.getByText('Torque · KS distance', { exact: true }).waitFor();
  await page.getByLabel('Distribution feature').selectOption('score');
  assert.equal(
    await page.locator('.hist-bin').count(),
    state.latest.features.score.histogram.current.length,
  );
  state = await act(() =>
    page.getByRole('button', { name: 'Sensor dropout', exact: true }).click(),
  );
  assert.equal(state.latest.quality.torque.missing, 45);
  const toast = page.getByRole('status').filter({ hasText: 'Batch notification' });
  await toast.getByText('Torque quality alert').waitFor();
  await toast.getByText('Mean model risk ' + (state.latest.risk * 100).toFixed(1) + '%').waitFor();
  await toast.getByRole('button', { name: 'View batch' }).click();
  await page.getByRole('dialog').getByText('Awaiting ground-truth labels.').waitFor();
  await page.getByRole('dialog').getByRole('columnheader', { name: 'PSI' }).waitFor();
  await page.getByRole('button', { name: 'Close dialog' }).click();
  state = await act(() => page.getByRole('button', { name: /Release labels/ }).click(), '/labels');
  assert.equal(state.pending, 0);
  const slider = page.getByRole('slider', { name: 'Spindle speed offset' });
  await slider.focus();
  state = await act(() => slider.press('ArrowLeft'));
  assert.equal(state.latest.controls.rpm_delta, -10);
  const beforePlay = state.batches;
  await act(() => page.getByRole('button', { name: 'Play simulation' }).click());
  await page.waitForResponse(
    (r) => r.url().endsWith(base + '/batches') && r.request().method() === 'POST',
  );
  await page.getByRole('button', { name: 'Pause simulation' }).click();
  assert.ok((await snapshot()).batches >= beforePlay + 2);
  await page.getByRole('link', { name: /^Incidents/ }).click();
  await page.getByRole('heading', { name: 'Incident explorer' }).waitFor();
  await page.getByLabel('Incident type').selectOption('quality');
  await page.getByRole('button', { name: 'Acknowledge', exact: true }).first().click();
  await page.getByRole('button', { name: 'Acknowledged', exact: true }).click();
  await page.locator('.incident-row').first().waitFor();
  assert.ok((await snapshot()).incidents.some((i) => i.kind === 'quality' && i.acknowledged));
  await page.getByRole('button', { name: 'View batch' }).first().click();
  await page.getByRole('dialog').getByRole('heading', { name: 'Performance evidence' }).waitFor();
  await page.keyboard.press('Escape');
  await page.getByRole('link', { name: 'Model report' }).click();
  await page.getByRole('heading', { name: 'Alert benchmark' }).waitFor();
  await page.getByRole('button', { name: 'Run history' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'New run' }).click();
  await page.waitForFunction((id) => localStorage.getItem('ml-sentinel.active.v1') !== id, runId);
  await page.getByRole('button', { name: 'Run history' }).click();
  await page.getByRole('button', { name: new RegExp(runId.slice(0, 8)) }).click();
  await page.waitForFunction((id) => localStorage.getItem('ml-sentinel.active.v1') === id, runId);
  await page.reload();
  await page.getByRole('heading', { name: 'Model report' }).waitFor();
  await page.getByRole('link', { name: 'Monitor', exact: true }).click();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('.machine-scene canvas').waitFor();
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
  await page.waitForFunction(() => {
    const chart = document.querySelector('.main-chart');
    return Math.abs(chart.viewBox.baseVal.width - chart.getBoundingClientRect().width) < 2;
  });
  await page.getByRole('button', { name: 'Notifications', exact: true }).click();
  await page.getByRole('dialog').getByText('Notifications', { exact: true }).waitFor();
  await page.keyboard.press('Escape');
  if (shots) await page.screenshot({ path: path.join(shots, 'mobile.png'), fullPage: true });
  if (process.env.SENTINEL_CHECK_CLI === '1') {
    const root = fileURLToPath(new URL('../../', import.meta.url));
    const saved = JSON.parse(
      execFileSync(
        process.env.SENTINEL_PYTHON || 'python',
        ['-m', 'sentinel.demo', '--save', '--json'],
        { cwd: root, encoding: 'utf8' },
      ),
    );
    await page.goto(url + '/?run=' + saved.run.id + '#monitor');
    await page.getByRole('heading', { name: 'Telemetry overview' }).waitFor();
    const displayed = await page.locator('.metric-main strong').allTextContents();
    assert.equal(displayed[0], (saved.latest.risk * 100).toFixed(1) + '%');
    assert.equal(displayed[1], saved.latest.output_drift.toFixed(3));
    assert.equal(
      await page.locator('.label-scores strong').first().textContent(),
      saved.cohorts.recorded.f1.toFixed(3),
    );
    console.log('Verified displayed risk, output KS, and F1 against the CLI-saved run.');
  }
  assert.deepEqual(errors, []);
  console.log(
    'Verified simulation, control changes, real scores, alerts, delayed labels, Vue incident review, playback, history, and mobile layout.',
  );
} catch (error) {
  console.error('Dashboard check failed:', error.message);
  throw error;
} finally {
  await close();
}
