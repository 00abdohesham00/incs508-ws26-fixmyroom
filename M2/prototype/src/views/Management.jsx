import { Info, Play } from 'lucide-react';
import { fmt, fmtDate } from '../i18n.js';
import ReqTag from '../ReqTag.jsx';

// F5 (Management reports, R13–R15) was removed in Itr2. Management keeps only the R12 data-retention view.
export function DataRetention({ requests, onRetention }) {
  const anonymised = requests.filter(r => r.anonymised);
  return <section>
    <div className="page-heading"><div><div className="eyebrow">MANAGEMENT</div><h1>Data retention <ReqTag ids={['R12']}/></h1><p>Resident name and contact details are anonymised 12 months after a request is closed.</p></div></div>
    <div className="panel retention"><div className="panel-head"><div><h3>Anonymised requests</h3><p>The check runs automatically when the app loads and every minute.</p></div>
      <button className="secondary-btn" onClick={onRetention}><Play size={14}/> Run retention job now</button></div>
      <div className="table-wrap"><table><thead><tr><th>REQUEST</th><th>CLOSED</th><th>ANONYMISED</th><th>RESIDENT</th><th>E-MAIL</th></tr></thead>
        <tbody>{anonymised.length ? anonymised.map(r => <tr key={r.id}><td>{r.id}<small>{r.category}</small></td><td>{fmtDate('en', r.closedAt)}</td><td>{fmt('en', r.anonymisedAt)}</td><td>{r.residentName}</td><td>{r.residentEmail ?? '— removed —'}</td></tr>)
          : <tr><td colSpan="5" className="empty-state">No requests older than 12 months after closure.</td></tr>}</tbody></table></div>
    </div>
    <div className="report-note"><Info size={16}/> Monthly management reports (former feature F5, R13–R15) were removed from the system in Itr2.</div>
  </section>;
}
