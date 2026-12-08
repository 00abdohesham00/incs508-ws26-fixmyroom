import { useEffect, useMemo, useState } from 'react';
import { CalendarClock, Check, Clock3, DoorOpen, MessageSquare, X } from 'lucide-react';
import { USERS } from '../data.js';

const KEY = 'fixmyroom-room-access-v1';
const residents = USERS.filter(u => u.role === 'resident');
const workers = USERS.filter(u => u.role === 'worker');

function seed() {
  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
  const later = new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 10);
  return [
    { id: 'VIS-001', residentId: 'u-maya', requestId: 'FMR-1001', workerId: 'u-anna', date: tomorrow, time: '10:00', reason: 'Inspect the bathroom pipe leak', status: 'pending', note: '', createdAt: new Date().toISOString() },
    { id: 'VIS-002', residentId: 'u-lukas', requestId: 'FMR-1002', workerId: 'u-peter', date: later, time: '14:00', reason: 'Check the radiator and heating valve', status: 'approved', note: '', createdAt: new Date().toISOString() }
  ];
}
function load() { try { const v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) ? v : seed(); } catch { return seed(); } }
function save(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch {} }

export default function RoomAccess({ user, onToast }) {
  const [visits, setVisits] = useState(load);
  const [form, setForm] = useState({ residentId: 'u-maya', requestId: 'FMR-1001', workerId: 'u-anna', date: new Date(Date.now() + 86400000).toISOString().slice(0, 10), time: '10:00', reason: '' });
  const [responses, setResponses] = useState({});
  useEffect(() => save(visits), [visits]);

  const mine = useMemo(() => visits.filter(v => user.role === 'resident' ? v.residentId === user.id : user.role === 'worker' ? v.workerId === user.id : true), [visits, user]);
  const canPropose = user.role === 'head';
  const canRespond = user.role === 'resident';

  function propose(e) {
    e.preventDefault();
    if (!form.reason.trim() || !form.date || !form.time) return;
    const id = `VIS-${String(Date.now()).slice(-6)}`;
    setVisits(v => [{ ...form, id, status: 'pending', note: '', createdAt: new Date().toISOString() }, ...v]);
    setForm(f => ({ ...f, reason: '' }));
    onToast?.('Visit proposal sent to resident for approval.');
  }
  function respond(id, status) {
    const note = responses[id] || '';
    setVisits(v => v.map(x => x.id === id ? { ...x, status, note } : x));
    onToast?.(status === 'approved' ? 'Visit approved.' : status === 'declined' ? 'Visit declined.' : 'Change request sent.');
  }
  function statusLabel(s) { return ({ pending: 'Awaiting resident', approved: 'Confirmed', declined: 'Declined', change_requested: 'Change requested' })[s] || s; }
  function person(id) { return USERS.find(x => x.id === id)?.name || 'Unknown'; }

  return <section>
    <div className="page-heading"><div><div className="eyebrow">PROPOSED F6 · ROOM ACCESS</div><h1>Room access & appointments</h1><p>Coordinate a maintenance visit before staff enter a resident's private room.</p></div><div className="report-date"><CalendarClock size={16}/> Visit coordination</div></div>
    <div className="assumption-note"><MessageSquare size={16}/><span><strong>Prototype assumption:</strong> This is a proposed feature based on open question OQ-01 in the M1 SRS. Room-entry permission and the final workflow require stakeholder confirmation. Demo data is stored in this browser only.</span></div>
    {canPropose && <form className="panel form-panel access-form" onSubmit={propose}>
      <div className="panel-head"><div><h3>Propose a room visit</h3><p>Send a proposed time to the resident for approval.</p></div><DoorOpen size={19}/></div>
      <div className="form-grid">
        <label className="field"><span>Resident</span><select value={form.residentId} onChange={e=>setForm(f=>({...f,residentId:e.target.value}))}>{residents.map(x=><option key={x.id} value={x.id}>{x.name} · {x.room}</option>)}</select></label>
        <label className="field"><span>Maintenance request</span><input value={form.requestId} onChange={e=>setForm(f=>({...f,requestId:e.target.value}))} required/></label>
        <label className="field"><span>Assigned staff member</span><select value={form.workerId} onChange={e=>setForm(f=>({...f,workerId:e.target.value}))}>{workers.map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
        <label className="field"><span>Proposed date</span><input type="date" min={new Date().toISOString().slice(0,10)} value={form.date} onChange={e=>setForm(f=>({...f,date:e.target.value}))} required/></label>
        <label className="field"><span>Proposed time</span><input type="time" value={form.time} onChange={e=>setForm(f=>({...f,time:e.target.value}))} required/></label>
      </div>
      <label className="field"><span>Reason for visit</span><textarea rows="2" maxLength="240" placeholder="Explain what needs to be inspected or repaired" value={form.reason} onChange={e=>setForm(f=>({...f,reason:e.target.value}))} required/></label>
      <div className="modal-actions"><button className="primary-btn" type="submit" disabled={!form.reason.trim()}>Send proposal</button></div>
    </form>}
    <div className="panel access-list">
      <div className="panel-head"><div><h3>{canRespond ? 'Visits requiring your response' : user.role === 'worker' ? 'My scheduled visits' : 'All room visits'}</h3><p>{mine.length} visit{mine.length===1?'':'s'} in this demo</p></div></div>
      {mine.length === 0 ? <div className="empty-state">No room visits to display.</div> : <div className="card-list">{mine.map(v=><article className="access-card" key={v.id}>
        <div className="access-icon"><DoorOpen size={19}/></div><div className="access-main"><div className="rc-top"><strong>{v.id}</strong><span className={`pill ${v.status==='approved'?'resolved':v.status==='declined'?'reopened':'pending'}`}>{statusLabel(v.status)}</span></div>
          <div className="rc-title">{v.reason}</div><small>{person(v.residentId)} · {person(v.workerId)} · Request {v.requestId}</small><div className="access-time"><Clock3 size={13}/>{v.date} at {v.time}</div>{v.note && <p className="muted small">Resident note: {v.note}</p>}
          {canRespond && v.status === 'pending' && <div className="access-response"><label className="field"><span>Optional note / alternative time</span><input value={responses[v.id]||''} onChange={e=>setResponses(s=>({...s,[v.id]:e.target.value}))} placeholder="Suggest another date or time"/></label><div className="modal-actions left"><button className="primary-btn" onClick={()=>respond(v.id,'approved')}><Check size={14}/> Approve visit</button><button className="secondary-btn" onClick={()=>respond(v.id,'change_requested')}>Request change</button><button className="secondary-btn" onClick={()=>respond(v.id,'declined')}><X size={14}/> Decline</button></div></div>}
        </div></article>)}</div>}
    </div>
    <div className="report-note"><CalendarClock size={16}/> This is a browser-only demonstration. It does not send real notifications, enforce access control, or grant physical door access.</div>
  </section>;
}
