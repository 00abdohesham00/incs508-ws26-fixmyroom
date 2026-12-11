// Resident-facing language support (R09): English and German, including the F6 out-of-hours messages (R20).

export const LANGS = { en: 'English', de: 'Deutsch' };

const STATUS = {
  en: { submitted: 'Submitted', scheduled: 'Scheduled', in_progress: 'In progress', resolved: 'Resolved', reopened: 'Reopened', closed: 'Closed' },
  de: { submitted: 'Eingereicht', scheduled: 'Geplant', in_progress: 'In Bearbeitung', resolved: 'Erledigt', reopened: 'Wieder geöffnet', closed: 'Abgeschlossen' }
};
const CATEGORY = {
  en: {},
  de: { Plumbing: 'Sanitär', Heating: 'Heizung', Electrical: 'Elektrik', Appliance: 'Gerät', Furniture: 'Möbel', 'Doors & locks': 'Türen & Schlösser', Other: 'Sonstiges' }
};

const UI = {
  en: {
    myRequests: 'My requests', report: 'Report a problem', myRequestsSub: 'Every request you reported, with its current status and full history.',
    reportSub: 'Tell the housing team what is wrong. You will get a reference number and e-mail updates.',
    newRequest: 'Report a problem', noRequests: 'You have not reported any problems yet.',
    where: 'Where is the problem?', myRoom: 'My room', sharedArea: 'Shared area', area: 'Shared area', category: 'Category',
    description: 'Description', descPh: 'Describe what is wrong and exactly where…', submit: 'Submit request', cancel: 'Cancel',
    dupTitle: 'Already reported for this area', dupText: 'These open requests exist for the same area and category. If it is the same problem you do not need to report it again.',
    dupNone: 'No open requests for this area and category.',
    confirmTitle: 'Request submitted', confirmText: 'Your reference number is', confirmHint: 'Keep this number. You will receive an e-mail every time the status changes.',
    viewRequest: 'View request', backToList: 'Back to my requests',
    status: 'Status', history: 'Status history', emails: 'E-mails sent to you', urgency: 'Urgency', notSet: 'Not set yet',
    reopen: 'Not fixed – reopen', confirmFixed: 'Yes, it is fixed', reopenUntil: 'You can reopen this request until',
    reopenClosed: 'The 7-day reopen period has ended.', reopenReason: 'What is still wrong?', reopenPh: 'Describe what is still not working…',
    completion: 'Completion note', reported: 'Reported', language: 'Language', by: 'by', chars: 'characters',
    awaitingYou: 'Please check the repair', location: 'Location', lastUpdate: 'Last update',
    oohTitle: 'Outside working hours', oohText: 'Caretakers work {hours}. Outside these hours only emergencies are handled, by the on-call caretaker.',
    emergency: 'This is an emergency', emergencyHint: 'A safety risk, or no water, heating, electricity or working door lock.',
    oohPill: 'Out of hours', expectedTitle: 'Expected response time', expectedText: 'The on-call caretaker has been notified. Expect a response within about {min} minutes.',
    call112: 'For fire, gas or flooding, call the emergency services on 112 immediately. Do not wait for FixMyRoom.'
  },
  de: {
    myRequests: 'Meine Anfragen', report: 'Problem melden', myRequestsSub: 'Alle Ihre gemeldeten Anfragen mit aktuellem Status und vollständigem Verlauf.',
    reportSub: 'Teilen Sie dem Hausteam mit, was kaputt ist. Sie erhalten eine Referenznummer und E-Mail-Updates.',
    newRequest: 'Problem melden', noRequests: 'Sie haben noch keine Probleme gemeldet.',
    where: 'Wo ist das Problem?', myRoom: 'Mein Zimmer', sharedArea: 'Gemeinschaftsbereich', area: 'Gemeinschaftsbereich', category: 'Kategorie',
    description: 'Beschreibung', descPh: 'Beschreiben Sie, was kaputt ist und wo genau…', submit: 'Anfrage absenden', cancel: 'Abbrechen',
    dupTitle: 'Für diesen Bereich bereits gemeldet', dupText: 'Für denselben Bereich und dieselbe Kategorie gibt es diese offenen Anfragen. Wenn es dasselbe Problem ist, müssen Sie es nicht erneut melden.',
    dupNone: 'Keine offenen Anfragen für diesen Bereich und diese Kategorie.',
    confirmTitle: 'Anfrage abgeschickt', confirmText: 'Ihre Referenznummer lautet', confirmHint: 'Bewahren Sie diese Nummer auf. Sie erhalten bei jeder Statusänderung eine E-Mail.',
    viewRequest: 'Anfrage ansehen', backToList: 'Zurück zu meinen Anfragen',
    status: 'Status', history: 'Statusverlauf', emails: 'An Sie gesendete E-Mails', urgency: 'Dringlichkeit', notSet: 'Noch nicht festgelegt',
    reopen: 'Nicht behoben – wieder öffnen', confirmFixed: 'Ja, es ist behoben', reopenUntil: 'Sie können diese Anfrage wieder öffnen bis',
    reopenClosed: 'Die 7-tägige Frist zum Wiederöffnen ist abgelaufen.', reopenReason: 'Was ist noch nicht in Ordnung?', reopenPh: 'Beschreiben Sie, was noch nicht funktioniert…',
    completion: 'Abschlussnotiz', reported: 'Gemeldet', language: 'Sprache', by: 'von', chars: 'Zeichen',
    awaitingYou: 'Bitte prüfen Sie die Reparatur', location: 'Ort', lastUpdate: 'Letzte Änderung',
    oohTitle: 'Außerhalb der Arbeitszeit', oohText: 'Hausmeister arbeiten {hours}. Außerhalb dieser Zeiten werden nur Notfälle vom Bereitschaftsdienst bearbeitet.',
    emergency: 'Dies ist ein Notfall', emergencyHint: 'Gefahr für die Sicherheit oder kein Wasser, keine Heizung, kein Strom oder kein funktionierendes Türschloss.',
    oohPill: 'Außerhalb der Arbeitszeit', expectedTitle: 'Erwartete Reaktionszeit', expectedText: 'Der Bereitschafts-Hausmeister wurde benachrichtigt. Rechnen Sie mit einer Reaktion innerhalb von etwa {min} Minuten.',
    call112: 'Bei Feuer, Gas oder Wasserschaden rufen Sie sofort den Notruf 112 an. Warten Sie nicht auf FixMyRoom.'
  }
};

