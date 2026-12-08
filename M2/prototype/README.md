# FixMyRoom — Milestone 2 Prototype

This folder is the Milestone 2 working copy of the Milestone 1 React + Vite prototype. It is intentionally kept separate from `M1/prototype/`, so the Itr1 deliverable remains unchanged.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173). Verify the production bundle with:

```bash
npm run build
npm run preview
```

## Current baseline

The working copy carries forward the M1 demonstration of resident reporting, caretaker assignment and scheduling, request status tracking, request closure, management reports, and the M1 R01–R15 traceability screen. It also contains a proposed F6 prototype: Room Access & Appointment Coordination. This concept is based on M1 open question OQ-01 (room-entry permission).

**Milestone 2 alignment is not complete yet.** The M2 prototype must be reconciled against the team's independently authored M2 SRS before submission. In particular:
- Implement F6 and every [new] requirement.
- Reflect every [modified] requirement.
- Remove the feature and behavior corresponding to all [deleted] requirements.
- Update the traceability screen and requirement badges to match the final student-authored M2 SRS.

The AI-use rules prohibit AI from writing or editing the SRS, including choosing change tags. The team must supply and author the final `M2/SRS.md` itself. Do not treat this baseline copy as a completed M2 implementation.

## Demo roles

Use the demo account selector in the sidebar to switch between Resident, Head caretaker, Caretaker / contractor, and Management. All data, authentication, e-mail delivery, and offline synchronization are simulated in the browser; this is a requirements prototype, not a production service.
