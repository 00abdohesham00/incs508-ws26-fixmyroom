import { useEffect, useRef, useState } from 'react';
import { BellRing, CalendarDays, ClipboardList, Clock, FilePlus2, Inbox, Languages, Menu, Moon, RotateCcw, ShieldCheck, Tag, Wrench, X } from 'lucide-react';
import { ROLE_LABEL, USERS, applyStatus, loadState, resetState, runSystemJobs, saveState, userById } from './data.js';
import { LANGS, t } from './i18n.js';
import { MyRequests, ReportForm, ResidentDetail } from './views/Resident.jsx';
import { HeadDetail, RequestQueue } from './views/HeadCaretaker.jsx';
import { MyJobs, NetworkBanner, WorkerDetail } from './views/Worker.jsx';
import { DataRetention } from './views/Management.jsx';
import Traceability from './views/Traceability.jsx';
import { HeadOutOfHours, WorkerOnCall } from './views/OutOfHours.jsx';
import { CLOCKS, createAlert, demoNow, fastForward, isOutOfHours, runEscalation, shiftKey } from './oncall.js';

const PAGES = {
  resident: [{ key: 'mine', icon: Inbox, label: l => t(l, 'myRequests') }, { key: 'report', icon: FilePlus2, label: l => t(l, 'report') }],
  head: [{ key: 'queue', icon: ClipboardList, label: () => 'Request queue' }, { key: 'ooh', icon: Moon, label: () => 'Out-of-hours' }],
  worker: [{ key: 'jobs', icon: Wrench, label: () => 'My jobs' }, { key: 'oncall', icon: BellRing, label: () => 'On-call alerts' }],
  management: [{ key: 'retention', icon: ShieldCheck, label: () => 'Data retention' }]
};
const TRACE_PAGE = { key: 'trace', icon: Tag, label: () => 'Traceability' };

function storedGet(k, d) { try { return localStorage.getItem(k) ?? d; } catch { return d; } }
function storedSet(k, v) { try { localStorage.setItem(k, v); } catch {} }

function withJobs(s) {
  const r = runSystemJobs(s.requests, id => s.langs[id] || 'en');
  const e = runEscalation(s.alerts);                                  // R19
  return r.closed || r.anonymised || e.escalated ? { ...s, requests: r.requests, alerts: e.alerts } : s;
}

