import { X } from 'lucide-react';
import { statusLabel, fmt } from './i18n.js';
import ReqTag from './ReqTag.jsx';

const STATUS_CLASS = { submitted: 'open', scheduled: 'scheduled', in_progress: 'in-progress', resolved: 'resolved', reopened: 'reopened', closed: 'closed' };

export function Pill({ children, kind = '' }) { return <span className={`pill ${kind.toLowerCase().replaceAll(' ', '-')}`}>{children}</span>; }
export function StatusPill({ status, lang = 'en' }) { return <span className={`pill ${STATUS_CLASS[status]}`}>{statusLabel(lang, status)}</span>; }
export function UrgencyPill({ urgency, empty = 'Not set' }) { return urgency ? <Pill kind={urgency}>{urgency}</Pill> : <span className="pill unset">{empty}</span>; }
export function Field({ label, children, hint }) { return <label className="field"><span>{label}</span>{children}{hint && <small className="field-hint">{hint}</small>}</label>; }

export function Stat({ icon: Icon, label, value, note, tone }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={19}/></div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-note">{note}</div></div>;
}

export function Modal({ onClose, eyebrow, title, subtitle, children, wide }) {
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <div className={`modal ${wide ? 'detail-modal' : ''}`}>
      <div className="modal-head"><div>{eyebrow && <div className="eyebrow">{eyebrow}</div>}<h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div><button type="button" className="icon-btn" onClick={onClose} aria-label="Close"><X/></button></div>
      {children}
    </div>
  </div>;
}

// R07 – every status change with date and time
export function Timeline({ history, lang = 'en', title = 'Status history' }) {
  return <div className="section-block"><h4>{title} <ReqTag ids={['R07']}/></h4>
    <ol className="timeline">{[...history].reverse().map((h, i) => <li key={i} className={i === 0 ? 'current' : ''}>
      <div className="tl-dot"/><div><div className="tl-head"><StatusPill status={h.status} lang={lang}/><time>{fmt(lang, h.at)}</time></div>
        <small>{h.by}{h.note ? ` – ${h.note}` : ''}</small></div></li>)}</ol>
  </div>;
}

// R08 / R09 – simulated e-mail notifications
export function EmailList({ emails, lang = 'en', title = 'E-mails sent to resident' }) {
  return <div className="section-block"><h4>{title} <ReqTag ids={['R08', 'R09']}/></h4>
    {emails.length === 0 ? <p className="muted">None.</p> : <ul className="email-list">{[...emails].reverse().map((e, i) => {
      const delay = Math.max(0, Math.round((new Date(e.at) - new Date(e.changeAt)) / 1000));
      return <li key={i}><div className="email-meta"><strong>{e.subject}</strong><span className="lang-chip">{e.lang.toUpperCase()}</span></div>
        <small>To {e.to} · sent {fmt(lang, e.at)} · {delay} s after the status change (limit 5 min)</small>
        <pre>{e.body}</pre></li>;
    })}</ul>}
    <p className="muted small">Simulation: e-mails are recorded here instead of being delivered.</p>
  </div>;
}
