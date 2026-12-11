import { useState } from 'react';
import { CheckCircle2, CloudOff, Hammer, RefreshCw, Wifi, WifiOff } from 'lucide-react';
import { locationText } from '../data.js';
import { fmt, fmtDate } from '../i18n.js';
import { Field, Modal, StatusPill, UrgencyPill, Timeline } from '../ui.jsx';
import ReqTag from '../ReqTag.jsx';

// status as the worker sees it: queued offline updates count immediately on the device
export const effectiveStatus = (req, outbox) => {
  const mine = outbox.filter(o => o.requestId === req.id);
  return mine.length ? mine[mine.length - 1].status : req.status;
};

export function NetworkBanner({ online, simOffline, setSimOffline, outbox, lastSync }) {
  return <div className={`net-banner ${online ? 'online' : 'offline'}`}>
    <div className="net-state">{online ? <Wifi size={18}/> : <WifiOff size={18}/>}<div><strong>{online ? 'Online' : 'Offline – no network (e.g. basement or plant room)'}</strong>
      <small>{online ? 'Updates are uploaded straight away.' : 'Status updates are saved on this device and uploaded when the connection is back.'}</small></div></div>
    <ReqTag ids={['R06']}/>
    <div className="net-actions">
      {outbox.length > 0 && <span className="pill pending"><CloudOff size={12}/>&nbsp;{outbox.length} saved on this device</span>}
      {online && outbox.length > 0 && <span className="pill in-progress"><RefreshCw size={12} className="spin"/>&nbsp;Uploading…</span>}
      <label className="switch"><input type="checkbox" checked={!simOffline} onChange={e => setSimOffline(!e.target.checked)}/><span>Simulated network: {simOffline ? 'Offline' : 'Online'}</span></label>
    </div>
    {lastSync && <div className="sync-note"><CheckCircle2 size={14}/> Uploaded {lastSync.count} update{lastSync.count > 1 ? 's' : ''} {lastSync.seconds.toFixed(1)} s after the connection came back (limit 60 s) – {fmt('en', lastSync.at)}</div>}
  </div>;
}

export function MyJobs({ user, requests, outbox, onOpen, banner }) {
  const jobs = requests.filter(r => r.assignee === user.id && r.status !== 'closed');
  const order = { in_progress: 0, reopened: 1, scheduled: 2, resolved: 3 };
  jobs.sort((a, b) => (order[effectiveStatus(a, outbox)] ?? 9) - (order[effectiveStatus(b, outbox)] ?? 9));
  return <section>
    <div className="page-heading"><div><div className="eyebrow">{user.kind.toUpperCase()}</div><h1>My jobs</h1><p>Requests assigned to {user.name}. Start work and mark jobs resolved with a completion note.</p></div></div>
    {banner}
    <div className="card-list">{jobs.length === 0 ? <div className="panel empty-state">No jobs assigned to you.</div> : jobs.map(r => {
      const st = effectiveStatus(r, outbox), pending = outbox.some(o => o.requestId === r.id);
      return <button key={r.id} className="request-card" onClick={() => onOpen(r.id)}>
        <div className="rc-main"><div className="rc-top"><strong>{r.id}</strong><StatusPill status={st}/><UrgencyPill urgency={r.urgency}/>{r.outOfHours && <span className="pill ooh">Out of hours</span>}{pending && <span className="pill pending"><CloudOff size={11}/>&nbsp;Not uploaded yet</span>}</div>
          <div className="rc-title">{r.category} · {locationText(r)}</div><small>Scheduled {r.scheduled ? fmtDate('en', r.scheduled) : '—'} · {r.description}</small></div>
      </button>;
    })}</div>
  </section>;
}

export function WorkerDetail({ req, outbox, online, onClose, onStatus }) {
  const [note, setNote] = useState('');
  const st = effectiveStatus(req, outbox);
  const pending = outbox.filter(o => o.requestId === req.id);
  const canStart = st === 'scheduled' || st === 'reopened';
  const canResolve = ['scheduled', 'in_progress', 'reopened'].includes(st);
  return <Modal onClose={onClose} wide eyebrow={`${req.id} · SCHEDULED ${req.scheduled ? fmtDate('en', req.scheduled).toUpperCase() : '—'}`} title={req.category} subtitle={locationText(req)}>
    <div className="detail-tags"><StatusPill status={st}/><UrgencyPill urgency={req.urgency}/>{!online && <span className="pill pending"><WifiOff size={11}/>&nbsp;Offline</span>}</div>
    <div className="detail-description"><strong>Issue description</strong><p>{req.description}</p></div>
    {pending.length > 0 && <div className="assumption-note"><CloudOff size={16}/> {pending.length} update(s) saved on this device, waiting to upload. <ReqTag ids={['R06']}/></div>}
    {canStart && <div className="modal-actions left"><button className="secondary-btn" onClick={() => onStatus(req.id, 'in_progress', '')}><Hammer size={15}/> Start work</button></div>}
    {canResolve && <div className="section-block"><h4>Mark resolved <ReqTag ids={['R10']}/></h4>
      <Field label="Completion note (required)" hint="Describe what was done. The request cannot be resolved without it."><textarea rows="3" value={note} onChange={e => setNote(e.target.value)} placeholder="e.g. Replaced the tap washer and checked for leaks."/></Field>
      <div className="modal-actions"><button className="primary-btn" disabled={!note.trim()} onClick={() => { onStatus(req.id, 'resolved', note.trim()); onClose(); }}><CheckCircle2 size={16}/> Mark resolved</button></div></div>}
    {st === 'resolved' && <p className="muted">Resolved – waiting for the resident to confirm or reopen.</p>}
    <Timeline history={req.history}/>
  </Modal>;
}