export const t = (lang, key, vars = {}) => Object.entries(vars).reduce((x, [k, v]) => x.replace(`{${k}}`, v), UI[lang]?.[key] ?? UI.en[key] ?? key);
export const statusLabel = (lang, s) => STATUS[lang]?.[s] ?? STATUS.en[s] ?? s;
export const categoryLabel = (lang, c) => CATEGORY[lang]?.[c] ?? c;
export const fmt = (lang, iso) => iso ? new Date(iso).toLocaleString(lang === 'de' ? 'de-DE' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' }) : '';
export const fmtDate = (lang, iso) => iso ? new Date(iso).toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-GB', { dateStyle: 'medium' }) : '';

export function emailFor(lang, req, status) {
  const s = statusLabel(lang, status);
  const where = req.locationType === 'room' ? `${req.building}, ${lang === 'de' ? 'Zimmer' : 'room'} ${req.location}` : `${req.building}, ${req.location}`;
  if (lang === 'de') return {
    subject: `FixMyRoom: Ihre Anfrage ${req.id} ist jetzt „${s}“`,
    body: `Hallo ${req.residentName},\n\nder Status Ihrer Anfrage ${req.id} (${categoryLabel('de', req.category)}, ${where}) wurde auf „${s}“ geändert.\n\nIhr FixMyRoom-Team`
  };
  return {
    subject: `FixMyRoom: your request ${req.id} is now "${s}"`,
    body: `Hello ${req.residentName},\n\nThe status of your request ${req.id} (${req.category}, ${where}) has changed to "${s}".\n\nYour FixMyRoom team`
  };
}
