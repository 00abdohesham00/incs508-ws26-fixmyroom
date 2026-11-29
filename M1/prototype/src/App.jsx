import { useEffect, useMemo, useState } from 'react';
import {
  Activity, AlertCircle, ArrowDownRight, ArrowUpRight, BarChart3, Bell,
  Building2, CalendarDays, Check, ChevronDown, ClipboardList, Clock3,
  FilePlus2, Filter, Home, LayoutDashboard, LogOut, Menu, Plus, Search,
  Settings, ShieldCheck, Tag, Users, Wrench, X
} from 'lucide-react';
import { FEATURES, TRACE } from './trace.js';

const seed = [
  { id: 'FM-1048', title: 'Water leaking under kitchen sink', building: 'Building A', room: 'A-204', category: 'Plumbing', priority: 'Urgent', status: 'In progress', resident: 'Maya Schmidt', assigned: 'Dariusz Nowak', created: '2026-11-27', due: '2026-11-28', description: 'Water is collecting in the cabinet below the shared kitchen sink.', notes: 'Please check the pipe connection.' },
  { id: 'FM-1047', title: 'Bedroom radiator not heating', building: 'Building B', room: 'B-118', category: 'Heating', priority: 'High', status: 'Open', resident: 'Lukas Weber', assigned: 'Unassigned', created: '2026-11-27', due: '', description: 'The radiator stays cold even when the thermostat is turned up.', notes: '' },
  { id: 'FM-1046', title: 'Laundry room light flickering', building: 'Building C', room: 'C-G01', category: 'Electrical', priority: 'Normal', status: 'Scheduled', resident: 'Sara Klein', assigned: 'Anna Fischer', created: '2026-11-26', due: '2026-11-29', description: 'Ceiling light near the washing machines flickers.', notes: 'Visit scheduled for afternoon.' },
  { id: 'FM-1045', title: 'Wardrobe door hinge loose', building: 'Building A', room: 'A-312', category: 'Furniture', priority: 'Low', status: 'Closed', resident: 'Jonas Wolf', assigned: 'Dariusz Nowak', created: '2026-11-24', due: '2026-11-26', description: 'One hinge is loose and the door is not aligned.', notes: 'Hinge tightened.' },
  { id: 'FM-1044', title: 'Bathroom drain blocked', building: 'Building B', room: 'B-206', category: 'Plumbing', priority: 'High', status: 'Open', resident: 'Nina Braun', assigned: 'Unassigned', created: '2026-11-23', due: '', description: 'Water drains very slowly from the shower.', notes: '' }
];

const initialForm = { title: '', building: 'Building A', room: '', category: 'Plumbing', priority: 'Normal', description: '' };
const statusOptions = ['Open', 'In progress', 'Scheduled', 'Closed'];
const priorities = ['Low', 'Normal', 'High', 'Urgent'];
const caretakers = ['Dariusz Nowak', 'Anna Fischer', 'Peter Müller'];

