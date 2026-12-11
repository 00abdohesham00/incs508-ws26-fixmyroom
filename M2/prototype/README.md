# FixMyRoom — Milestone 2 Prototype

This is the M2 working copy of the FixMyRoom React + Vite prototype. It is kept separate from `M1/prototype/` so the Itr1 deliverable remains unchanged.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173). Use the demo account selector to switch between resident, head caretaker, caretaker / contractor, and management.

## M2 feature

The prototype follows the current M2 feature catalogue and demonstrates F6, out-of-hours emergency handling:

- The head caretaker sets the weekday-night and weekend on-call rota.
- When a request submitted outside the demo working hours is marked Urgent, the prototype flags it and shows an alert to the on-call caretaker.
- The caretaker can acknowledge the alert. The head caretaker view marks an unacknowledged alert as escalated after 30 minutes.
- Residents see the urgent 24-hour response target and emergency-services guidance for fire, gas, or flooding.
- R01–R20 appear on the traceability page and on the related interface controls.

The demo assumes weekday working hours are 08:00–17:00 until the client confirms the actual schedule. Alert delivery, escalation, account roles, and data storage are simulated in the browser; no real notification is sent. The prototype is not a production service.

The team must author and verify the SRS itself. AI must not write or edit the SRS, including its change tags. Update this prototype only after checking the team's final SRS and keep its feature names, requirement details, and traces in sync.

## Production checks

Use `npm run build` to create the production bundle and `npm run preview` to inspect it.
