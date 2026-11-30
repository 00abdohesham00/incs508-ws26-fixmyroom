# FixMyRoom Prototype

React + Vite prototype for the CampusLiving Berlin maintenance-request case. It demonstrates the five features (F1–F5) and fifteen requirements (R01–R15) in `M1/SRS.md`.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the URL Vite prints (normally http://localhost:5173). Production build: `npm run build && npm run preview`.

## How to use it

- **Signed in as (demo)** in the sidebar switches between the four roles. Login is simulated.
  - **Resident:** Maya Schmidt (English) or Lukas Weber (German)
  - **Head caretaker:** Dariusz Nowak
  - **Caretaker / contractor:** Anna Fischer, Peter Müller, Spree Plumbing GmbH, Elektro Hansen
  - **Management:** Sabine Kraus
- **Traceability** (sidebar, every role) lists R01–R15 with where each one is shown and how to demo it.
- **Requirement tags** (top bar) toggles the `R01`-style badges next to the UI elements that demonstrate each requirement.
- **Reset demo data** (sidebar) restores the sample requests.

## Demo script (≈5 minutes)

1. **F1 Report a problem.** As Maya, open *Report a problem* → *Shared area* → *Laundry room* → category *Appliance*. Open request FMR-1003 is shown before submitting (R03). Type a description (counter stops at 1,000, R01) and submit. The confirmation shows a new reference number (R02).
2. **F2 Assign and schedule.** As Dariusz, open FMR-1002. Set urgency (R04) and assign exactly one caretaker or contractor with a date (R05).
3. **F2 Offline updates.** As Anna, switch *Simulated network* to Offline. Open FMR-1001, write a completion note and mark it resolved: it is saved on the device. Switch back to Online: the banner shows the upload and how many seconds it took (R06).
4. **F3 Track status.** As Maya, open FMR-1001. It shows the status history with date and time (R07) and the e-mails sent for each change (R08). Switch to *Deutsch*: statuses and future e-mails are German (R09). Lukas's e-mails are already German.
5. **F4 Close requests.** As Anna, *Mark resolved* stays disabled until a completion note is written (R10). As Maya, FMR-1004 can be reopened within 7 days (R11). FMR-1005 was closed automatically after 7 days.
6. **F5 Management reports.** As Sabine:
   - Pick a month to see % resolved within target per urgency (R13).
   - Check the generation time and run the stress test (R14).
   - Export the CSV and confirm it has no names, contact details or room numbers (R15).
   - Look at *Data retention* for the anonymised request FMR-0870 (R12).

## Code map

| File | Contents |
|---|---|
| `src/App.jsx` | Shell, role switch, actions, offline upload (R06) |
| `src/data.js` | Demo data, status changes, e-mail log, auto-close and anonymisation jobs, report logic. **Response-time targets for assumption A2 are in `RESPONSE_TARGET_HOURS`.** |
| `src/i18n.js` | English/German texts and e-mail templates (R09) |
| `src/views/*.jsx` | Resident, Head caretaker, Worker, Management and Traceability screens |
| `src/trace.js` | R01–R15 traceability table. Statements are copied verbatim from the SRS. |
| `src/ReqTag.jsx` | Requirement badge component |

## Assumptions and limitations

- All data is illustrative and stored in the browser's localStorage. There is no server, no real login and no multi-user sync.
- E-mails are **simulated**: they are recorded on the request (recipient, language, time sent) instead of being delivered.
- Offline mode is simulated with a switch. The real browser offline event is also detected.
- Response-time targets in `src/data.js` match assumption A2 in the SRS. A2 is not yet validated with its stakeholder.
- Building names, shared areas, people and contractors are demo data, not case facts.
- The 12 months of report history are generated deterministically for the demo.