function readRequests() {
  try { const saved = localStorage.getItem('fixmyroom-requests'); return saved ? JSON.parse(saved) : seed; }
  catch { return seed; }
}
function Pill({ children, kind = '' }) { return <span className={`pill ${kind.toLowerCase().replaceAll(' ', '-')}`}>{children}</span>; }
function Field({ label, children }) { return <label className="field"><span>{label}</span>{children}</label>; }
function App() {
  const [requests, setRequests] = useState(readRequests);
  const [page, setPage] = useState('Overview');
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All statuses');
  const [priorityFilter, setPriorityFilter] = useState('All priorities');
  const [showNew, setShowNew] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [mobileNav, setMobileNav] = useState(false);
  const [showTags, setShowTags] = useState(() => { try { return localStorage.getItem('fixmyroom-show-tags') !== 'false'; } catch { return true; } });

  useEffect(() => { document.body.classList.toggle('hide-req-tags', !showTags); try { localStorage.setItem('fixmyroom-show-tags', String(showTags)); } catch {} }, [showTags]);

  useEffect(() => { localStorage.setItem('fixmyroom-requests', JSON.stringify(requests)); }, [requests]);
  const openCount = requests.filter(r => r.status !== 'Closed').length;
  const urgentCount = requests.filter(r => r.priority === 'Urgent' && r.status !== 'Closed').length;
  const closedCount = requests.filter(r => r.status === 'Closed').length;
  const filtered = useMemo(() => requests.filter(r => {
    const text = `${r.id} ${r.title} ${r.building} ${r.room} ${r.resident}`.toLowerCase();
    return text.includes(query.toLowerCase()) && (statusFilter === 'All statuses' || r.status === statusFilter) && (priorityFilter === 'All priorities' || r.priority === priorityFilter);
  }), [requests, query, statusFilter, priorityFilter]);

  function updateRequest(id, patch) {
    setRequests(old => old.map(r => r.id === id ? { ...r, ...patch } : r));
    setSelected(old => old?.id === id ? { ...old, ...patch } : old);
  }
  function submitRequest(e) {
    e.preventDefault();
    const item = { ...form, id: `FM-${1050 + requests.length}`, resident: 'Current resident', assigned: 'Unassigned', status: 'Open', created: new Date().toISOString().slice(0, 10), due: '', notes: '' };
    setRequests(old => [item, ...old]);
    setForm(initialForm); setShowNew(false); setPage('Requests');
  }
  const navItems = [
    { label: 'Overview', icon: LayoutDashboard },
    { label: 'Requests', icon: ClipboardList, count: openCount },
    { label: 'Reports', icon: BarChart3 },
    { label: 'Traceability', icon: Tag }
  ];

  return <div className="app-shell">
    <aside className={`sidebar ${mobileNav ? 'mobile-open' : ''}`}>
      <div className="brand"><div className="brand-mark"><Wrench size={19}/></div><div><strong>FixMyRoom</strong><small>CampusLiving Berlin</small></div><button className="close-nav" onClick={() => setMobileNav(false)}><X size={18}/></button></div>
      <div className="workspace-label">WORKSPACE</div>
      <nav>{navItems.map(({label, icon: Icon, count}) => <button key={label} className={`nav-item ${page === label ? 'active' : ''}`} onClick={() => {setPage(label);setMobileNav(false);}}><Icon size={18}/><span>{label}</span>{count > 0 && <b>{count}</b>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><ShieldCheck size={17}/></div><strong>Need assistance?</strong><p>Contact your housing office for help with a maintenance request.</p></div><div className="profile"><div className="avatar">SK</div><div><strong>Sabine Kraus</strong><small>Housing operations</small></div><ChevronDown size={16}/></div></div>
    </aside>
    {mobileNav && <div className="scrim" onClick={() => setMobileNav(false)}/>}
    <main className="main-area">
      <header className="topbar"><button className="mobile-menu" onClick={() => setMobileNav(true)}><Menu/></button><div className="breadcrumb">Workspace <span>/</span> <strong>{page}</strong></div><div className="top-actions"><button className={`tag-toggle ${showTags ? 'on' : ''}`} onClick={() => setShowTags(v => !v)} title="Show or hide R01–R15 badges in the interface"><Tag size={14}/> Requirement tags: {showTags ? 'on' : 'off'}</button><span className="date-label"><CalendarDays size={15}/> Saturday, 28 November 2026</span><button className="icon-btn" aria-label="Notifications"><Bell size={18}/><i/></button><div className="top-avatar">SK</div></div></header>
      <div className="content">
        {page === 'Overview' && <Overview requests={requests} openCount={openCount} urgentCount={urgentCount} closedCount={closedCount} onNew={() => setShowNew(true)} onView={() => setPage('Requests')} onSelect={setSelected}/>}
        {page === 'Requests' && <section><div className="page-heading"><div><div className="eyebrow">MAINTENANCE WORKSPACE</div><h1>Maintenance requests</h1><p>Review, prioritize and coordinate reported issues.</p></div><button className="primary-btn" onClick={() => setShowNew(true)}><Plus size={17}/> New request</button></div>
          <div className="toolbar"><div className="searchbox"><Search size={17}/><input placeholder="Search requests, rooms, residents..." value={query} onChange={e => setQuery(e.target.value)}/></div><div className="filters"><Filter size={16}/><select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>{['All statuses', ...statusOptions].map(x => <option key={x}>{x}</option>)}</select><select value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)}>{['All priorities', ...priorities].map(x => <option key={x}>{x}</option>)}</select></div></div>
          <RequestTable requests={filtered} onSelect={setSelected}/><div className="table-foot">Showing <strong>{filtered.length}</strong> of <strong>{requests.length}</strong> requests</div>
        </section>}
        {page === 'Reports' && <Reports requests={requests} openCount={openCount} closedCount={closedCount}/>}
        {page === 'Traceability' && <Traceability/>}
      </div>
      <footer>FixMyRoom prototype <span>•</span> Illustrative data — not a live maintenance service</footer>
    </main>
    {showNew && <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && setShowNew(false)}><form className="modal" onSubmit={submitRequest}><div className="modal-head"><div><div className="eyebrow">NEW MAINTENANCE ISSUE</div><h2>Report a problem</h2><p>Share the details so the housing team can review it.</p></div><button type="button" className="icon-btn" onClick={() => setShowNew(false)}><X/></button></div>
      <Field label="Short title"><input required maxLength="90" placeholder="e.g. Leaking kitchen tap" value={form.title} onChange={e => setForm({...form,title:e.target.value})}/></Field>
      <div className="form-grid"><Field label="Building"><select value={form.building} onChange={e => setForm({...form,building:e.target.value})}><option>Building A</option><option>Building B</option><option>Building C</option></select></Field><Field label="Room / location"><input required placeholder="e.g. A-204" value={form.room} onChange={e => setForm({...form,room:e.target.value})}/></Field></div>
      <div className="form-grid"><Field label="Category"><select value={form.category} onChange={e => setForm({...form,category:e.target.value})}>{['Plumbing','Heating','Electrical','Furniture','Appliance','Other'].map(x=><option key={x}>{x}</option>)}</select></Field><Field label="How urgent is it?"><select value={form.priority} onChange={e => setForm({...form,priority:e.target.value})}>{priorities.map(x=><option key={x}>{x}</option>)}</select></Field></div>
      <Field label="Description"><textarea required rows="4" placeholder="Describe what happened and where..." value={form.description} onChange={e => setForm({...form,description:e.target.value})}/></Field>
      <div className="assumption-note"><AlertCircle size={16}/> Urgency is a resident-selected indication in this prototype. Staff review rules need stakeholder agreement.</div>
      <div className="modal-actions"><button type="button" className="secondary-btn" onClick={() => setShowNew(false)}>Cancel</button><button className="primary-btn" type="submit"><FilePlus2 size={16}/> Submit request</button></div>
    </form></div>}
    {selected && <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && setSelected(null)}><div className="modal detail-modal"><div className="modal-head"><div><div className="eyebrow">{selected.id} · REPORTED {selected.created}</div><h2>{selected.title}</h2><p>{selected.building} · Room {selected.room}</p></div><button className="icon-btn" onClick={() => setSelected(null)}><X/></button></div>
      <div className="detail-tags"><Pill kind={selected.priority}>{selected.priority} priority</Pill><Pill kind={selected.status}>{selected.status}</Pill><Pill>{selected.category}</Pill></div><div className="detail-description"><strong>Issue description</strong><p>{selected.description}</p><small>Reported by {selected.resident}</small></div>
      <div className="form-grid"><Field label="Priority"><select value={selected.priority} onChange={e => updateRequest(selected.id,{priority:e.target.value})}>{priorities.map(x=><option key={x}>{x}</option>)}</select></Field><Field label="Status"><select value={selected.status} onChange={e => updateRequest(selected.id,{status:e.target.value})}>{statusOptions.map(x=><option key={x}>{x}</option>)}</select></Field></div>
      <div className="form-grid"><Field label="Assigned caretaker"><select value={selected.assigned} onChange={e => updateRequest(selected.id,{assigned:e.target.value})}><option>Unassigned</option>{caretakers.map(x=><option key={x}>{x}</option>)}</select></Field><Field label="Scheduled date"><input type="date" value={selected.due || ''} onChange={e => updateRequest(selected.id,{due:e.target.value,status:selected.status === 'Open' ? 'Scheduled' : selected.status})}/></Field></div>
      <Field label="Work notes"><textarea rows="3" placeholder="Add an update or completion note..." value={selected.notes || ''} onChange={e => updateRequest(selected.id,{notes:e.target.value})}/></Field>
      <div className="modal-actions"><button className="secondary-btn" onClick={() => setSelected(null)}>Close panel</button><button className="primary-btn" onClick={() => {updateRequest(selected.id,{status:'Closed'});setSelected(null);}}><Check size={16}/> Mark as closed</button></div>
    </div></div>}
  </div>;
}

