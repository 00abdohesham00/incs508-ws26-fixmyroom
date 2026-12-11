// Requirement → prototype traceability data.
//
// `label`, `type`, `feature`, `status` and the feature names are copied verbatim from M2/SRS.md (Itr2).
// `status` is the SRS change tag ('' = unchanged, 'new', 'modified', 'deleted').
// `where` and `demo` describe the prototype. If the SRS changes, update this file to match.
// UI elements that demonstrate a requirement carry <ReqTag ids={['R01']} /> (see src/ReqTag.jsx).

export const FEATURES = [
  { id: 'F1', name: 'Report a problem' },
  { id: 'F2', name: 'Assign and schedule work' },
  { id: 'F3', name: 'Track request status' },
  { id: 'F4', name: 'Close requests' },
  { id: 'F6', name: 'Handle out-of-hours emergencies' }
];
// Removed in Itr2 – its requirements are kept below with status 'deleted' and are not in the prototype.
export const REMOVED_FEATURES = [{ id: 'F5', name: 'Management reports' }];

export const TRACE = [
  { id: 'R01', feature: 'F1', type: 'FR',
    label: 'The system shall let a logged-in resident submit a maintenance request with a location, a category picked from a fixed list, and a description of up to 1,000 characters.',
    where: 'Resident → Report a problem (form)',
    demo: 'Sign in as Maya Schmidt (Resident). Open "Report a problem". Choose My room or a shared area, pick a category from the fixed list, type a description (counter stops at 1,000) and submit.' },
  { id: 'R02', feature: 'F1', type: 'FR',
    label: 'The system shall give every submitted request a unique reference number and show it on the confirmation screen.',
    where: 'Resident → Report a problem → confirmation screen',
    demo: 'Submit any request. The confirmation screen shows a new reference number (FMR-xxxx). Submit another – it gets the next, different number.' },
  { id: 'R03', feature: 'F1', type: 'FR',
    label: 'The system shall show the resident any open requests for the same shared area and category before they submit a new one for that area.',
    where: 'Resident → Report a problem → "Already reported for this area" panel',
    demo: 'As Maya, choose Shared area → Laundry room and category Appliance. Before submitting, the panel lists open request FMR-1003 for the same area and category.' },
  { id: 'R04', feature: 'F2', type: 'FR',
    label: "The system shall allow only the head caretaker to set a request's urgency to Urgent, Normal or Low.",
    where: 'Head caretaker → Request queue → request detail → Urgency buttons',
    demo: 'Sign in as Dariusz Nowak (Head caretaker), open FMR-1002 and set Urgent/Normal/Low. Then sign in as a resident or caretaker: urgency is read-only and the report form has no urgency field.' },
  { id: 'R05', feature: 'F2', type: 'FR',
    label: 'The system shall let the head caretaker assign each request to exactly one caretaker or one external contractor, along with a scheduled date.',
    where: 'Head caretaker → request detail → Assign & schedule',
    demo: 'As Dariusz, open FMR-1002, pick one assignee from the single list (caretakers and contractors), pick a date and click "Assign & schedule". The button stays disabled until both are set.' },
  { id: 'R06', feature: 'F2', type: 'NFR',
    label: 'The system shall save status updates a caretaker makes without a network connection and upload them within 60 seconds once the connection is back.',
    where: 'Caretaker / contractor → My jobs → network switch + "Saved on this device" queue',
    demo: 'Sign in as Anna Fischer. Switch the network to Offline, start or resolve a job – it is queued on the device. Switch back Online: the banner shows the updates uploaded and how many seconds it took (limit 60 s).' },
  { id: 'R07', feature: 'F3', type: 'FR',
    label: 'The system shall show residents the current status of each of their requests, plus the date and time of every earlier status change.',
    where: 'Resident → My requests → request detail → Status history',
    demo: 'As Maya, open My requests. Each card shows the current status; open one to see the timeline with date and time of every change.' },
  { id: 'R08', feature: 'F3', type: 'NFR',
    label: 'The system shall email the resident within 5 minutes whenever the status of their request changes.',
    where: 'Request detail → "E-mails sent" (simulated outbox)',
    demo: 'Change a status (e.g. as Anna, start FMR-1001). Open the request as Maya: a new e-mail appears with send time and the delay since the change (simulated – no real e-mail is sent).' },
  { id: 'R09', feature: 'F3', type: 'NFR',
    label: 'The system shall show request statuses and notifications in English or German, depending on the language the resident has chosen.',
    where: 'Resident → language switch (EN / DE) in the top bar',
    demo: 'As Maya, switch to Deutsch: statuses and labels turn German, and the next status-change e-mail is written in German. Lukas Weber is preset to German.' },
  { id: 'R10', feature: 'F4', type: 'FR',
    label: 'The system shall require the assigned caretaker or contractor to write a completion note before they can mark a request as Resolved.',
    where: 'Caretaker / contractor → My jobs → "Mark resolved"',
    demo: 'As Anna, open FMR-1001 and try "Mark resolved" – it stays disabled until a completion note is typed. Head caretaker and residents have no Resolve button.' },
  { id: 'R11', feature: 'F4', type: 'FR',
    label: 'The system shall let the resident reopen a Resolved request within 7 days of it being marked Resolved.',
    where: 'Resident → request detail → "Not fixed – reopen"',
    demo: 'As Maya, open FMR-1004 (resolved 2 days ago): the reopen button shows the deadline. FMR-1005 was resolved 9 days ago and was closed automatically – no reopen possible.' },
  { id: 'R12', feature: 'F4', type: 'C',
    label: "The system shall anonymise the resident's name and contact details on a request 12 months after the request is Closed.",
    where: 'Management → Data retention (+ request FMR-0870 in the head caretaker queue)',
    demo: 'Sign in as Sabine Kraus. Data retention lists FMR-0870, closed more than 12 months ago, with name and e-mail removed. "Run retention job now" re-runs the check.' },
  { id: 'R13', feature: 'F5', type: 'FR', status: 'deleted', label: "The system shall produce a monthly report showing, for each urgency level, the percentage of requests resolved within the response-time target in A2.", where: '', demo: 'Removed from the prototype together with F5 (Management reports).' },
  { id: 'R14', feature: 'F5', type: 'NFR', status: 'deleted', label: "The system shall generate the monthly management report within 10 seconds when it covers up to 12 months of request data.", where: '', demo: 'Removed from the prototype together with F5 (Management reports).' },
  { id: 'R15', feature: 'F5', type: 'C', status: 'deleted', label: "The system shall leave resident names, contact details and room numbers out of all management reports.", where: '', demo: 'Removed from the prototype together with F5 (Management reports).' },
  { id: 'R16', feature: 'F6', type: 'FR', status: 'new',
    label: "The system shall automatically flag an Urgent request as out-of-hours when it comes in outside the caretakers' scheduled working hours.",
    where: 'Resident → Report a problem (out-of-hours panel) → confirmation; Head caretaker → Request queue (Out of hours pill)',
    demo: 'Set the demo clock (top bar) to "Tonight 22:30". As Maya, report a problem and tick "This is an emergency". The request is saved as Urgent with an "Out of hours" flag. With the clock on "Weekday 10:30" the emergency box does not appear and no flag is set.' },
  { id: 'R17', feature: 'F6', type: 'FR', status: 'new',
    label: "The system shall let the head caretaker set which caretaker is on call for each night and weekend.",
    where: 'Head caretaker → Out-of-hours → On-call rota',
    demo: 'Sign in as Dariusz Nowak and open Out-of-hours. Pick a caretaker for each night (16:00–07:00) and weekend day. Caretakers see their own shifts under On-call alerts.' },
  { id: 'R18', feature: 'F6', type: 'NFR', status: 'new',
    label: "The system shall notify the on-call caretaker within 5 minutes of an out-of-hours Urgent request being submitted.",
    where: 'Caretaker → On-call alerts (notification time vs. 5-minute limit)',
    demo: 'After submitting an out-of-hours emergency, sign in as the caretaker on call for that shift (see the rota). The alert shows how long after submission it was sent, against the 5-minute limit (simulated notification).' },
  { id: 'R19', feature: 'F6', type: 'FR', status: 'new',
    label: "The system shall pass an out-of-hours Urgent request on to the head caretaker if the on-call caretaker hasn't acknowledged it within 30 minutes.",
    where: 'Caretaker → On-call alerts → Acknowledge; Head caretaker → Out-of-hours / Request queue escalation banner',
    demo: 'Do not acknowledge the alert. Click "Demo: let 31 minutes pass". The alert is passed to the head caretaker, who sees a banner in the Request queue and on Out-of-hours. If the caretaker clicks "Acknowledge" first, nothing is passed on.' },
  { id: 'R20', feature: 'F6', type: 'FR', status: 'new',
    label: "The system shall display the expected response time to a resident who submits an out-of-hours Urgent request, and warn them to call emergency services for fire, gas, or flooding.",
    where: 'Resident → Report a problem → confirmation screen, and the request detail',
    demo: 'Submit an out-of-hours emergency as Maya. The confirmation screen shows the expected response time and the warning to call 112 for fire, gas or flooding (also in German for Lukas Weber).' }
];

export const ACTIVE = TRACE.filter(r => r.status !== 'deleted');
export const traceById = Object.fromEntries(TRACE.map(r => [r.id, r]));
