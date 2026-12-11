import { useState } from 'react';
import { AlertCircle, CheckCircle2, ChevronRight, FilePlus2, Info, RotateCcw } from 'lucide-react';
import { CATEGORIES, DAY, DESCRIPTION_MAX, REOPEN_DAYS, SHARED_AREAS, isOpen } from '../data.js';
import { isOutOfHours } from '../emergency.js';
import { t, categoryLabel, fmt, fmtDate } from '../i18n.js';
import { Field, Modal, StatusPill, Timeline, EmailList } from '../ui.jsx';
import ReqTag from '../ReqTag.jsx';

const whereText = (lang, r) => r.locationType === 'room' ? `${r.building} · ${lang === 'de' ? 'Zimmer' : 'Room'} ${r.location}` : `${r.building} · ${r.location}`;

export function MyRequests({ requests, lang, onOpen, onNew }) {
  return <section>
    <div className="page-heading"><div><div className="eyebrow">FIXMYROOM</div><h1>{t(lang, 'myRequests')}</h1><p>{t(lang, 'myRequestsSub')}</p></div>
      <button className="primary-btn" onClick={onNew}><FilePlus2 size={16}/> {t(lang, 'newRequest')}</button></div>
    {requests.length === 0 ? <div className="panel empty-state">{t(lang, 'noRequests')}</div> :
      <div className="card-list">{requests.map(r => {
        const last = r.history[r.history.length - 1];
        return <button key={r.id} className="request-card" onClick={() => onOpen(r.id)}>
          <div className="rc-main"><div className="rc-top"><strong>{r.id}</strong><StatusPill status={r.status} lang={lang}/><ReqTag ids={['R07', 'R09']}/>{r.status === 'resolved' && <span className="pill attention">{t(lang, 'awaitingYou')}</span>}</div>
            <div className="rc-title">{categoryLabel(lang, r.category)} · {whereText(lang, r)}</div>
            <small>{t(lang, 'lastUpdate')}: {fmt(lang, last.at)}</small></div>
          <ChevronRight size={18}/></button>;
      })}</div>}
  </section>;
}

export function ReportForm({ user, lang, requests, onSubmit, onDone, onOpen }) {
  const empty = { locationType: 'room', area: SHARED_AREAS[0], category: '', description: '' };
  const [form, setForm] = useState(empty);
  const [created, setCreated] = useState(null);
  const set = patch => setForm(f => ({ ...f, ...patch }));

  // R03 – open requests for the same shared area + category, shown before submitting
  const duplicates = form.locationType === 'shared' && form.category
    ? requests.filter(r => isOpen(r) && r.locationType === 'shared' && r.building === user.building && r.location === form.area && r.category === form.category) : [];

  function submit(e) {
    e.preventDefault();
    const id = onSubmit({ locationType: form.locationType, location: form.locationType === 'room' ? user.room : form.area, category: form.category, description: form.description.trim() });
    setCreated(id); setForm(empty);
  }

  if (created) return <section className="narrow">
    <div className="panel confirm-panel"><CheckCircle2 size={40}/><h1>{t(lang, 'confirmTitle')} <ReqTag ids={['R02']}/></h1>
      <p>{t(lang, 'confirmText')}</p><div className="ref-number">{created}</div><p className="muted">{t(lang, 'confirmHint')}</p>
      {isOutOfHours() && <div className="emergency-guidance"><strong>Out-of-hours guidance <ReqTag ids={['R20']}/></strong><p>Urgent requests have a 24-hour response target (A2). The head caretaker confirms the urgency. For fire, gas, or flooding, call emergency services now.</p></div>}
      <div className="modal-actions center"><button className="secondary-btn" onClick={onDone}>{t(lang, 'backToList')}</button><button className="primary-btn" onClick={() => { onOpen(created); }}>{t(lang, 'viewRequest')}</button></div></div>
  </section>;

  return <section className="narrow">
    <div className="page-heading"><div><div className="eyebrow">FIXMYROOM</div><h1>{t(lang, 'report')} <ReqTag ids={['R01']}/></h1><p>{t(lang, 'reportSub')}</p></div></div>
    <form className="panel form-panel" onSubmit={submit}>
      <Field label={t(lang, 'where')}>
        <div className="segmented">
          <button type="button" className={form.locationType === 'room' ? 'on' : ''} onClick={() => set({ locationType: 'room' })}>{t(lang, 'myRoom')} ({user.room})</button>
          <button type="button" className={form.locationType === 'shared' ? 'on' : ''} onClick={() => set({ locationType: 'shared' })}>{t(lang, 'sharedArea')}</button>
        </div>
      </Field>
      <div className="form-grid">
        {form.locationType === 'shared'
          ? <Field label={`${t(lang, 'area')} – ${user.building}`}><select value={form.area} onChange={e => set({ area: e.target.value })}>{SHARED_AREAS.map(a => <option key={a}>{a}</option>)}</select></Field>
          : <Field label={t(lang, 'location')}><input value={`${user.building} · ${user.room}`} disabled/></Field>}
        <Field label={t(lang, 'category')}><select required value={form.category} onChange={e => set({ category: e.target.value })}>
          <option value="" disabled>—</option>{CATEGORIES.map(c => <option key={c} value={c}>{categoryLabel(lang, c)}</option>)}</select></Field>
      </div>

      {form.locationType === 'shared' && form.category && <div className={`dup-panel ${duplicates.length ? 'found' : ''}`}>
        <div className="dup-head"><Info size={16}/><strong>{duplicates.length ? t(lang, 'dupTitle') : t(lang, 'dupNone')}</strong><ReqTag ids={['R03']}/></div>
        {duplicates.length > 0 && <><p>{t(lang, 'dupText')}</p><ul>{duplicates.map(d => <li key={d.id}><strong>{d.id}</strong> · <StatusPill status={d.status} lang={lang}/> · {d.description} <small>({t(lang, 'reported')} {fmtDate(lang, d.createdAt)})</small></li>)}</ul></>}
      </div>}

      <Field label={t(lang, 'description')} hint={`${form.description.length} / ${DESCRIPTION_MAX} ${t(lang, 'chars')}`}>
        <textarea required rows="5" maxLength={DESCRIPTION_MAX} placeholder={t(lang, 'descPh')} value={form.description} onChange={e => set({ description: e.target.value })}/>
      </Field>
      <div className="modal-actions"><button type="button" className="secondary-btn" onClick={onDone}>{t(lang, 'cancel')}</button><button className="primary-btn" type="submit"><FilePlus2 size={16}/> {t(lang, 'submit')}</button></div>
    </form>
  </section>;
}

