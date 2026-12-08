// Demo data, domain rules and persistence for the FixMyRoom prototype.
// Everything here is illustrative. Values marked "ASSUMPTION" must match M1/SRS.md.
import { emailFor } from './i18n.js';

export const HOUR = 3600e3;
export const DAY = 24 * HOUR;

export const BUILDINGS = ['Building A', 'Building B', 'Building C'];
export const SHARED_AREAS = ['Shared kitchen – floor 1', 'Shared kitchen – floor 2', 'Laundry room', 'Corridor & stairs', 'Bike storage'];
export const CATEGORIES = ['Plumbing', 'Heating', 'Electrical', 'Appliance', 'Furniture', 'Doors & locks', 'Other'];
export const URGENCIES = ['Urgent', 'Normal', 'Low'];
export const STATUSES = ['submitted', 'scheduled', 'in_progress', 'resolved', 'reopened', 'closed'];
export const DESCRIPTION_MAX = 1000;            // R01
export const REOPEN_DAYS = 7;                   // R11
export const ANONYMISE_MONTHS = 12;             // R12

// ASSUMPTION A2 (SRS §4.3): stated targets, not yet validated with the stakeholder.
// Values are in calendar hours, counted from submission until resolution.
export const RESPONSE_TARGET_HOURS = { Urgent: 24, Normal: 5 * 24, Low: 14 * 24 };

export const USERS = [
  { id: 'u-maya', role: 'resident', name: 'Maya Schmidt', email: 'maya.schmidt@student.example', building: 'Building A', room: 'A-204' },
  { id: 'u-lukas', role: 'resident', name: 'Lukas Weber', email: 'lukas.weber@student.example', building: 'Building B', room: 'B-118' },
  { id: 'u-dariusz', role: 'head', name: 'Dariusz Nowak', title: 'Head caretaker' },
  { id: 'u-anna', role: 'worker', kind: 'Caretaker', name: 'Anna Fischer' },
  { id: 'u-peter', role: 'worker', kind: 'Caretaker', name: 'Peter Müller' },
  { id: 'u-spree', role: 'worker', kind: 'Contractor', name: 'Spree Plumbing GmbH' },
  { id: 'u-hansen', role: 'worker', kind: 'Contractor', name: 'Elektro Hansen' },
  { id: 'u-sabine', role: 'management', name: 'Sabine Kraus', title: 'Head of housing operations' }
];
export const WORKERS = USERS.filter(u => u.role === 'worker');
export const userById = id => USERS.find(u => u.id === id);
export const ROLE_LABEL = { resident: 'Resident', head: 'Head caretaker', worker: 'Caretaker / contractor', management: 'Management' };

export const isOpen = r => r.status !== 'resolved' && r.status !== 'closed';
export const locationText = r => r.locationType === 'room' ? `${r.building} · Room ${r.location}` : `${r.building} · ${r.location}`;

// ---------- status changes, history (R07) and e-mail notifications (R08, R09) ----------

export function applyStatus(req, status, { by, note = '', at = new Date().toISOString(), sentAt = at, lang = 'en' }) {
  const next = { ...req, status, history: [...req.history, { status, at, by, note }] };
  if (status === 'resolved') next.resolvedAt = at;
  if (status === 'closed') next.closedAt = at;
  if (status === 'reopened') { next.resolvedAt = null; next.completionNote = ''; }
  if (!req.anonymised && req.residentEmail) {
    const mail = emailFor(lang, next, status);
    next.emails = [...req.emails, { at: sentAt, changeAt: at, to: req.residentEmail, lang, ...mail }];
  }
  return next;
}

// ---------- scheduled system jobs: auto-close (F4) and anonymisation (R12) ----------
export function addMonths(date, n) { const d = new Date(date); d.setMonth(d.getMonth() + n); return d; }

export function runSystemJobs(requests, langOf, now = new Date()) {
  let closed = 0, anonymised = 0;
  const out = requests.map(r => {
    let x = r;
    if (x.status === 'resolved' && new Date(x.resolvedAt).getTime() + REOPEN_DAYS * DAY < now.getTime()) {
      const at = new Date(new Date(x.resolvedAt).getTime() + REOPEN_DAYS * DAY).toISOString();
      x = applyStatus(x, 'closed', { by: 'System', note: `Closed automatically – not reopened within ${REOPEN_DAYS} days.`, at, lang: langOf(x.residentId) });
      closed++;
    }
    if (x.status === 'closed' && !x.anonymised && addMonths(x.closedAt, ANONYMISE_MONTHS) < now) {
      const residentName = x.residentName;
      x = { ...x, anonymised: true, anonymisedAt: now.toISOString(), residentName: 'Anonymised resident', residentEmail: null,
        history: x.history.map(event => event.by === residentName ? { ...event, by: 'Resident' } : event),
        emails: x.emails.map(e => ({ ...e, to: '[anonymised]', body: '[removed – contained personal data]' })) };
      anonymised++;
    }
    return x;
  });
  return { requests: out, closed, anonymised };
}

