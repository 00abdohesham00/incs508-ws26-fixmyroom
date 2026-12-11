import { useEffect } from 'react';
import { BellRing, Check, Clock3, Siren, TriangleAlert } from 'lucide-react';
import { USERS } from '../data.js';
import { onCallFor } from '../emergency.js';
import ReqTag from '../ReqTag.jsx';

const ON_CALL = USERS.filter(u => u.role === 'worker' && u.kind === 'Caretaker');
const HALF_HOUR = 30 * 60 * 1000;

function when(value) {
  if (!value) return '—';
  return new Date(value).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' });
}

export default function EmergencySupport({ user, requests, rota, onRotaChange, onAcknowledge, onEscalate }) {
  const alerts = requests.filter(r => r.outOfHours && r.urgency === 'Urgent');

  useEffect(() => {
    const check = () => alerts
      .filter(r => !r.outOfHoursAcknowledgedAt && !r.outOfHoursEscalatedAt
        && Date.now() - new Date(r.outOfHoursAt).getTime() >= HALF_HOUR)
      .forEach(r => onEscalate(r.id));
    check();
    const timer = setInterval(check, 30_000);
    return () => clearInterval(timer);
  }, [requests, onEscalate]);

  const heading = <div className="page-heading"><div><div className="eyebrow">F6 · OUT-OF-HOURS EMERGENCIES</div><h1>Emergency support</h1><p>Urgent reports outside the demo working hours go to the caretaker on call.</p></div><div className="report-date"><BellRing size={16}/> {alerts.length} urgent alert{alerts.length === 1 ? '' : 's'}</div></div>;

  if (user.role === 'head') return <section>
    {heading}
    <div className="panel form-panel">
      <div className="panel-head"><div><h3>On-call rota <ReqTag ids={['R17']}/></h3><p>Set who is on call on weekday nights and at weekends.</p></div><Clock3 size={18}/></div>
      <div className="assumption-note"><TriangleAlert size={16}/><span>Demo hours are weekdays, 08:00–17:00. Confirm the actual caretaker schedule with the client.</span></div>
      <div className="rota-grid">
        <label className="field"><span>Weekday nights</span><select value={rota.weekdayNight} onChange={e => onRotaChange({ ...rota, weekdayNight: e.target.value })}>{ON_CALL.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}</select></label>
        <label className="field"><span>Weekend</span><select value={rota.weekend} onChange={e => onRotaChange({ ...rota, weekend: e.target.value })}>{ON_CALL.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}</select></label>
      </div>
    </div>
    <div className="panel"><div className="panel-head"><div><h3>Out-of-hours urgent requests <ReqTag ids={['R19']}/></h3><p>Requests are escalated after 30 minutes without an on-call acknowledgement.</p></div></div>
      {alerts.length ? alerts.map(r => <article key={r.id} className={r.outOfHoursEscalatedAt ? 'emergency-alert escalated' : 'emergency-alert'}>
        <div className="rc-top"><strong>{r.id} · {r.category}</strong><span className={r.outOfHoursAcknowledgedAt ? 'emergency-status acknowledged' : 'emergency-status'}>{r.outOfHoursEscalatedAt ? 'Escalated to head caretaker' : r.outOfHoursAcknowledgedAt ? 'Acknowledged' : 'Waiting for acknowledgement'}</span></div>
        <div className="emergency-meta">Reported {when(r.createdAt)} · On call: {USERS.find(w => w.id === r.outOfHoursNotifiedTo)?.name || 'Not set'} · {r.outOfHoursAcknowledgedAt ? `Acknowledged ${when(r.outOfHoursAcknowledgedAt)}` : `Alert sent ${when(r.outOfHoursNotifiedAt)}`}</div>
      </article>) : <div className="empty-state">No out-of-hours urgent requests.</div>}
    </div>
  </section>;

  if (user.role === 'worker') {
    const mine = alerts.filter(r => r.outOfHoursNotifiedTo === user.id);
    return <section>{heading}
      <div className="panel"><div className="panel-head"><div><h3>On-call alerts <ReqTag ids={['R18']}/></h3><p>Alerts are simulated in this browser. No push notification is sent.</p></div><Siren size={18}/></div>
        {mine.length ? mine.map(r => <article key={r.id} className="emergency-alert">
          <div className="rc-top"><strong>{r.id} · {r.category}</strong><span className="pill urgent">Urgent</span></div>
          <p>{r.description}</p><div className="emergency-meta">Submitted {when(r.createdAt)} · Alert shown {when(r.outOfHoursNotifiedAt)}</div>
          {!r.outOfHoursAcknowledgedAt ? <div className="modal-actions"><button className="primary-btn" onClick={() => onAcknowledge(r.id)}><Check size={15}/> Acknowledge alert</button></div> : <p className="emergency-status acknowledged">Acknowledged {when(r.outOfHoursAcknowledgedAt)}</p>}
        </article>) : <div className="empty-state">There are no urgent out-of-hours alerts assigned to your rota.</div>}
      </div>
    </section>;
  }

  if (user.role === 'resident') {
    const mine = alerts.filter(r => r.residentId === user.id);
    return <section>{heading}
      {mine.length ? <div className="panel"><div className="panel-head"><div><h3>Your urgent out-of-hours requests <ReqTag ids={['R20']}/></h3><p>Urgent requests have a 24-hour response target (A2).</p></div></div>{mine.map(r => <div className="emergency-alert" key={r.id}><strong>{r.id} · {r.category}</strong><p>{r.outOfHoursEscalatedAt ? 'The head caretaker has been notified.' : 'The on-call caretaker has been notified.'}</p></div>)}</div>
        : <div className="emergency-guidance"><strong><Siren size={16}/> Emergency guidance <ReqTag ids={['R20']}/></strong><p>Urgent requests have a 24-hour response target (A2). For fire, gas, or flooding, call emergency services now.</p></div>}
    </section>;
  }

  return <section>{heading}<div className="panel"><div className="panel-head"><div><h3>Out-of-hours activity</h3><p>Current urgent alerts visible to management.</p></div></div>{alerts.length ? alerts.map(r => <article key={r.id} className="emergency-alert"><strong>{r.id} · {r.category}</strong><div className="emergency-meta">{r.outOfHoursEscalatedAt ? 'Escalated' : r.outOfHoursAcknowledgedAt ? 'Acknowledged' : 'Awaiting acknowledgement'}</div></article>) : <div className="empty-state">No out-of-hours urgent requests.</div>}</div></section>;
}
