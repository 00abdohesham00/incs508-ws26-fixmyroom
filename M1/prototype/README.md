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

## Requirement traceability (R01–R15)

- **Traceability page** (sidebar): lists every requirement R01–R15 with its type, feature, where it is shown in the prototype, and how to demo it.
- **Requirement badges**: small `R01`-style tags next to the UI elements that demonstrate a requirement. Toggle them with **Requirement tags** in the top bar.

How to add a requirement once it is written in `M1/SRS.md`:

1. Fill its row in `src/trace.js` (`feature`, `type`, `label`, `where`, `demo`) and the feature name in `FEATURES`, copying from the SRS.
2. In the component that demonstrates it, add `import ReqTag from './ReqTag.jsx';` and place `<ReqTag ids={['R01']} />` next to the relevant element.

## Important assumptions and limitations

- All data is illustrative and stored in the current browser's local storage; there is no server, authentication, email, or multi-user synchronization.
- The three building names, room examples, request categories, sample requests, caretaker names, and target dates are demonstration data, not confirmed case-study facts.
- Staff review of resident-selected urgency, available status values, and contractor handling are prototype discussion assumptions. The case study does not settle the detailed workflow.
- The prototype does not implement room-entry consent, emergency escalation, role-based access, privacy controls, or real contractor accounts. These need stakeholder decisions and must not be treated as agreed requirements.
- The interface is a discussion prototype, not a production-ready maintenance system.
