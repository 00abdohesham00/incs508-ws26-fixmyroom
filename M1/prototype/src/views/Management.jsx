import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, Download, FlaskConical, Play, ShieldCheck, Timer } from 'lucide-react';
import { RESPONSE_TARGET_HOURS, buildMonthlyReport, historicalRequests, lastMonths, reportToCsv } from '../data.js';
import { fmt, fmtDate } from '../i18n.js';
import { UrgencyPill } from '../ui.jsx';
import ReqTag from '../ReqTag.jsx';

const monthName = m => new Date(`${m}-01T12:00:00`).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
const hoursText = h => h % 24 === 0 ? `${h / 24} day${h === 24 ? '' : 's'}` : `${h} h`;

export function Reports({ requests, onRetention }) {
  const months = useMemo(() => lastMonths(12), []);
  const history = useMemo(() => historicalRequests(), []);
  // source records: 12 months of history + live prototype requests (both contain personal data)
  const records = useMemo(() => [...history, ...requests.filter(r => r.resolvedAt)], [history, requests]);
  const [month, setMonth] = useState(months[1]);
  const [result, setResult] = useState(null);
  const [stress, setStress] = useState(null);

  function generate(m = month) {
    const t0 = performance.now();
    const report = buildMonthlyReport(records, m);
    setResult({ report, ms: performance.now() - t0, records: records.length, at: new Date().toISOString() });
  }
  useEffect(() => { generate(month); }, [month, records]);

  function stressTest() {
    const big = historicalRequests(1000, 7);            // 12 months × 1,000 requests
    const t0 = performance.now();
    months.forEach(m => buildMonthlyReport(big, m));    // every month of the 12-month window
    setStress({ count: big.length, ms: performance.now() - t0 });
  }
  function exportCsv() {
    const blob = new Blob([reportToCsv(result.report)], { type: 'text/csv' });
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `fixmyroom-report-${result.report.month}.csv` });
    a.click(); URL.revokeObjectURL(a.href);
  }
  const rep = result?.report;
  const anonymised = requests.filter(r => r.anonymised);

  return <section>
    <div className="page-heading"><div><div className="eyebrow">MANAGEMENT</div><h1>Monthly report <ReqTag ids={['R13']}/></h1><p>Share of requests resolved within the response-time target, per urgency level.</p></div>
      <div className="heading-actions"><select value={month} onChange={e => setMonth(e.target.value)}>{months.map(m => <option key={m} value={m}>{monthName(m)}</option>)}</select>
        <button className="primary-btn" onClick={() => generate()}><Play size={15}/> Generate report</button></div></div>

    {rep && <>
      <div className="perf-strip"><Timer size={16}/> Generated in <strong>{result.ms.toFixed(1)} ms</strong> from {result.records.toLocaleString()} request records covering 12 months (limit 10 s) <ReqTag ids={['R14']}/>
        <button className="text-btn" onClick={stressTest}><FlaskConical size={14}/> Stress test: 12 months × 1,000 requests</button>
        {stress && <span className="stress-result">{stress.count.toLocaleString()} requests, all 12 monthly reports in <strong>{stress.ms.toFixed(1)} ms</strong> – {stress.ms < 10000 ? 'within' : 'over'} the 10 s limit</span>}</div>

      <div className="report-grid">
        <div className="panel"><div className="panel-head"><div><h3>{monthName(rep.month)} – resolved within target</h3><p>{rep.totalResolved} requests resolved this month</p></div><ReqTag ids={['R13', 'R15']}/></div>
          <div className="table-wrap"><table><thead><tr><th>URGENCY</th><th>TARGET (A2)</th><th>RESOLVED</th><th>WITHIN TARGET</th><th>% WITHIN TARGET</th></tr></thead>
            <tbody>{rep.rows.map(r => <tr key={r.urgency}><td><UrgencyPill urgency={r.urgency}/></td><td>{hoursText(r.targetHours)}</td><td>{r.resolved}</td><td>{r.within}</td>
              <td>{r.percent === null ? '—' : <div className="pct-cell"><div className="bar-track"><i className={r.urgency.toLowerCase()} style={{ width: `${r.percent}%` }}/></div><strong>{r.percent}%</strong></div>}</td></tr>)}</tbody></table></div>
          <div className="report-note"><AlertCircle size={16}/> Targets are placeholders for assumption A2 in the SRS ({Object.entries(RESPONSE_TARGET_HOURS).map(([u, h]) => `${u} ${hoursText(h)}`).join(', ')}). Change them in src/data.js to match A2.</div>
        </div>
        <div className="panel"><div className="panel-head"><div><h3>By building</h3><p>Resolved requests in {monthName(rep.month)}</p></div><ReqTag ids={['R15']}/></div>
          <div className="status-summary">{rep.byBuilding.map(b => <div key={b.building}><span className="status-dot"/><span>{b.building}</span><strong>{b.resolved}</strong></div>)}</div>
          <div className="privacy-note"><ShieldCheck size={16}/><div><strong>No personal data in reports</strong><p>Reports contain only urgency, building and counts. Resident names, contact details and room numbers are left out, also in the CSV export.</p></div></div>
          <button className="secondary-btn full" onClick={exportCsv}><Download size={15}/> Export CSV</button>
        </div>
      </div>
    </>}

    <div className="panel retention"><div className="panel-head"><div><h3>Data retention <ReqTag ids={['R12']}/></h3><p>Resident name and contact details are anonymised 12 months after a request is closed. The check runs automatically when the app loads and every minute.</p></div>
      <button className="secondary-btn" onClick={onRetention}><Play size={14}/> Run retention job now</button></div>
      <div className="table-wrap"><table><thead><tr><th>REQUEST</th><th>CLOSED</th><th>ANONYMISED</th><th>RESIDENT</th><th>E-MAIL</th></tr></thead>
        <tbody>{anonymised.length ? anonymised.map(r => <tr key={r.id}><td>{r.id}<small>{r.category}</small></td><td>{fmtDate('en', r.closedAt)}</td><td>{fmt('en', r.anonymisedAt)}</td><td>{r.residentName}</td><td>{r.residentEmail ?? '— removed —'}</td></tr>)
          : <tr><td colSpan="5" className="empty-state">No requests older than 12 months after closure.</td></tr>}</tbody></table></div>
    </div>
  </section>;
}