function Overview({requests,openCount,urgentCount,closedCount,onNew,onView,onSelect}) {
  const latest = [...requests].sort((a,b)=>b.created.localeCompare(a.created)).slice(0,4);
  return <section><div className="page-heading"><div><div className="eyebrow">FRIDAY, 28 NOVEMBER 2026</div><h1>Good morning, Sabine <span>✦</span></h1><p>Here’s what’s happening across your residences today.</p></div><button className="primary-btn" onClick={onNew}><Plus size={17}/> Create request</button></div>
    <div className="stats-grid"><Stat icon={ClipboardList} label="Open requests" value={openCount} note="Awaiting completion" tone="blue"/><Stat icon={AlertCircle} label="Urgent attention" value={urgentCount} note="High-priority queue" tone="orange"/><Stat icon={Check} label="Closed requests" value={closedCount} note="Marked as completed" tone="green"/><Stat icon={Activity} label="Total requests" value={requests.length} note="All recorded requests" tone="purple"/></div>
    <div className="overview-grid"><div className="panel requests-panel"><div className="panel-head"><div><h3>Recent requests</h3><p>Latest maintenance reports from residents</p></div><button className="text-btn" onClick={onView}>View all <ArrowUpRight size={15}/></button></div><RequestTable requests={latest} onSelect={onSelect} compact/></div>
      <div className="panel priorities-panel"><div className="panel-head"><div><h3>Priority overview</h3><p>Current open workload</p></div><span className="soft-icon"><BarChart3 size={18}/></span></div>{priorities.slice().reverse().map(p=>{const count=requests.filter(r=>r.priority===p&&r.status!=='Closed').length;return <div className="priority-row" key={p}><div><Pill kind={p}>{p}</Pill><span>{count} requests</span></div><div className="bar-track"><i className={p.toLowerCase()} style={{width:`${openCount ? count/openCount*100 : 0}%`}}/></div></div>})}<div className="priority-foot"><span><Clock3 size={14}/> Priorities shown as entered/reviewed</span></div></div></div>
    <div className="info-strip"><div className="info-icon"><Building2 size={18}/></div><div><strong>Three residences. One maintenance workspace.</strong><p>Use the requests view to review reports, assign caretakers and update work status.</p></div><button className="secondary-btn" onClick={onView}>Manage requests <ArrowDownRight size={15}/></button></div>
  </section>;
}
function Stat({icon:Icon,label,value,note,tone}) { return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={19}/></div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-note">{note}</div></div>; }
function RequestTable({requests,onSelect,compact=false}) {
  return <div className="table-wrap"><table><thead><tr><th>REQUEST</th><th>LOCATION</th><th>PRIORITY</th><th>STATUS</th><th>ASSIGNED TO</th><th></th></tr></thead><tbody>{requests.length ? requests.map(r=><tr key={r.id} onClick={()=>onSelect(r)} className="click-row"><td><div className="request-name">{r.title}</div><small>{r.id} · {r.created}</small></td><td><span className="location-cell">{r.building}</span><small>Room {r.room}</small></td><td><Pill kind={r.priority}>{r.priority}</Pill></td><td><Pill kind={r.status}>{r.status}</Pill></td><td><div className="assignee"><span className="mini-avatar">{r.assigned==='Unassigned'?'—':r.assigned.split(' ').map(x=>x[0]).join('')}</span>{r.assigned}</div></td><td><button className="row-arrow" aria-label="Open request"><ArrowUpRight size={16}/></button></td></tr>) : <tr><td colSpan="6" className="empty-state">No matching requests. Try changing your filters.</td></tr>}</tbody></table></div>;
}
function Reports({requests,openCount,closedCount}) {
  const groups = ['Plumbing','Heating','Electrical','Furniture','Appliance','Other'].map(name=>({name,count:requests.filter(r=>r.category===name).length}));
  const max = Math.max(1,...groups.map(g=>g.count));
  return <section><div className="page-heading"><div><div className="eyebrow">OPERATIONS INSIGHTS</div><h1>Reports & performance</h1><p>A snapshot of maintenance activity using the prototype data.</p></div><div className="report-date"><CalendarDays size={16}/> All recorded dates</div></div>
    <div className="stats-grid"><Stat icon={ClipboardList} label="Total requests" value={requests.length} note="All recorded requests" tone="blue"/><Stat icon={Clock3} label="Currently open" value={openCount} note="Not yet closed" tone="orange"/><Stat icon={Check} label="Closed" value={closedCount} note="Marked as completed" tone="green"/><Stat icon={Users} label="Assigned" value={requests.filter(r=>r.assigned!=='Unassigned').length} note="Has a caretaker assigned" tone="purple"/></div>
    <div className="report-grid"><div className="panel"><div className="panel-head"><div><h3>Requests by category</h3><p>Distribution of recorded maintenance issues</p></div></div><div className="category-chart">{groups.map(g=><div className="category-line" key={g.name}><div><span>{g.name}</span><strong>{g.count}</strong></div><div className="bar-track"><i style={{width:`${g.count/max*100}%`}}/></div></div>)}</div></div>
    <div className="panel"><div className="panel-head"><div><h3>Request status</h3><p>Current distribution</p></div></div><div className="status-summary">{statusOptions.map(s=><div key={s}><span className="status-dot" data-status={s}/><span>{s}</span><strong>{requests.filter(r=>r.status===s).length}</strong></div>)}</div><div className="report-note"><AlertCircle size={16}/> Response and completion time metrics require reliable timestamps and agreed measurement definitions. They are not calculated in this prototype.</div></div></div>
  </section>;
}
function Traceability() {
  const featureName = id => FEATURES.find(f => f.id === id)?.name || '';
  const filled = TRACE.filter(r => r.where).length;
  return <section><div className="page-heading"><div><div className="eyebrow">SRS ↔ PROTOTYPE</div><h1>Requirement traceability</h1><p>Where each SRS requirement (R01–R15) is demonstrated in this prototype. Requirement IDs, types and features come from M1/SRS.md.</p></div><div className="report-date"><Tag size={16}/> {filled} / {TRACE.length} traced</div></div>
    <div className="panel"><div className="table-wrap"><table className="trace-table"><thead><tr><th>ID</th><th>TYPE</th><th>FEATURE</th><th>REQUIREMENT</th><th>WHERE IN PROTOTYPE</th><th>HOW TO DEMO</th></tr></thead><tbody>{TRACE.map(r => <tr key={r.id}><td><span className="req-tag">{r.id}</span></td><td>{r.type ? <Pill>{r.type}</Pill> : <span className="trace-empty">—</span>}</td><td>{r.feature ? <><strong>{r.feature}</strong><small>{featureName(r.feature)}</small></> : <span className="trace-empty">—</span>}</td><td>{r.label || <span className="trace-empty">Not yet filled in</span>}</td><td>{r.where || <span className="trace-empty">—</span>}</td><td>{r.demo || <span className="trace-empty">—</span>}</td></tr>)}</tbody></table></div></div>
    <div className="report-note"><AlertCircle size={16}/> Badges such as <span className="req-tag">R01</span> appear next to the interface elements that demonstrate each requirement. Use the “Requirement tags” switch in the top bar to show or hide them.</div>
  </section>;
}
export default App;
