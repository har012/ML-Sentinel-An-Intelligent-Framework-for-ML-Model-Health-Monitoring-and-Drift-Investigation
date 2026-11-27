import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Activity,
  Bell,
  ChevronRight,
  CircleAlert,
  CircuitBoard,
  Crosshair,
  FolderClock,
  Pause,
  Play,
  SkipForward,
  X,
} from 'lucide-react';
import Monitor from './Monitor';
import { BatchDetails, Dialog, ModelReport, RunList } from './Dialogs';
import { api, batchId, measure, percent, presets, zero } from './ui';
import './style.css';

const MachineScene = lazy(() => import('./MachineScene'));
const IncidentExplorer = lazy(() => import('./IncidentExplorer'));
const tabs = [
  ['monitor', 'Monitor'],
  ['incidents', 'Incidents'],
  ['model', 'Model report'],
];
const currentTab = () => tabs.find(([id]) => location.hash === '#' + id)?.[0] || 'monitor';
const storageKey = 'ml-sentinel.active.v1';

function App() {
  const [tab, setTab] = useState(currentTab),
    [state, setState] = useState(null),
    [model, setModel] = useState(null);
  const [controls, setControls] = useState({ ...zero }),
    [scenario, setScenario] = useState('normal');
  const [busy, setBusy] = useState(false),
    [playing, setPlaying] = useState(false),
    [error, setError] = useState('');
  const [toast, setToast] = useState(null),
    [dialog, setDialog] = useState(null),
    [runs, setRuns] = useState([]);
  const [batch, setBatch] = useState(null),
    [epoch, setEpoch] = useState(0);
  const current = useRef(null),
    lock = useRef(false),
    draft = useRef({ ...zero }),
    dirty = useRef(false),
    inspectTicket = useRef(0);
  const retry = useRef(null);
  useEffect(() => {
    const onHash = () => {
      setTab(currentTab());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  function applySnapshot(next, restore = false, notify = false) {
    const prev = current.current;
    current.current = next;
    setState(next);
    if (next.model?.model_id) setModel(next.model);
    try {
      localStorage.setItem(storageKey, next.run.id);
    } catch {}
    if (restore) {
      const url = new URL(location.href);
      if (url.searchParams.has('run') && url.searchParams.get('run') !== next.run.id) {
        url.searchParams.set('run', next.run.id);
        window.history.replaceState(null, '', url);
      }
      const inputs = next.latest?.controls || { ...zero };
      draft.current = inputs;
      dirty.current = false;
      setControls(inputs);
      setScenario(next.latest?.scenario || 'normal');
      setToast(null);
    }
    if (notify && prev?.run.id === next.run.id) {
      const maxId = prev.incidents[0]?.id || 0;
      const fresh = next.incidents.filter((a) => a.id > maxId);
      if (fresh.length) {
        const item =
          fresh.find((a) => a.severity === 'critical') ||
          fresh.find((a) => a.kind === 'output') ||
          fresh[0];
        const batch = next.history.find((entry) => entry.seq === item.seq);
        setToast({ item, count: fresh.length, risk: batch?.risk });
      }
    }
  }
  useEffect(() => {
    let cancelled = false;
    async function boot() {
      setError('');
      try {
        const meta = await api('/model');
        const linked = new URLSearchParams(location.search).get('run');
        let id = linked;
        if (!id) {
          try {
            id = localStorage.getItem(storageKey);
          } catch {}
        }
        let initial;
        if (id) {
          try {
            initial = await api('/runs/' + id);
          } catch (e) {
            if (linked) throw e;
            if (e.status !== 404 && e.status !== 422) throw e;
          }
        }
        if (!initial) {
          initial = await api('/runs', { id: crypto.randomUUID(), warmup: true });
        }
        if (!cancelled) {
          setModel(meta);
          applySnapshot(initial, true);
        }
      } catch (e) {
        if (!cancelled) setError(e.message);
      }
    }
    boot();
    return () => {
      cancelled = true;
    };
  }, [epoch]);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 9500);
    return () => clearTimeout(timer);
  }, [toast]);

  async function execute(task, options = {}) {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setError('');
    retry.current = null;
    try {
      const next = await task();
      applySnapshot(next, options.restore, options.notify);
      if (options.close) setDialog(null);
    } catch (e) {
      setPlaying(false);
      setError(e.message);
      retry.current = () => execute(task, options);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  function advance(kind = scenario, inputs = draft.current) {
    const request = { request_id: crypto.randomUUID(), scenario: kind, controls: { ...inputs } };
    const path = '/runs/' + current.current.run.id + '/batches';
    return execute(() => api(path, request), { notify: true });
  }
  const tick = useRef(null);
  tick.current = advance;
  useEffect(() => {
    if (!playing || busy || !state) return;
    const timer = setTimeout(() => tick.current(), 2400);
    return () => clearTimeout(timer);
  }, [playing, busy, state]);

  function preset(id) {
    if (lock.current) return;
    const inputs = { ...presets[id].controls };
    draft.current = inputs;
    dirty.current = false;
    setScenario(id);
    setControls(inputs);
    advance(id, inputs);
  }
  function updateDraft(key, value) {
    setPlaying(false);
    dirty.current = true;
    draft.current = { ...draft.current, [key]: value };
    setControls(draft.current);
    setScenario('custom');
  }
  function commit(key, value) {
    if (!dirty.current || lock.current) return;
    dirty.current = false;
    advance('custom', { ...draft.current, [key]: value });
  }
  function close() {
    inspectTicket.current++;
    setDialog(null);
  }
  async function showHistory() {
    setPlaying(false);
    setError('');
    try {
      setRuns(await api('/runs'));
      setDialog({ type: 'runs' });
    } catch (e) {
      setError(e.message);
    }
  }
  const inspect = useCallback(async (seq) => {
    const ticket = ++inspectTicket.current;
    setPlaying(false);
    setToast(null);
    setBatch(null);
    setDialog({ type: 'batch', seq });
    try {
      const detail = await api('/runs/' + current.current.run.id + '/batches/' + seq);
      if (ticket === inspectTicket.current) setBatch(detail);
    } catch (e) {
      if (ticket === inspectTicket.current) {
        setDialog(null);
        setError(e.message);
      }
    }
  }, []);
  const base = state ? '/runs/' + state.run.id : '';
  const openCount = state?.incidents.filter((i) => !i.acknowledged).length || 0;
  function switchRun(id) {
    setPlaying(false);
    execute(() => api('/runs/' + id), { restore: true, close: true });
  }
  function newRun() {
    setPlaying(false);
    const id = crypto.randomUUID();
    execute(() => api('/runs', { id, warmup: true }), { restore: true, close: true });
  }

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <a href="#monitor" className="brand" aria-label="ML Sentinel monitor">
            <span className="logo">
              <Activity size={24} strokeWidth={2.65} />
            </span>
            ML <b>Sentinel</b>
          </a>
          <nav className="main-nav" aria-label="Workspace">
            {tabs.map(([id, label]) => (
              <a href={'#' + id} key={id} aria-current={tab === id ? 'page' : undefined}>
                {label}
                {id === 'incidents' && openCount > 0 && (
                  <small>{openCount > 99 ? '99+' : openCount}</small>
                )}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <span className={'connection ' + (state ? 'online' : '')}>
              <i />
              {state ? 'Engine online' : 'Connecting'}
            </span>
            <button
              className="icon-btn history-btn"
              title="Run history"
              aria-label="Run history"
              disabled={!state || busy}
              onClick={showHistory}
            >
              <FolderClock size={19} />
            </button>
            <button
              className="icon-btn bell"
              title="Notifications"
              aria-label="Notifications"
              disabled={!state}
              onClick={() => setDialog({ type: 'notices' })}
            >
              <Bell size={19} />
              {openCount > 0 && <i />}
            </button>
          </div>
        </div>
      </header>
      <main className="shell">
        {error && (
          <div role="alert" className="error-banner">
            <CircleAlert size={18} />
            <span>{error}</span>
            <button
              className="text-button"
              onClick={() => (retry.current ? retry.current() : setEpoch((n) => n + 1))}
            >
              Retry
            </button>
          </div>
        )}
        {!state || !model ? (
          <div className="loading">
            <span className="logo">
              <Activity />
            </span>
            <h1>Connecting to the monitor</h1>
            <p>Loading the trained model and batch history.</p>
          </div>
        ) : tab === 'monitor' ? (
          <>
            <section className="hero">
              <div className="hero-copy">
                <div className="eyebrow">
                  <span className="tiny-line" /> PREDICTIVE MAINTENANCE
                </div>
                <h1>
                  Machine health
                  <br />
                  <em>monitor.</em>
                </h1>
                <p>
                  Adjust the milling cell and watch failure risk and drift evolve, batch by batch.
                </p>
                <div className="hero-actions">
                  <button
                    className="btn primary"
                    disabled={busy && !playing}
                    onClick={() => {
                      if (playing) setPlaying(false);
                      else {
                        setPlaying(true);
                        advance();
                      }
                    }}
                  >
                    {playing ? (
                      <Pause size={16} fill="currentColor" />
                    ) : (
                      <Play size={16} fill="currentColor" />
                    )}
                    {playing ? 'Pause simulation' : 'Play simulation'}
                  </button>
                  <button className="btn secondary" onClick={() => advance()} disabled={busy}>
                    <SkipForward size={16} />
                    Run one batch
                  </button>
                </div>
              </div>
              <div className="machine-window">
                <div className="machine-grid" />
                <Suspense fallback={<div className="scene-loading">Loading spindle…</div>}>
                  <MachineScene
                    rpm={state.latest?.sensors.rpm || 0}
                    risk={state.latest?.risk || 0}
                    running={playing}
                  />
                </Suspense>
                <div className="machine-caption">
                  <Crosshair size={14} /> Milling spindle
                </div>
                <div className="machine-reading">
                  <span>SPEED</span>
                  <strong>
                    {Math.round(state.latest?.sensors.rpm || 0).toLocaleString()} <small>rpm</small>
                  </strong>
                </div>
              </div>
            </section>
            <div className="section-strip">
              <div className="strip-title">
                <span className={'pulse ' + (playing ? 'active' : '')} />
                <h2>Telemetry overview</h2>
              </div>
              <span className="strip-meta">
                {playing ? 'Playing' : 'Paused'}
                <i /> {state.latest ? batchId(state.latest.seq) : 'No batches'}
                <i /> {model.batch_size} rows / batch
              </span>
            </div>
            <Monitor
              state={state}
              model={model}
              controls={controls}
              scenario={scenario}
              busy={busy}
              onPreset={preset}
              onDraft={updateDraft}
              onCommit={commit}
              onBatch={inspect}
              onRelease={() => execute(() => api(base + '/labels', {}), { notify: true })}
            />
          </>
        ) : tab === 'incidents' ? (
          <section className="page-space">
            <div className="page-title">
              <span className="eyebrow">
                <Bell size={15} /> INVESTIGATION
              </span>
              <h1>Incident explorer</h1>
              <p>
                Inspect the measured change, its threshold, and the batch that triggered each alert.
              </p>
            </div>
            <Suspense fallback={<p>Loading incidents…</p>}>
              <IncidentExplorer
                incidents={state.incidents}
                busy={busy}
                onInspect={inspect}
                onAcknowledge={(id) =>
                  execute(() => api(base + '/incidents/' + id + '/acknowledge', {}))
                }
              />
            </Suspense>
          </section>
        ) : (
          <ModelReport model={model} />
        )}
        {state && (
          <footer>
            <span>
              <CircuitBoard size={14} />
              ML Sentinel
            </span>
            <span>
              {state.run.model} <i /> Run {state.run.id.slice(0, 8)}
            </span>
          </footer>
        )}
      </main>
      {toast && (
        <aside className={'toast ' + toast.item.severity} role="status">
          <div className="toast-top">
            <span>
              <Bell size={15} /> Batch notification
            </span>
            <button
              className="icon-btn"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
            >
              <X size={15} />
            </button>
          </div>
          <strong>{toast.item.title}</strong>
          <p>
            {batchId(toast.item.seq)} · {toast.item.measure} {measure(toast.item, toast.item.value)}{' '}
            · limit {measure(toast.item, toast.item.limit)}
          </p>
          {toast.risk != null && <p>Mean model risk {percent(toast.risk)}</p>}
          <div className="toast-bottom">
            <button className="text-button" onClick={() => inspect(toast.item.seq)}>
              View batch
            </button>
            <small>
              {toast.count} new {toast.count === 1 ? 'alert' : 'alerts'}
            </small>
          </div>
        </aside>
      )}
      {dialog?.type === 'runs' && (
        <Dialog title="Run history" onClose={close}>
          <RunList
            runs={runs}
            current={state.run.id}
            onSwitch={switchRun}
            onNew={newRun}
            busy={busy}
          />
        </Dialog>
      )}
      {dialog?.type === 'batch' && (
        <Dialog title={'Batch ' + batchId(dialog.seq)} onClose={close}>
          <BatchDetails data={batch} />
        </Dialog>
      )}
      {dialog?.type === 'notices' && (
        <Dialog title="Notifications" onClose={close}>
          <p className="small-body">{openCount} open incidents in this run.</p>
          <div className="notice-list">
            {state.incidents.slice(0, 8).map((item) => (
              <button className="notice-row" key={item.id} onClick={() => inspect(item.seq)}>
                <Bell size={16} />
                <span>
                  <b>{item.title}</b>
                  <small>
                    {batchId(item.seq)} · {item.measure} {measure(item, item.value)}
                  </small>
                </span>
                <ChevronRight size={15} />
              </button>
            ))}
          </div>
          <a className="btn small" href="#incidents" onClick={close}>
            Open incident explorer
          </a>
        </Dialog>
      )}
    </>
  );
}
createRoot(document.getElementById('root')).render(<App />);
