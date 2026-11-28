# FixMyRoom Prototype

A React + Vite interactive prototype for the CampusLiving Berlin maintenance-request case study.

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173). To verify a production build:

```bash
npm run build
npm run preview
```

## Prototype coverage

- Resident-style request submission with building, room, category, description, and a resident-selected urgency.
- Staff-style request list with search and status/priority filters.
- Request review, priority adjustment, caretaker assignment, scheduling, status changes, and closure.
- Summary metrics and simple management reporting.

## Important assumptions and limitations

- All data is illustrative and stored in the current browser's local storage; there is no server, authentication, email, or multi-user synchronization.
- The three building names, room examples, request categories, sample requests, caretaker names, and target dates are demonstration data, not confirmed case-study facts.
- Staff review of resident-selected urgency, available status values, and contractor handling are prototype discussion assumptions. The case study does not settle the detailed workflow.
- The prototype does not implement room-entry consent, emergency escalation, role-based access, privacy controls, or real contractor accounts. These need stakeholder decisions and must not be treated as agreed requirements.
- The interface is a discussion prototype, not a production-ready maintenance system.
