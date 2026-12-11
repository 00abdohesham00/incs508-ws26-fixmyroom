# FixMyRoom — Milestone 2 Prototype (Itr2)

React + Vite prototype that demonstrates the requirements in [`M2/SRS.md`](../SRS.md). The Itr1 version is unchanged in `M1/prototype/`.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
cd M2/prototype
npm install
npm run dev
```

Open the URL Vite prints (normally http://localhost:5173). Production build: `npm run build`, then `npm run preview`.

## What changed since Itr1

| SRS change | Prototype |
|---|---|
| F5 Management reports removed – `[deleted]` R13, R14, R15 | Monthly report, report timing/stress test, by-building table and CSV export removed. Management keeps only the **Data retention** page (R12, F4). |
| F6 Handle out-of-hours emergencies – `[new]` R16–R20 | Demo clock, emergency option for residents outside working hours, on-call rota, on-call alerts, acknowledgement and escalation to the head caretaker, expected response time and 112 warning. |
| R01–R12 | Unchanged. |

The **Traceability** page (all roles) lists every requirement from `M2/SRS.md` with its change tag, and badges such as `R16` mark the screens that demonstrate each requirement.

## Demo roles

Use **Signed in as (demo)** in the sidebar:

| Role | User | Pages |
|---|---|---|
| Resident | Maya Schmidt (EN), Lukas Weber (DE) | My requests, Report a problem |
| Head caretaker | Dariusz Nowak | Request queue, Out-of-hours |
| Caretaker / contractor | Anna Fischer, Peter Müller (caretakers); Spree Plumbing, Elektro Hansen (contractors) | My jobs, On-call alerts |
| Management | Sabine Kraus | Data retention |

## F6 demo script (R16–R20)

1. In the top bar set the **demo clock** to *Tonight 22:30 (out of hours)*.
2. As **Maya**, open *Report a problem*. The out-of-hours panel shows the working hours, an *This is an emergency* option and the 112 warning. Tick it and submit. The confirmation shows the **Out of hours** flag (R16), the expected response time and the 112 warning (R20).
3. As **Dariusz** (head caretaker), the request appears in the queue as *Urgent* + *Out of hours* (R16). Open **Out-of-hours**: the **on-call rota** lets him choose one caretaker per night and weekend day (R17); the alert shows when the on-call caretaker was notified against the 5-minute limit (R18).
4. As the caretaker on call for the current shift (see the rota), open **On-call alerts** and either click *Acknowledge*, or click *Demo: let 31 minutes pass* without acknowledging – the request is then passed to the head caretaker, who sees a banner in the Request queue (R19).
5. Set the clock to *Weekday 10:30* – the emergency option is not shown and no out-of-hours flag is set.
6. As **Lukas Weber** the same screens appear in German (R09).

## Code map

| File | Purpose |
|---|---|
| `src/App.jsx` | Roles, pages, demo clock, actions (submit, urgency, assign, status, on-call, acknowledge) |
| `src/oncall.js` | F6 rules: working hours, shifts, on-call rota, alerts, 30-minute escalation |
| `src/data.js` | Demo data, status changes, e-mails, auto-close and anonymisation jobs, persistence |
| `src/i18n.js` | English / German texts (R09), including the out-of-hours messages |
| `src/trace.js` | Requirement → prototype traceability copied from `M2/SRS.md` |
| `src/views/` | Resident, HeadCaretaker, Worker, OutOfHours, Management (data retention), Traceability |

## Prototype assumptions (not stated in the SRS)

- Caretakers' scheduled working hours are **Mon–Fri 07:00–16:00**; a night shift runs 16:00–07:00 and each weekend day is one shift (`src/oncall.js`).
- Outside working hours the **resident** marks a problem as an emergency, which makes it Urgent and out-of-hours. During working hours urgency is still set only by the head caretaker (R04), who can change it later.
- The expected response time shown to residents (R20) is **about 60 minutes**.
- Notifications and e-mails are **simulated** and recorded in the app; no messages are sent. The 30-minute wait (R19) can be skipped with the demo button.
- All data is illustrative and stored in the browser's localStorage (`Reset demo data` restores it).
