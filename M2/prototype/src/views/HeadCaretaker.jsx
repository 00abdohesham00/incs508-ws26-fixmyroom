import { useMemo, useState } from 'react';
import { AlertCircle, ArrowUpRight, CalendarCheck, ClipboardList, Filter, Gauge, Lock, Search, ShieldAlert, UserX } from 'lucide-react';
import { STATUSES, URGENCIES, WORKERS, isOpen, locationText, userById } from '../data.js';
import { statusLabel, fmtDate } from '../i18n.js';
import { Field, Modal, Stat, StatusPill, UrgencyPill, Timeline, EmailList } from '../ui.jsx';
import ReqTag from '../ReqTag.jsx';

export function RequestQueue({ requests, onOpen, escalated = 0, onShowOoh }) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('open');
  const [urgency, setUrgency] = useState('all');
  const list = useMemo(() => requests.filter(r => {
    const text = `${r.id} ${r.residentName} ${locationText(r)} ${r.category} ${r.description}`.toLowerCase();
    return text.includes(query.toLowerCase())
      && (status === 'all' || (status === 'open' ? isOpen(r) : r.status === status))
      && (urgency === 'all' || (urgency === 'none' ? !r.urgency : r.urgency === urgency));
  }).sort((a, b) => URGENCIES.indexOf(a.urgency ?? 'Urgent') - URGENCIES.indexOf(b.urgency ?? 'Urgent') || b.createdAt.localeCompare(a.createdAt)), [requests, query, status, urgency]);

  const open = requests.filter(isOpen);
  return <section>
    <div className="page-heading"><div><div className="eyebrow">HEAD CARETAKER</div><h1>Request queue</h1><p>Set the urgency of new requests and assign each one to a caretaker or contractor with a date.</p></div></div>
    {escalated > 0 && <button className="escalation-banner as-button" onClick={onShowOoh}><ShieldAlert size={18}/><div><strong>{escalated} out-of-hours urgent request{escalated > 1 ? 's' : ''} passed to you</strong><small>Not acknowledged by the on-call caretaker within 30 minutes – open Out-of-hours</small></div><ReqTag ids={['R19']}/></button>}
    <div className="stats-grid">
      <Stat icon={AlertCircle} label="Urgency not set" value={open.filter(r => !r.urgency).length} note="Need a decision" tone="orange"/>
      <Stat icon={Gauge} label="Urgent & open" value={open.filter(r => r.urgency === 'Urgent').length} note="Handle first" tone="purple"/>
      <Stat icon={UserX} label="Unassigned" value={open.filter(r => !r.assignee).length} note="No caretaker or contractor" tone="blue"/>
      <Stat icon={ClipboardList} label="Open requests" value={open.length} note="Not yet resolved" tone="green"/>
    </div>
    <div className="toolbar"><div className="searchbox"><Search size={17}/><input placeholder="Search ID, resident, location…" value={query} onChange={e => setQuery(e.target.value)}/></div>
      <div className="filters"><Filter size={16}/>
        <select value={status} onChange={e => setStatus(e.target.value)}><option value="open">All open</option><option value="all">All statuses</option>{STATUSES.map(s => <option key={s} value={s}>{statusLabel('en', s)}</option>)}</select>
        <select value={urgency} onChange={e => setUrgency(e.target.value)}><option value="all">All urgencies</option><option value="none">Not set</option>{URGENCIES.map(u => <option key={u}>{u}</option>)}</select></div></div>
    <div className="panel"><div className="table-wrap"><table><thead><tr><th>REQUEST</th><th>LOCATION</th><th>URGENCY</th><th>STATUS</th><th>ASSIGNED TO</th><th>SCHEDULED</th><th></th></tr></thead>
      <tbody>{list.length ? list.map(r => <tr key={r.id} className="click-row" onClick={() => onOpen(r.id)}>
        <td><div className="request-name">{r.category}: {r.description.slice(0, 48)}{r.description.length > 48 ? '…' : ''}</div><small>{r.id} · {r.residentName}</small></td>
        <td><span className="location-cell">{r.building}</span><small>{r.locationType === 'room' ? `Room ${r.location}` : r.location}</small></td>
        <td><UrgencyPill urgency={r.urgency}/>{r.outOfHours && <span className="pill ooh">Out of hours</span>}</td><td><StatusPill status={r.status}/></td>
        <td>{r.assignee ? <div className="assignee"><span className="mini-avatar">{userById(r.assignee).name.split(' ').map(x => x[0]).join('').slice(0, 2)}</span>{userById(r.assignee).name}</div> : <span className="muted">Unassigned</span>}</td>
        <td>{r.scheduled ? fmtDate('en', r.scheduled) : '—'}</td>
        <td><button className="row-arrow" aria-label="Open request"><ArrowUpRight size={16}/></button></td></tr>)
        : <tr><td colSpan="7" className="empty-state">No matching requests.</td></tr>}</tbody></table></div></div>
    <div className="table-foot">Showing <strong>{list.length}</strong> of <strong>{requests.length}</strong> requests</div>
  </section>;
}