export default function App() {
  const [state, setState] = useState(() => withJobs(loadState()));
  const [userId, setUserId] = useState(() => userById(storedGet('fixmyroom-user', 'u-maya')) ? storedGet('fixmyroom-user', 'u-maya') : 'u-maya');
  const user = userById(userId);
  const [page, setPage] = useState(PAGES[user.role][0].key);
  const [openId, setOpenId] = useState(null);
  const [mobileNav, setMobileNav] = useState(false);
  const [showTags, setShowTags] = useState(() => storedGet('fixmyroom-show-tags', 'true') !== 'false');
  const [toast, setToast] = useState('');
  // F6 – demo clock so out-of-hours behaviour can be shown at any time of day
  const [clock, setClock] = useState(() => CLOCKS[storedGet('fixmyroom-clock', 'real')] ? storedGet('fixmyroom-clock', 'real') : 'real');
  const now = demoNow(clock);
  const outOfHours = isOutOfHours(now);
  useEffect(() => storedSet('fixmyroom-clock', clock), [clock]);
  // R06 – network state for caretakers / contractors
  const [browserOnline, setBrowserOnline] = useState(() => navigator.onLine);
  const [simOffline, setSimOffline] = useState(false);
  const [lastSync, setLastSync] = useState(null);
  const online = browserOnline && !simOffline;
  const lang = user.role === 'resident' ? state.langs[user.id] || 'en' : 'en';
  const langOf = id => state.langs[id] || 'en';

  useEffect(() => { saveState(state); }, [state]);
  useEffect(() => { document.body.classList.toggle('hide-req-tags', !showTags); storedSet('fixmyroom-show-tags', String(showTags)); }, [showTags]);
  useEffect(() => { const i = setInterval(() => setState(withJobs), 60e3); return () => clearInterval(i); }, []);
  useEffect(() => { const on = () => setBrowserOnline(true), off = () => setBrowserOnline(false);
    window.addEventListener('online', on); window.addEventListener('offline', off); return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off); }; }, []);
  useEffect(() => { if (!toast) return; const i = setTimeout(() => setToast(''), 3500); return () => clearTimeout(i); }, [toast]);

  // R06 – upload queued updates once the connection is back
  const reconnectedAt = useRef(null);
  useEffect(() => {
    if (!online) { reconnectedAt.current = null; return; }
    if (!state.outbox.length) return;
    reconnectedAt.current ??= Date.now();
    const timer = setTimeout(() => {
      const count = state.outbox.length, sentAt = new Date().toISOString();
      setState(s => {
        let requests = s.requests;
        for (const o of s.outbox) requests = requests.map(r => r.id === o.requestId && r.assignee === o.by.id
          ? { ...applyStatus(r, o.status, { by: o.by.name, note: o.note ? `${o.note} (recorded offline, uploaded later)` : 'Recorded offline, uploaded later', at: o.at, sentAt, lang: s.langs[r.residentId] || 'en' }), ...(o.status === 'resolved' ? { completionNote: o.note } : {}) } : r);
        return { ...s, requests, outbox: [] };
      });
      setLastSync({ count, seconds: (Date.now() - reconnectedAt.current) / 1000, at: sentAt });
      reconnectedAt.current = null;
    }, 1500);
    return () => clearTimeout(timer);
  }, [online, state.outbox]);

  function switchUser(id) {
    setUserId(id); storedSet('fixmyroom-user', id);
    storedSet(userById(id).role === 'resident' ? 'fixmyroom-last-resident' : 'fixmyroom-last-staff', id);
    setPage(PAGES[userById(id).role][0].key); setOpenId(null); setMobileNav(false);
  }
  // Quick Resident / Housing staff switch: goes back to the last user picked on that side
  function switchSide(side) {
    const key = side === 'resident' ? 'fixmyroom-last-resident' : 'fixmyroom-last-staff';
    const fallback = side === 'resident' ? 'u-maya' : 'u-dariusz';
    const id = storedGet(key, fallback);
    const u = userById(id);
    switchUser(u && (u.role === 'resident') === (side === 'resident') ? id : fallback);
  }
  const side = user.role === 'resident' ? 'resident' : 'staff';
  const update = (id, fn) => setState(s => ({ ...s, requests: s.requests.map(r => r.id === id ? fn(r) : r) }));

  // ----- actions -----
  function submitRequest(data, emergency) {
    const id = `FMR-${state.nextId}`;
    // R16 – an emergency reported outside working hours is flagged Urgent + out-of-hours automatically
    const ooh = Boolean(emergency) && outOfHours;
    const base = { id, residentId: user.id, residentName: user.name, residentEmail: user.email, building: user.building, ...data,
      urgency: ooh ? 'Urgent' : null, outOfHours: ooh, assignee: null, scheduled: '', status: 'submitted', createdAt: new Date().toISOString(), resolvedAt: null, closedAt: null, completionNote: '', history: [], emails: [], anonymised: false };
    const req = applyStatus(base, 'submitted', { by: user.name, lang, note: ooh ? 'Emergency reported outside working hours – flagged Urgent (out of hours) and sent to the on-call caretaker' : '' });
    // R18 – notify the on-call caretaker for the current shift
    const oncallId = state.oncall[shiftKey(now)];
    setState(s => ({ ...s, nextId: s.nextId + 1, requests: [req, ...s.requests], alerts: ooh ? [createAlert(id, oncallId), ...s.alerts] : s.alerts }));
    if (ooh) setToast(oncallId ? `${id}: on-call caretaker ${userById(oncallId).name} notified` : `${id}: nobody on call – passed to the head caretaker`);
    return { id, ooh };
  }
  const setOncall = (key, id) => { if (user.role !== 'head') return; setState(s => ({ ...s, oncall: { ...s.oncall, [key]: id } })); setToast(id ? `${userById(id).name} is on call` : 'Nobody on call for this shift'); };
  const ackAlert = id => setState(s => ({ ...s, alerts: s.alerts.map(a => a.id === id && a.to === user.id && !a.ackAt && !a.escalatedAt ? { ...a, ackAt: new Date().toISOString() } : a) }));
  const letTimePass = () => { setState(s => withJobs({ ...s, alerts: fastForward(s.alerts) })); setToast('Demo: 31 minutes passed'); };
  const setUrgency = (id, urgency) => { if (user.role !== 'head') return; update(id, r => ({ ...r, urgency })); setToast(`${id}: urgency set to ${urgency}`); };
  function assign(id, assignee, scheduled) {
    if (user.role !== 'head') return;
    update(id, r => {
      const x = { ...r, assignee, scheduled };
      return ['submitted', 'reopened'].includes(r.status)
        ? applyStatus(x, 'scheduled', { by: user.name, note: `Assigned to ${userById(assignee).name} for ${scheduled}`, lang: langOf(r.residentId) })
        : x;
    });
    setToast(`${id} assigned to ${userById(assignee).name}`);
  }
  function workerStatus(id, status, note) {
    if (status === 'resolved' && !note) return;                 // R10
    if (!online) { setState(s => ({ ...s, outbox: [...s.outbox, { requestId: id, status, note, at: new Date().toISOString(), by: { id: user.id, name: user.name } }] })); setToast('Saved on this device – will upload when online'); return; }
    update(id, r => ({ ...applyStatus(r, status, { by: user.name, note, lang: langOf(r.residentId) }), ...(status === 'resolved' ? { completionNote: note } : {}) }));
    setToast(`${id}: ${status === 'resolved' ? 'marked resolved' : 'work started'}`);
  }
  const reopen = (id, reason) => { update(id, r => applyStatus(r, 'reopened', { by: user.name, note: reason || 'Resident reports the problem is not fixed', lang })); setOpenId(null); };
  const confirmFixed = id => { update(id, r => applyStatus(r, 'closed', { by: user.name, note: 'Confirmed fixed by resident', lang })); setOpenId(null); };
  const runRetention = () => { const r = runSystemJobs(state.requests, langOf); setState(s => ({ ...s, requests: r.requests })); setToast(`Retention job: ${r.anonymised} anonymised, ${r.closed} auto-closed`); };
  const setLang = l => setState(s => ({ ...s, langs: { ...s.langs, [user.id]: l } }));
  const resetDemo = () => { resetState(); setState(withJobs(loadState())); setLastSync(null); setOpenId(null); setToast('Demo data reset'); };

  const pages = [...PAGES[user.role], TRACE_PAGE];
  const current = pages.find(p => p.key === page) || pages[0];
  const openReq = state.requests.find(r => r.id === openId);
  const visible = state.requests.filter(r => user.role !== 'resident' || r.residentId === user.id);

  return <div className="app-shell">
    <aside className={`sidebar ${mobileNav ? 'mobile-open' : ''}`}>
      <div className="brand"><div className="brand-mark"><Wrench size={19}/></div><div><strong>FixMyRoom</strong><small>CampusLiving Berlin</small></div><button className="close-nav" onClick={() => setMobileNav(false)}><X size={18}/></button></div>
      <div className="workspace-label">{ROLE_LABEL[user.role].toUpperCase()}</div>
      <nav>{pages.map(({ key, icon: Icon, label }) => <button key={key} className={`nav-item ${current.key === key ? 'active' : ''}`} onClick={() => { setPage(key); setMobileNav(false); }}><Icon size={18}/><span>{label(lang)}</span></button>)}</nav>
      <div className="sidebar-bottom">
        <div className="help-card"><strong>Signed in as (demo)</strong><p>Simulated login – switch user to see each role.</p>
          <div className="side-switch" role="group" aria-label="View as">
            <button className={side === 'resident' ? 'on' : ''} onClick={() => switchSide('resident')}>Resident</button>
            <button className={side === 'staff' ? 'on' : ''} onClick={() => switchSide('staff')}>Housing staff</button>
          </div>
          <select className="user-select" value={userId} onChange={e => switchUser(e.target.value)}>
            {Object.entries(ROLE_LABEL).map(([role, label]) => <optgroup key={role} label={label}>{USERS.filter(u => u.role === role).map(u => <option key={u.id} value={u.id}>{u.name}{u.kind ? ` (${u.kind})` : ''}</option>)}</optgroup>)}
          </select>
          <button className="text-btn reset" onClick={resetDemo}><RotateCcw size={13}/> Reset demo data</button></div>
        <div className="profile"><div className="avatar">{user.name.split(' ').map(x => x[0]).join('').slice(0, 2)}</div><div><strong>{user.name}</strong><small>{user.title || user.kind || ROLE_LABEL[user.role]}{user.room ? ` · ${user.room}` : ''}</small></div></div>
      </div>
    </aside>
    {mobileNav && <div className="scrim" onClick={() => setMobileNav(false)}/>}
    <main className="main-area">
      <header className="topbar"><button className="mobile-menu" onClick={() => setMobileNav(true)}><Menu/></button><div className="breadcrumb">{ROLE_LABEL[user.role]} <span>/</span> <strong>{current.label(lang)}</strong></div>
        <div className="top-actions">
          {user.role === 'resident' && <div className="lang-switch" title="R09"><Languages size={15}/>{Object.entries(LANGS).map(([k, v]) => <button key={k} className={lang === k ? 'on' : ''} onClick={() => setLang(k)}>{v}</button>)}</div>}
          <label className={`clock-select ${outOfHours ? 'ooh' : ''}`} title="Demo clock for F6 (out-of-hours)"><Clock size={14}/><select value={clock} onChange={e => setClock(e.target.value)}>{Object.entries(CLOCKS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
          <button className={`tag-toggle ${showTags ? 'on' : ''}`} onClick={() => setShowTags(v => !v)} title="Show or hide requirement badges in the interface"><Tag size={14}/> Requirement tags: {showTags ? 'on' : 'off'}</button>
          <span className="date-label"><CalendarDays size={15}/> {now.toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
        </div></header>
      <div className="content">
        {current.key === 'mine' && <MyRequests requests={visible} lang={lang} onOpen={setOpenId} onNew={() => setPage('report')}/>}
        {current.key === 'report' && <ReportForm key={user.id} user={user} lang={lang} requests={state.requests} outOfHours={outOfHours} onSubmit={submitRequest} onDone={() => setPage('mine')} onOpen={id => { setPage('mine'); setOpenId(id); }}/>}
        {current.key === 'queue' && <RequestQueue requests={state.requests} onOpen={setOpenId} escalated={state.alerts.filter(a => a.escalatedAt && !a.ackAt).length} onShowOoh={() => setPage('ooh')}/>}
        {current.key === 'jobs' && <MyJobs user={user} requests={state.requests} outbox={state.outbox} onOpen={setOpenId}
          banner={<NetworkBanner online={online} simOffline={simOffline} setSimOffline={setSimOffline} outbox={state.outbox} lastSync={lastSync}/>}/>}
        {current.key === 'ooh' && <HeadOutOfHours state={state} now={now} onSetOncall={setOncall} onFastForward={letTimePass}/>}
        {current.key === 'oncall' && <WorkerOnCall user={user} state={state} now={now} onAck={ackAlert} onFastForward={letTimePass}/>}
        {current.key === 'retention' && <DataRetention requests={state.requests} onRetention={runRetention}/>}
        {current.key === 'trace' && <Traceability/>}
      </div>
      <footer>FixMyRoom prototype <span>•</span> Illustrative data, simulated login and e-mail – not a live maintenance service</footer>
    </main>

    {openReq && user.role === 'resident' && <ResidentDetail key={openReq.id} req={openReq} lang={lang} onClose={() => setOpenId(null)} onReopen={reopen} onConfirm={confirmFixed}/>}
    {openReq && user.role === 'head' && <HeadDetail key={openReq.id} req={openReq} onClose={() => setOpenId(null)} onUrgency={setUrgency} onAssign={assign}/>}
    {openReq && user.role === 'worker' && <WorkerDetail key={openReq.id} req={openReq} outbox={state.outbox} online={online} onClose={() => setOpenId(null)} onStatus={workerStatus}/>}
    {toast && <div className="toast">{toast}</div>}
  </div>;
}
