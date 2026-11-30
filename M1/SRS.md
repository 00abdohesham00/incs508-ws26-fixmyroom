# Software Requirements Specification — FixMyRoom

> **Student-authored SRS.** The milestone instructions prohibit AI from writing the SRS. This file provides an empty working structure only. The team must write every feature description and requirement statement, and must transfer or reconcile the headings with the official Week 7 SRS template before submission.

## Document control

| Field | Student entry |
|---|---|
| System | FixMyRoom |
| Client / organization | CampusLiving Berlin |
| Course / semester | Requirements Engineering — Winter 2026 |
| Version | [Team to complete] |
| Date | [Team to complete] |
| Authors / reviewers | [Team to complete] |

## 1. Introduction

### 1.1 Purpose
[Team-authored content]

### 1.2 Scope
[Team-authored content. State what is included and excluded in this release.]

### 1.3 Definitions, acronyms, and abbreviations
[Team-authored glossary]

### 1.4 References
[Add the assigned case description, official Week 7 SRS template, Week 8 PDRE lecture, and any stakeholder-approved sources.]

## 2. Stakeholders and context

[Team-authored stakeholder list: role, goals/needs, influence, and relevant interactions.]

## 3. Business goals and problem context

[Team-authored summary of the current problem, desired outcomes, and business goals. Keep case facts separate from assumptions and unresolved questions.]

## 4. Scope and assumptions

### 4.1 In scope
[Team-authored content]

### 4.2 Out of scope
[Team-authored content]

### 4.3 Assumptions and dependencies
| ID | Assumption | Source | Validated? |
|---|---|---|---|
| A1 | The head caretaker (Mr. Nowak) decides how urgent each request is. Urgent means a safety risk or no water, heating, electricity or working door lock. Normal means something stops a room or shared facility from being used properly. Low covers cosmetic or minor issues. | Case study – Deliberately Left Open: how urgency is decided; First Question 1 | No – to be confirmed with Mr. Dariusz Nowak |
| A2 | Response-time targets, counted from when the request is submitted until it is marked Resolved: **Urgent – 24 hours**, **Normal – 5 days**, **Low – 14 days** (calendar days, not working days). | Case study – Deliberately Left Open: response time targets | No – to be confirmed with Ms. Sabine Kraus |
| A3 | The system supports two languages, English and German. Each resident picks the one they want. | Case study – Deliberately Left Open: supported languages; Context (many international residents) | No – to be confirmed with Mr. Kofi Mensah |
| A4 | The housing office creates each resident's account from their tenancy contract. Residents log in with their email address and a password. | Case study – Deliberately Left Open: how residents log in | No – to be confirmed with Ms. Hanna Vogel |
| A5 | Residents use their own phone or laptop browser. Each caretaker gets a smartphone. There is no reliable signal in basements and plant rooms. | Case study – Deliberately Left Open: which devices are available; Known Constraints | No – to be confirmed with Mr. Dariusz Nowak |
| A6 | External contractors get a limited account where they only see and update the jobs assigned to them. | Case study – Scope Hints (how contractors receive and report work is not yet clear) | No – to be confirmed with Mr. Dariusz Nowak |
| A7 | Once a request is Resolved, the resident has 7 days to reopen it. After that it is closed automatically. | Case study – BG1, BG3 | No – to be confirmed with Mr. Kofi Mensah |
| A8 | Residents' names and contact details are only kept for 12 months after a request is closed. | Case study – Known Constraints: personal data | No – to be confirmed with Ms. Hanna Vogel |

### 4.4 Open questions
| ID | Question / missing information | Stakeholder to consult | Status / decision |
|---|---|---|---|
| OQ-01 | [Team to complete] | [Team to complete] | Open |

## 5. Features and requirements

> Complete exactly five features (F1–F5) and exactly fifteen requirements (R01–R15). Every requirement must have exactly one feature assignment and exactly one classification: FR, NFR, or C. Write and review all requirement statements as a team using Week 8 PDRE.

| Feature ID | Feature name | User/stakeholder value | Priority and rationale | Case-study source |
|---|---|---|---|---|
| F1 | Report a problem | Residents can report a problem in their room or a shared area from one place in the app, instead of sending an email or filling in a paper form. That way requests stop getting lost or reported twice. | High: nothing else in the system works without requests coming in, and this is where the "lost requests" problem starts. | Scope Hints (Reporting a problem) + Problem bullet 1 + BG1 |
| F2 | Assign and schedule work | The head caretaker sets how urgent each request is and hands it to a caretaker or contractor with a date, so the most urgent problems get handled first. | High: right now caretakers just get a printed list every morning with no priorities, which slows down urgent repairs. | Scope Hints (Assigning and scheduling work) + Problem bullet 3 + BG2 |
| F3 | Track request status | Residents can check what's happening with their request whenever they want, without having to chase the housing office. | High: residents currently have no idea whether anyone is working on their request, and BG3 says they should always know. | Scope Hints (Tracking request status) + Problem bullet 2 + BG3 |
| F4 | Close requests | A request is only finished once the work is written up as done and the resident has had a chance to say it isn't fixed. | Medium: important so requests don't vanish half-done, but it builds on F1–F3 being in place first. | Scope Hints (Closing requests) + BG1 + BG3 |
| F5 | Management reports | Ms. Kraus and the management board can see how quickly requests are actually being dealt with. | Medium: needed for BG4, but it depends on F1–F4 collecting data first, and residents don't use it day to day. | Scope Hints (Reports for management) + Problem bullet 4 + BG4 |

### 5.2 Requirement catalogue