export function HeadDetail({ req, onClose, onUrgency, onAssign }) {
  const [assignee, setAssignee] = useState(req.assignee || '');
  const [date, setDate] = useState(req.scheduled || '');
  const editable = req.status !== 'closed' && req.status !== 'resolved';
  const changed = assignee !== (req.assignee || '') || date !== (req.scheduled || '');
  return <Modal onClose={onClose} wide eyebrow={`${req.id} · REPORTED ${fmtDate('en', req.createdAt)}`} title={`${req.category} – ${req.locationType === 'room' ? 'room' : 'shared area'}`} subtitle={locationText(req)}>
    <div className="detail-tags"><StatusPill status={req.status}/><UrgencyPill urgency={req.urgency}/>{req.outOfHours && <><span className="pill ooh">Out of hours</span><ReqTag ids={['R16']}/></>}</div>
    {req.outOfHours && <p className="muted small">Submitted outside working hours and marked as an emergency by the resident, so it was flagged Urgent and sent to the on-call caretaker. You can change the urgency here.</p>}
    <div className="detail-description"><strong>Issue description</strong><p>{req.description}</p><small>Reported by {req.residentName}{req.anonymised ? ' (personal data removed after 12 months)' : ''}</small></div>

    <div className="section-block"><h4>Urgency <ReqTag ids={['R04']}/></h4>
      <div className="segmented">{URGENCIES.map(u => <button key={u} type="button" disabled={!editable} className={req.urgency === u ? `on ${u.toLowerCase()}` : ''} onClick={() => onUrgency(req.id, u)}>{u}</button>)}</div>
      <p className="muted small"><Lock size={12}/> Only the head caretaker can set urgency. Residents and caretakers see it read-only.</p></div>

    <div className="section-block"><h4>Assign & schedule <ReqTag ids={['R05']}/></h4>
      <div className="form-grid">
        <Field label="Assign to (exactly one)"><select value={assignee} disabled={!editable} onChange={e => setAssignee(e.target.value)}>
          <option value="">— Select caretaker or contractor —</option>
          <optgroup label="Caretakers">{WORKERS.filter(w => w.kind === 'Caretaker').map(w => <option key={w.id} value={w.id}>{w.name}</option>)}</optgroup>
          <optgroup label="External contractors">{WORKERS.filter(w => w.kind === 'Contractor').map(w => <option key={w.id} value={w.id}>{w.name}</option>)}</optgroup>
        </select></Field>
        <Field label="Scheduled date"><input type="date" value={date} disabled={!editable} onChange={e => setDate(e.target.value)}/></Field>
      </div>
      <div className="modal-actions"><button className="primary-btn" disabled={!editable || !assignee || !date || !changed} onClick={() => onAssign(req.id, assignee, date)}><CalendarCheck size={16}/> Assign & schedule</button></div>
      {!editable && <p className="muted small">This request is {statusLabel('en', req.status).toLowerCase()} and can no longer be reassigned.</p>}
      <p className="muted small">Only the assigned caretaker or contractor can mark the work as resolved (R10).</p>
    </div>

    {req.completionNote && <div className="detail-description"><strong>Completion note</strong><p>{req.completionNote}</p></div>}
    <Timeline history={req.history}/>
    <EmailList emails={req.emails}/>
  </Modal>;
}
