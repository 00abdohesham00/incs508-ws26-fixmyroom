import { AlertCircle, Tag } from 'lucide-react';
import { FEATURES, TRACE } from '../trace.js';
import { Pill } from '../ui.jsx';

export default function Traceability() {
  const featureName = id => FEATURES.find(f => f.id === id)?.name || '';
  const filled = TRACE.filter(r => r.where).length;
  return <section><div className="page-heading"><div><div className="eyebrow">SRS ↔ PROTOTYPE</div><h1>Requirement traceability</h1><p>Where each SRS requirement (R01–R20) is demonstrated in this prototype. Requirement details follow the team-authored M2/SRS.md.</p></div><div className="report-date"><Tag size={16}/> {filled} / {TRACE.length} traced</div></div>
    <div className="feature-row">{FEATURES.map(f => <div key={f.id} className="feature-chip"><strong>{f.id}</strong> {f.name || '—'}<small>{TRACE.filter(r => r.feature === f.id).map(r => r.id).join(', ')}</small></div>)}</div>
    <div className="proposed-feature"><strong>F6 — Handle out-of-hours emergencies</strong><p>The demo flags urgent requests reported outside the assumed weekday working hours, alerts the on-call caretaker and shows an escalation after 30 minutes without acknowledgement.</p><small>The weekday 08:00–17:00 hours and browser-only alerts are prototype assumptions. They need stakeholder validation; no real notification is sent.</small></div>
    <div className="panel"><div className="table-wrap"><table className="trace-table"><thead><tr><th>ID</th><th>TYPE</th><th>FEATURE</th><th>REQUIREMENT (FROM SRS)</th><th>WHERE IN PROTOTYPE</th><th>HOW TO DEMO</th></tr></thead><tbody>{TRACE.map(r => <tr key={r.id}><td><span className="req-tag">{r.id}</span></td><td>{r.type ? <Pill>{r.type}</Pill> : <span className="trace-empty">—</span>}</td><td>{r.feature ? <><strong>{r.feature}</strong><small>{featureName(r.feature)}</small></> : <span className="trace-empty">—</span>}</td><td>{r.label || <span className="trace-empty">Not yet filled in</span>}</td><td>{r.where || <span className="trace-empty">—</span>}</td><td>{r.demo || <span className="trace-empty">—</span>}</td></tr>)}</tbody></table></div></div>
    <div className="report-note"><AlertCircle size={16}/> Badges such as <span className="req-tag">R01</span> appear next to the interface elements that demonstrate each requirement. Use the “Requirement tags” switch in the top bar to show or hide them. Use “Signed in as” in the sidebar to switch between resident, head caretaker, caretaker/contractor and management.</div>
  </section>;
}
