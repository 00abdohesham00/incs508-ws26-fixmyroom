// F6 – Handle out-of-hours emergencies (R16–R20): working hours, on-call rota, alerts and escalation.
// Values marked "PROTOTYPE ASSUMPTION" are not stated in M2/SRS.md and are only used to make the demo work.

export const MINUTE = 60e3;

// PROTOTYPE ASSUMPTION: caretakers' scheduled working hours are Monday–Friday, 07:00–16:00.
export const WORK_DAYS = [1, 2, 3, 4, 5];
export const WORK_START = 7;
export const WORK_END = 16;
export const WORK_HOURS_TEXT = 'Mon–Fri 07:00–16:00';

export const NOTIFY_LIMIT_MIN = 5;          // R18: notify the on-call caretaker within 5 minutes
export const ESCALATE_AFTER_MIN = 30;       // R19: pass on to the head caretaker after 30 minutes without acknowledgement
// PROTOTYPE ASSUMPTION: expected response time shown to the resident (R20).
export const EXPECTED_RESPONSE_MIN = 60;

const pad = n => String(n).padStart(2, '0');
export const dateKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

// R16 – is this moment outside the caretakers' scheduled working hours?
export function isOutOfHours(date) {
  const d = new Date(date), h = d.getHours() + d.getMinutes() / 60;
  return !WORK_DAYS.includes(d.getDay()) || h < WORK_START || h >= WORK_END;
}

// The on-call shift a moment belongs to: weekend days are one shift each; a weekday night runs
// from 16:00 until 07:00 the next morning and is keyed by the evening's date.
export function shiftKey(date) {
  const d = new Date(date);
  if (WORK_DAYS.includes(d.getDay()) && d.getHours() < WORK_START) d.setDate(d.getDate() - 1);
  return dateKey(d);
}
export function shiftLabel(key) {
  const d = new Date(`${key}T12:00:00`);
  const day = d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
  return WORK_DAYS.includes(d.getDay()) ? `${day} · night 16:00–07:00` : `${day} · weekend day`;
}
export function upcomingShifts(n = 7, from = new Date()) {
  const start = new Date(`${shiftKey(from)}T12:00:00`);
  return Array.from({ length: n }, (_, i) => { const d = new Date(start); d.setDate(d.getDate() + i); return dateKey(d); });
}
export function seedOncall(caretakerIds, from = new Date()) {
  return Object.fromEntries(upcomingShifts(14, from).map((k, i) => [k, caretakerIds[i % caretakerIds.length]]));
}

// Demo clock, so the out-of-hours behaviour can be shown at any real time of day.
export const CLOCKS = {
  real: 'Real time',
  work: 'Weekday 10:30 (working hours)',
  night: 'Tonight 22:30 (out of hours)',
  weekend: 'Saturday 14:00 (out of hours)'
};
export function demoNow(mode, real = new Date()) {
  const d = new Date(real);
  if (mode === 'work') { while (!WORK_DAYS.includes(d.getDay())) d.setDate(d.getDate() - 1); d.setHours(10, 30, 0, 0); }
  else if (mode === 'night') d.setHours(22, 30, 0, 0);
  else if (mode === 'weekend') { while (d.getDay() !== 6) d.setDate(d.getDate() + 1); d.setHours(14, 0, 0, 0); }
  return d;
}

// R18 – alert sent to the on-call caretaker when an out-of-hours Urgent request is submitted
export function createAlert(requestId, oncallId, now = new Date()) {
  const at = now.toISOString();
  return { id: `AL-${requestId}`, requestId, to: oncallId || null, submittedAt: at, notifiedAt: oncallId ? at : null, ackAt: null, escalatedAt: oncallId ? null : at,
    escalateReason: oncallId ? '' : 'No on-call caretaker set for this shift' };
}

// R19 – pass on to the head caretaker if not acknowledged within 30 minutes
export function runEscalation(alerts, now = new Date()) {
  let escalated = 0;
  const out = alerts.map(a => {
    if (a.ackAt || a.escalatedAt || !a.notifiedAt) return a;
    const due = new Date(a.notifiedAt).getTime() + ESCALATE_AFTER_MIN * MINUTE;
    if (due > now.getTime()) return a;
    escalated++;
    return { ...a, escalatedAt: new Date(due).toISOString(), escalateReason: `Not acknowledged within ${ESCALATE_AFTER_MIN} minutes` };
  });
  return { alerts: out, escalated };
}

// Demo helper: move open alerts 31 minutes into the past so the 30-minute rule can be shown live.
export function fastForward(alerts, minutes = ESCALATE_AFTER_MIN + 1) {
  const shift = iso => iso && new Date(new Date(iso).getTime() - minutes * MINUTE).toISOString();
  return alerts.map(a => a.ackAt || a.escalatedAt ? a : { ...a, submittedAt: shift(a.submittedAt), notifiedAt: shift(a.notifiedAt) });
}

export const minutesBetween = (a, b) => (new Date(b) - new Date(a)) / MINUTE;