// ---------- seed requests (relative to "now" so the demo always works) ----------
function mk(id, o, events, now) {
  let r = { id, residentId: o.residentId, residentName: o.residentName, residentEmail: o.residentEmail, building: o.building,
    locationType: o.locationType, location: o.location, category: o.category, description: o.description,
    urgency: o.urgency || null, assignee: o.assignee || null, scheduled: o.scheduled || '', status: 'submitted',
    createdAt: new Date(now - events[0][1]).toISOString(), resolvedAt: null, closedAt: null, completionNote: o.completionNote || '',
    history: [], emails: [], anonymised: false };
  for (const [status, ago, by, note] of events) r = applyStatus(r, status, { by, note, at: new Date(now - ago).toISOString(), lang: o.lang || 'en' });
  return r;
}

export function seedRequests(now = Date.now()) {
  const maya = { residentId: 'u-maya', residentName: 'Maya Schmidt', residentEmail: 'maya.schmidt@student.example', building: 'Building A' };
  const day = n => new Date(now + n * DAY).toISOString().slice(0, 10);
  return [
    mk('FMR-1001', { ...maya, locationType: 'room', location: 'A-204', category: 'Plumbing', description: 'Water is dripping from the pipe under the bathroom sink and the floor is wet.', urgency: 'Urgent', assignee: 'u-anna', scheduled: day(0) },
      [['submitted', 26 * HOUR, 'Maya Schmidt'], ['scheduled', 24 * HOUR, 'Dariusz Nowak'], ['in_progress', 2 * HOUR, 'Anna Fischer']], now),
    mk('FMR-1002', { residentId: 'u-lukas', residentName: 'Lukas Weber', residentEmail: 'lukas.weber@student.example', building: 'Building B', locationType: 'room', location: 'B-118', category: 'Heating', description: 'Der Heizkörper im Zimmer bleibt kalt, auch wenn das Thermostat auf 5 steht.', lang: 'de' },
      [['submitted', 3 * HOUR, 'Lukas Weber']], now),
    mk('FMR-1003', { residentId: 'r-sara', residentName: 'Sara Klein', residentEmail: 'sara.klein@student.example', building: 'Building A', locationType: 'shared', location: 'Laundry room', category: 'Appliance', description: 'Washing machine no. 2 does not start – display shows error E21.', urgency: 'Normal', assignee: 'u-hansen', scheduled: day(1) },
      [['submitted', 30 * HOUR, 'Sara Klein'], ['scheduled', 20 * HOUR, 'Dariusz Nowak']], now),
    mk('FMR-1004', { ...maya, locationType: 'shared', location: 'Shared kitchen – floor 2', category: 'Electrical', description: 'The ceiling light above the stove flickers constantly.', urgency: 'Low', assignee: 'u-peter', scheduled: day(-3), completionNote: 'Replaced the starter and the fluorescent tube.' },
      [['submitted', 6 * DAY, 'Maya Schmidt'], ['scheduled', 5 * DAY, 'Dariusz Nowak'], ['in_progress', 3 * DAY, 'Peter Müller'], ['resolved', 2 * DAY, 'Peter Müller', 'Replaced the starter and the fluorescent tube.']], now),
    mk('FMR-1005', { ...maya, locationType: 'room', location: 'A-204', category: 'Furniture', description: 'One wardrobe door hinge is loose; the door does not close.', urgency: 'Low', assignee: 'u-anna', scheduled: day(-12), completionNote: 'Hinge screws replaced and door aligned.' },
      [['submitted', 14 * DAY, 'Maya Schmidt'], ['scheduled', 13 * DAY, 'Dariusz Nowak'], ['resolved', 9 * DAY, 'Anna Fischer', 'Hinge screws replaced and door aligned.']], now),
    mk('FMR-1006', { residentId: 'r-nina', residentName: 'Nina Braun', residentEmail: 'nina.braun@student.example', building: 'Building B', locationType: 'room', location: 'B-206', category: 'Plumbing', description: 'Shower drain is blocked; water stands in the shower tray.', urgency: 'Normal' },
      [['submitted', 2 * DAY, 'Nina Braun']], now),
    mk('FMR-0870', { residentId: 'r-jonas', residentName: 'Jonas Wolf', residentEmail: 'jonas.wolf@student.example', building: 'Building C', locationType: 'room', location: 'C-312', category: 'Doors & locks', description: 'Room door lock is stiff and the key is hard to turn.', urgency: 'Normal', assignee: 'u-peter', scheduled: '', completionNote: 'Lock cylinder lubricated.' },
      [['submitted', 400 * DAY, 'Jonas Wolf'], ['scheduled', 399 * DAY, 'Dariusz Nowak'], ['resolved', 397 * DAY, 'Peter Müller', 'Lock cylinder lubricated.'], ['closed', 395 * DAY, 'Jonas Wolf', 'Confirmed fixed by resident.']], now)
  ];
}

