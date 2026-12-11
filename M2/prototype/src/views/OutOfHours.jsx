import { AlarmClock, BellRing, CheckCircle2, FastForward, Moon, PhoneCall, ShieldAlert } from 'lucide-react';
import { WORKERS, locationText, userById } from '../data.js';
import { fmt } from '../i18n.js';
import { ESCALATE_AFTER_MIN, NOTIFY_LIMIT_MIN, WORK_HOURS_TEXT, minutesBetween, shiftKey, shiftLabel, upcomingShifts } from '../oncall.js';
import { StatusPill, UrgencyPill } from '../ui.jsx';
import ReqTag from '../ReqTag.jsx';

const CARETAKERS = WORKERS.filter(w => w.kind === 'Caretaker');
const minText = m => m < 1 ? `${Math.round(m * 60)} s` : `${m.toFixed(1)} min`;

function alertState(a) {
  if (a.ackAt) return { label: 'Acknowledged', cls: 'resolved' };
  if (a.escalatedAt) return { label: 'Passed to head caretaker', cls: 'reopened' };
  return { label: 'Waiting for on-call caretaker', cls: 'pending' };
}

function AlertCard({ a, req, onAck, showTo }) {
  const st = alertState(a);
  const notifyDelay = a.notifiedAt ? minutesBetween(a.submittedAt, a.notifiedAt) : null;
  return <article className="alert-card">
    <div className={`alert-icon ${st.cls}`}><BellRing size={18}/></div>
    <div className="alert-main">
      <div className="rc-top"><strong>{a.requestId}</strong><span className={`pill ${st.cls}`}>{st.label}</span>{req && <><UrgencyPill urgency={req.urgency}/><StatusPill status={req.status}/></>}</div>
      {req && <div className="rc-title">{req.category} · {locationText(req)}</div>}
      {req && <small>{req.description}</small>}
      <ul className="alert-facts">
        <li>Submitted {fmt('en', a.submittedAt)}</li>
        {showTo && <li>On-call caretaker: <strong>{a.to ? userById(a.to).name : 'none set'}</strong></li>}
        {a.notifiedAt && <li>Notified {minText(notifyDelay)} after submission (limit {NOTIFY_LIMIT_MIN} min) <ReqTag ids={['R18']}/></li>}
        {a.ackAt && <li>Acknowledged {minText(minutesBetween(a.notifiedAt, a.ackAt))} after notification</li>}
        {a.escalatedAt && <li>Passed to Dariusz Nowak (head caretaker) {fmt('en', a.escalatedAt)} – {a.escalateReason} <ReqTag ids={['R19']}/></li>}
      </ul>
      {onAck && !a.ackAt && !a.escalatedAt && <div className="modal-actions left"><button className="primary-btn" onClick={() => onAck(a.id)}><CheckCircle2 size={15}/> Acknowledge</button></div>}
    </div>
  </article>;
}

// Head caretaker: on-call rota (R17) and all out-of-hours alerts, including escalations (R19)
export function HeadOutOfHours({ state, now, onSetOncall, onFastForward }) {
  const shifts = upcomingShifts(7, now);
  const current = shiftKey(now);
  const alerts = [...state.alerts].sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
  const escalated = alerts.filter(a => a.escalatedAt && !a.ackAt);
  const byId = id => state.requests.find(r => r.id === id);
  return <section>
    <div className="page-heading"><div><div className="eyebrow">HEAD CARETAKER · F6</div><h1>Out-of-hours emergencies</h1><p>Set who is on call for each night and weekend, and see urgent requests that came in outside working hours ({WORK_HOURS_TEXT}).</p></div></div>
    {escalated.length > 0 && <div className="escalation-banner"><ShieldAlert size={18}/><div><strong>{escalated.length} out-of-hours urgent request{escalated.length > 1 ? 's' : ''} passed to you</strong><small>The on-call caretaker did not acknowledge within {ESCALATE_AFTER_MIN} minutes.</small></div><ReqTag ids={['R19']}/></div>}
    <div className="ooh-grid">
      <div className="panel"><div className="panel-head"><div><h3>On-call rota</h3><p>One caretaker per night (16:00–07:00) and per weekend day.</p></div><ReqTag ids={['R17']}/></div>
        <div className="rota-list">{shifts.map(k => <label key={k} className={`rota-row ${k === current ? 'current' : ''}`}>
          <span><Moon size={14}/> {shiftLabel(k)}{k === current && <em>current shift</em>}</span>
          <select value={state.oncall[k] || ''} onChange={e => onSetOncall(k, e.target.value)}>
            <option value="">— Nobody on call —</option>{CARETAKERS.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
        </label>)}</div>
      </div>
      <div className="panel"><div className="panel-head"><div><h3>Out-of-hours alerts</h3><p>Urgent requests submitted outside working hours.</p></div><ReqTag ids={['R16', 'R18', 'R19']}/></div>
        <div className="demo-tools"><button className="text-btn" onClick={onFastForward}><FastForward size={14}/> Demo: let {ESCALATE_AFTER_MIN + 1} minutes pass</button></div>
        {alerts.length === 0 ? <div className="empty-state">No out-of-hours urgent requests yet. Set the demo clock to "Tonight 22:30" and report an emergency as a resident.</div>
          : <div className="card-list">{alerts.map(a => <AlertCard key={a.id} a={a} req={byId(a.requestId)} showTo/>)}</div>}
      </div>
    </div>
  </section>;
}

// Caretaker: own on-call shifts and alerts to acknowledge (R18, R19)
export function WorkerOnCall({ user, state, now, onAck, onFastForward }) {
  const mine = state.alerts.filter(a => a.to === user.id).sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
  const myShifts = upcomingShifts(7, now).filter(k => state.oncall[k] === user.id);
  const onNow = state.oncall[shiftKey(now)] === user.id;
  const byId = id => state.requests.find(r => r.id === id);
  return <section>
    <div className="page-heading"><div><div className="eyebrow">{(user.kind || '').toUpperCase()} · F6</div><h1>On-call alerts</h1><p>Out-of-hours urgent requests sent to you while you are on call. Acknowledge within {ESCALATE_AFTER_MIN} minutes, otherwise the request is passed to the head caretaker.</p></div></div>
    <div className={`oncall-status ${onNow ? 'on' : ''}`}><PhoneCall size={18}/><div><strong>{onNow ? 'You are on call for the current shift' : 'You are not on call for the current shift'}</strong>
      <small>Your shifts in the next 7 days: {myShifts.length ? myShifts.map(shiftLabel).join(' · ') : 'none'}</small></div><ReqTag ids={['R17']}/></div>
    <div className="demo-tools"><button className="text-btn" onClick={onFastForward}><AlarmClock size={14}/> Demo: let {ESCALATE_AFTER_MIN + 1} minutes pass</button></div>
    {mine.length === 0 ? <div className="panel empty-state">No out-of-hours alerts for you.</div>
      : <div className="card-list">{mine.map(a => <AlertCard key={a.id} a={a} req={byId(a.requestId)} onAck={onAck}/>)}</div>}
  </section>;
}