export function ResidentDetail({ req, lang, onClose, onReopen, onConfirm }) {
  const [reason, setReason] = useState('');
  const deadline = req.resolvedAt ? new Date(new Date(req.resolvedAt).getTime() + REOPEN_DAYS * DAY) : null;
  const canReopen = req.status === 'resolved' && deadline > new Date();
  const autoClosed = req.status === 'closed' && req.history[req.history.length - 1]?.by === 'System';
  return <Modal onClose={onClose} wide eyebrow={`${req.id} · ${t(lang, 'reported').toUpperCase()} ${fmtDate(lang, req.createdAt)}`} title={categoryLabel(lang, req.category)} subtitle={whereText(lang, req)}>
    <div className="detail-tags"><StatusPill status={req.status} lang={lang}/><ReqTag ids={['R07', 'R09']}/><span className="pill unset">{t(lang, 'urgency')}: {req.urgency || t(lang, 'notSet')}</span></div>
    <div className="detail-description"><strong>{t(lang, 'description')}</strong><p>{req.description}</p></div>
    {req.completionNote && req.status !== 'reopened' && <div className="detail-description"><strong>{t(lang, 'completion')}</strong><p>{req.completionNote}</p></div>}

    {req.outOfHours && <div className="emergency-guidance"><strong>Out-of-hours urgent request <ReqTag ids={['R20']}/></strong><p>Expected response within 24 hours of submission (A2). For fire, gas, or flooding, call emergency services now.</p></div>}
    {req.status === 'resolved' && <div className="reopen-box"><div className="dup-head"><RotateCcw size={16}/><strong>{t(lang, 'reopenUntil')} {fmt(lang, deadline.toISOString())}</strong><ReqTag ids={['R11']}/></div>
      {canReopen && <><Field label={t(lang, 'reopenReason')}><textarea rows="2" value={reason} placeholder={t(lang, 'reopenPh')} onChange={e => setReason(e.target.value)}/></Field>
        <div className="modal-actions"><button className="secondary-btn" onClick={() => onConfirm(req.id)}><CheckCircle2 size={15}/> {t(lang, 'confirmFixed')}</button>
          <button className="primary-btn danger" onClick={() => onReopen(req.id, reason.trim())}><RotateCcw size={15}/> {t(lang, 'reopen')}</button></div></>}
    </div>}
    {autoClosed && <div className="assumption-note"><AlertCircle size={16}/> {t(lang, 'reopenClosed')} <ReqTag ids={['R11']}/></div>}

    <Timeline history={req.history} lang={lang} title={t(lang, 'history')}/>
    <EmailList emails={req.emails} lang={lang} title={t(lang, 'emails')}/>
  </Modal>;
}