// ---------- 12 months of historical request data for management reports (R13–R15) ----------
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const FIRST = ['Lena', 'Omar', 'Mei', 'Tobias', 'Aisha', 'Jan', 'Sofia', 'Kwame', 'Elif', 'Paul'];
const LAST = ['Becker', 'Hassan', 'Chen', 'Richter', 'Okafor', 'Novak', 'Rossi', 'Mensah', 'Yilmaz', 'Lang'];

export function historicalRequests(perMonth = 45, seed = 2026, now = Date.now()) {
  const rand = rng(seed), out = [];
  const start = addMonths(new Date(now), -12).getTime();
  const total = perMonth * 12;
  for (let i = 0; i < total; i++) {
    const urgency = URGENCIES[rand() < 0.2 ? 0 : rand() < 0.65 ? 1 : 2];
    const created = start + rand() * (now - start - 2 * DAY);
    const hours = RESPONSE_TARGET_HOURS[urgency] * (0.15 + rand() * 1.4);   // ~70% within target
    const resolved = created + hours * HOUR;
    if (resolved > now) continue;
    out.push({ id: `H-${i}`, urgency, building: BUILDINGS[Math.floor(rand() * 3)], category: CATEGORIES[Math.floor(rand() * CATEGORIES.length)],
      createdAt: new Date(created).toISOString(), resolvedAt: new Date(resolved).toISOString(),
      // personal data exists in the source records – the report must NOT include it (R15)
      residentName: `${FIRST[Math.floor(rand() * 10)]} ${LAST[Math.floor(rand() * 10)]}`, residentEmail: 'resident@student.example', location: `X-${100 + Math.floor(rand() * 300)}` });
  }
  return out;
}

// ---------- monthly management report (R13), built from aggregates only (R15) ----------
export const monthKey = d => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}`; };
export function lastMonths(n = 12, now = new Date()) { return Array.from({ length: n }, (_, i) => monthKey(addMonths(new Date(now.getFullYear(), now.getMonth(), 1), -i))); }

export function buildMonthlyReport(records, month) {
  const inMonth = records.filter(r => r.resolvedAt && monthKey(r.resolvedAt) === month && r.urgency);
  const rows = URGENCIES.map(u => {
    const list = inMonth.filter(r => r.urgency === u);
    const within = list.filter(r => (new Date(r.resolvedAt) - new Date(r.createdAt)) <= RESPONSE_TARGET_HOURS[u] * HOUR).length;
    return { urgency: u, targetHours: RESPONSE_TARGET_HOURS[u], resolved: list.length, within, percent: list.length ? Math.round(within / list.length * 1000) / 10 : null };
  });
  const byBuilding = BUILDINGS.map(b => ({ building: b, resolved: inMonth.filter(r => r.building === b).length }));
  return { month, rows, byBuilding, totalResolved: inMonth.length };   // no names, contact details or room numbers
}

export function reportToCsv(rep) {
  const lines = ['Month,Urgency,Target (hours),Resolved,Within target,% within target'];
  rep.rows.forEach(r => lines.push([rep.month, r.urgency, r.targetHours, r.resolved, r.within, r.percent ?? ''].join(',')));
  lines.push('', 'Month,Building,Resolved');
  rep.byBuilding.forEach(b => lines.push([rep.month, b.building, b.resolved].join(',')));
  return lines.join('\n');
}

// ---------- persistence ----------
const KEY = 'fixmyroom-v2';
export function loadState() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && Array.isArray(s.requests)) return s; } catch {}
  return { requests: seedRequests(), nextId: 1007, langs: { 'u-maya': 'en', 'u-lukas': 'de' }, outbox: [] };
}
export function saveState(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} }
export function resetState() { try { localStorage.removeItem(KEY); } catch {} }