| Requirement ID | Student-authored requirement statement | Type (FR/NFR/C) | Assigned feature (F1–F5) | Priority | Case-study trace | Prototype trace |
|---|---|---|---|---|---|---|
| R01 | The system shall let a logged-in resident submit a maintenance request with a location, a category picked from a fixed list, and a description of up to 1,000 characters. | FR | F1 | High | Problem bullet 1; BG1; Scope: Reporting a problem | Resident → Report a problem → request form (location choice, category list, description with 1,000-character counter) |
| R02 | The system shall give every submitted request a unique reference number and show it on the confirmation screen. | FR | F1 | High | Problem bullet 1 (requests get lost); BG1 | Resident → Report a problem → confirmation screen showing the new FMR reference number |
| R03 | The system shall show the resident any open requests for the same shared area and category before they submit a new one for that area. | FR | F1 | Medium | Problem bullet 1 (reported several times); First Question 4; BG1 | Resident → Report a problem (shared area selected) → "Already reported for this area" panel |
| R04 | The system shall allow only the head caretaker to set a request's urgency to Urgent, Normal or Low. | FR | F2 | High | BG2; First Question 1; Left Open: how urgency is decided | Head caretaker → Request queue → request detail → Urgent / Normal / Low buttons |
| R05 | The system shall let the head caretaker assign each request to exactly one caretaker or one external contractor, along with a scheduled date. | FR | F2 | High | Problem bullet 3; BG2; Scope: external contractors | Head caretaker → Request queue → request detail → assignee drop-down + date + "Assign & schedule" button |
| R06 | The system shall save status updates a caretaker makes without a network connection and upload them within 60 seconds once the connection is back. | NFR | F2 | Medium | Known Constraint: caretakers work in basements and plant rooms | Caretaker → My jobs → simulated network switch + "saved on this device" / upload banner |
| R07 | The system shall show residents the current status of each of their requests, plus the date and time of every earlier status change. | FR | F3 | High | Problem bullet 2; BG3 | Resident → My requests → request detail → status history timeline |
| R08 | The system shall email the resident within 5 minutes whenever the status of their request changes. | NFR | F3 | High | Problem bullet 2 (remain unanswered for days); BG3 | Resident → My requests → request detail → "E-mails sent to you" list (simulated) |
| R09 | The system shall show request statuses and notifications in English or German, depending on the language the resident has chosen. | NFR | F3 | Medium | Context: many international residents; Left Open: supported languages; BG3 | Resident → top bar → English / Deutsch language switch |
| R10 | The system shall require the assigned caretaker or contractor to write a completion note before they can mark a request as Resolved. | FR | F4 | High | Scope: Closing requests; BG1 | Caretaker or contractor → My jobs → job detail → completion note box + "Mark resolved" button |
| R11 | The system shall let the resident reopen a Resolved request within 7 days of it being marked Resolved. | FR | F4 | Medium | BG1; BG3 | Resident → My requests → resolved request → reopen box with deadline |
| R12 | The system shall anonymise the resident's name and contact details on a request 12 months after the request is Closed. | C | F4 | High | Known Constraint: the system stores personal data about residents | Management → Reports → Data retention table |
| R13 | The system shall produce a monthly report showing, for each urgency level, the percentage of requests resolved within the response-time target in A2. | FR | F5 | High | Problem bullet 4; BG4; BG2; First Question 6 | Management → Reports → monthly report table (% within target per urgency) |
| R14 | The system shall generate the monthly management report within 10 seconds when it covers up to 12 months of request data. | NFR | F5 | Low | BG4; Stakeholder: Ms. Kraus / management board | Management → Reports → "Generated in … ms" bar + stress test button |
| R15 | The system shall leave resident names, contact details and room numbers out of all management reports. | C | F5 | High | Known Constraint: personal data; Stakeholder: management board | Management → Reports → report tables + "Export CSV" button |

## 6. Requirement rationale and validation

[For each feature/requirement, record the stakeholder need it addresses and the reason for its priority. Keep rationale separate from the normative requirement statement.]

### 6.1 PDRE review record
| Check | Team review result / evidence |
|---|---|
| SOLID principles applied to requirements | [Team to complete using Week 8 lecture] |
| KISS: clear, specific, single interpretation | [Team to complete] |
| DRY: no duplicated business need | [Team to complete] |
| YAGNI: no speculative/unneeded scope | [Team to complete] |
| Necessary and feasible | [Team to complete] |
| Verifiable / testable | [Team to complete] |
| Stakeholder validation completed | [Team to complete] |

## 7. Prototype traceability

[Describe how the prototype demonstrates the selected features. Link each R01–R15 to a screen, interaction, or simulation in the requirement catalogue above. Do not claim an interaction exists until the team has tested it.]

## 8. Constraints

[Team-authored constraints supported by the case description or validated stakeholder decisions. Classify each applicable requirement as C in the requirement catalogue.]

## 9. Unresolved decisions and risks

[Team-authored list. Do not silently turn unresolved questions or prototype assumptions into agreed requirements.]

## 10. Appendices

[Add stakeholder interview notes, prioritization evidence, review records, diagrams, or other supporting material required by the official template.]

---

## Pre-submission count and quality check

- [ ] Official Week 7 template headings and required sections have been followed.
- [ ] Exactly five features are present: F1–F5.
- [ ] Exactly fifteen requirements are present: R01–R15.
- [ ] Every requirement has one unique ID, one classification (FR/NFR/C), and one feature assignment.
- [ ] Every requirement traces to evidence in the assigned case description or a recorded stakeholder decision.
- [ ] Every requirement traces to a real prototype screen/interaction/simulation.
- [ ] Requirements are clear, necessary, feasible, verifiable, and non-duplicated.
- [ ] Week 8 PDRE principles have been applied and reviewed.
- [ ] Assumptions and open questions are visibly distinguished from confirmed facts.
- [ ] All requirement statements and final SRS content were written by the students.
