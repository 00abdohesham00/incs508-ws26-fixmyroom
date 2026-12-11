import { AlertCircle, Tag } from 'lucide-react';
import { ACTIVE, FEATURES, REMOVED_FEATURES, TRACE } from '../trace.js';
import { Pill } from '../ui.jsx';

const allFeatures = [...FEATURES, ...REMOVED_FEATURES];

export default function Traceability() {
  const featureName = id => allFeatures.find(f => f.id === id)?.name || '';
  const traced = ACTIVE.filter(r => r.where).length;
  return <section><div className="page-heading"><div><div className="eyebrow">SRS ↔ PROTOTYPE · ITR2</div><h1>Requirement traceability</h1><p>Where each requirement in M2/SRS.md is demonstrated in this prototype. Statements, types, features and change tags are copied from the SRS.</p></div><div className="report-date"><Tag size={16}/> {traced} / {ACTIVE.length} active traced</div></div>
    <div className="feature-row">{FEATURES.map(f => <div key={f.id} className="feature-chip"><strong>{f.id}</strong> {f.name}<small>{ACTIVE.filter(r => r.feature === f.id).map(r => r.id).join(', ')}</small></div>)}
      {REMOVED_FEATURES.map(f => <div key={f.id} className="feature-chip removed"><strong>{f.id}</strong> {f.name}<small>Removed in Itr2 · {TRACE.filter(r => r.feature === f.id).map(r => r.id).join(', ')} deleted</small></div>)}</div>
    <div className="panel"><div className="table-wrap"><table className="trace-table"><thead><tr><th>ID</th><th>CHANGE</th><th>TYPE</th><th>FEATURE</th><th>REQUIREMENT (FROM SRS)</th><th>WHERE IN PROTOTYPE</th><th>HOW TO DEMO</th></tr></thead>
      <tbody>{TRACE.map(r => <tr key={r.id} className={r.status === 'deleted' ? 'deleted-row' : ''}><td><span className="req-tag">{r.id}</span></td>
        <td>{r.status ? <span className={`change-tag ${r.status}`}>[{r.status}]</span> : <span className="trace-empty">unchanged</span>}</td>
        <td><Pill>{r.type}</Pill></td><td><strong>{r.feature}</strong><small>{featureName(r.feature)}</small></td>
        <td>{r.label}</td><td>{r.where || <span className="trace-empty">— not in prototype —</span>}</td><td>{r.demo}</td></tr>)}</tbody></table></div></div>
    <div className="report-note"><AlertCircle size={16}/> Badges such as <span className="req-tag">R16</span> appear next to the interface elements that demonstrate each requirement. Use the “Requirement tags” switch to show or hide them, the demo clock in the top bar to switch between working hours and out-of-hours, and “Signed in as” in the sidebar to switch roles.</div>
  </section>;
}
