# Software Requirements Specification — FixMyRoom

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
Residents of the dorms provided by CampusLiving Berlin have been facing problems reporting issues with their dorms. These problems include, but are not limited to, lost reports, unorganized and unprioritized listings of problems, and uncertainty about whether a problem is being fixed or not.

This documentation describes a system in the form of an application named "FixMyRoom" that residents and staff share, where residents can post about issues they are suffering from in the dorms. A head caretaker can assign work to caretakers or external contractors, and they can view these problems. After fixing them, they can write a report about the problem and mark a request as solved/finished.

This document is intended for the following readers:

* Ms. Sabine Kraus, head of housing operations, the client and budget owner
* Mr. Dariusz Nowak, head caretaker
* Ms. Hanna Vogel, housing office, tenancy and costs
* Mr. Kofi Mensah, chair of the residents' council
* CampusLiving management board
* Dr. John Zaki, Course instructor
* Youssef Ehab Ahmed Elhasheme, Development team
* Abdelrahman Hesham Hussein Mohamed, Development team
* Mohamed Amr Mohamed Ahmed Issa, Development team
* Emad Ahmed Zakaria Abo-Deif Abdelnaeim, Development team
* Yousssef Bahaa Elsayed Mostafa Aboelmaaty, Development team

### 1.2 Scope
FixMyRoom is created with the intention of covering the problems mentioned in 1.1 which are:

* F1- Allow for residents to report problems in dorm rooms, kitchens, bathrooms, etc.
* F2- Allow the head caretaker to assign and schedule work for caretakers and contractors.
* F3- Track open requests whether a problem is still a problem or whether it is in the process of being fixed.
* F4- Closing of said requests once they are fixed and no longer a problem.
* F5- The generating and viewing of reports for management to view and review.


This application does not allow for allocation of rooms, collection of rent or contractor invoicing as such things are out of scope.
For the full in/out scope of the system please view §4.

### 1.3 Definitions, acronyms, and abbreviations
| Term | Meaning |
|---|---|
| SRS | Software Requirements Specification |
| PDRE | Principle-Driven Requirements Engineering |
| FR | Functional Requirement |
| NFR | Non-Functional Requirement |
| C | Constraint |
| BG | Business Goal |
| Submitted | An issue that has been submitted but not assigned to a caretaker yet. |
| Scheduled | An issue scheduled for fixing on a certain date. |
| In progress | An issue currently being fixed. |
| Resolved | An issue that has been fixed; the resident has 7 days to reopen the issue if the fix wasn't satisfactory. |
| Reopened | An issue that was assumed to be fixed but wasn't or the resident wasn't satisfied with the fix. |
| Closed | An issue that was fully resolved and hasn't been reopened after 7 days. |
| Head caretaker | Analyzes maintenance reports, prioritizes maintenance and then distributes work to either caretakers and/or external contractors. |
| Contractors | Obtain work allocations and relay information regarding work undertaken or completed. |
| Urgent | a safety risk or no water, heating, electricity or working door lock |
| Normal | something stops a room or shared facility from being used properly |
| Low | cosmetic or minor issues |

### 1.4 References
* Case: "Requirements Engineering – Case Study: FixMyRoom – Maintenance Requests for Student Housing", INCS508, German International University, Winter 2026.
* SRS template lecture: "Requirement Engineering – IEEE SRS Document", course CSEN406, GIU, 2023.
* PDRE lecture: "Lecture 8 · Principle-Driven Requirements Engineering (PDRE)", INCS508, GIU, November 2026.

## 2. Stakeholders and context

[Team-authored stakeholder list: role, goals/needs, influence, and relevant interactions.]
There are eight principal stakeholders within the FixMyRoom system. People engage with the system in various ways; either reporting and/or managing maintenance issues and/or simply using it to access information and reports.

| Stakeholder | Role | Requirements | Influence | Engagement |
|---|---|---|---|---|
| Ms. Sabine Kraus | Housing operations head, client for the project and budget holder. | Requires information on the maintenance process and its management. | High | Analyzes management reports and monitors system performance. |
| Mr. Dariusz Nowak | Head caretaker. | Should manage, assess priority for and allocate maintenance work. | High | Analyzes maintenance reports, prioritises maintenance and then distributes work to either caretakers and/or external contractors. |
| Caretakers | Undertake maintenance within the housing accommodation. | Must be aware of what work has been allocated to them, where it is required and its priority. | Medium | Accept maintenance work and execute it. Update status of maintenance reports accordingly. |
| Ms. Hanna Vogel | Based within the housing office and manages both tenancies and expenditure. | Requires appropriate information on residents and maintenance. | Medium | Utilizes information within the system to aid housing office functioning. |
| Mr. Kofi Mensah | Resident's council chair. | Should represent residents and ensure their issues are addressed. | Medium | Advocates for residents and conveys their views and worries relating to maintenance provision. |
| External contractors | For example plumbers, electricians and further external trades personnel. | Require knowledge of the work which has been allocated to them and what should be undertaken. | Medium | Obtain work allocations and relay information regarding work undertaken or completed. Further clarification is still required in relation to this process. |
| CampusLiving management board | Produces and approves budgets. | Requires data on maintenance performance and budgetary figures. | High | Analyzes management reports and determines the budget. |
| Residents | Accommodation residents who raise reports of issues within their private and communal areas. | Require a simple method of reporting issues and to monitor the status of these reports. | Medium | Report maintenance issues and monitor their status until they are successfully addressed. |

## 3. Business goals and problem context

[Team-authored summary of the current problem, desired outcomes, and business goals. Keep case facts separate from assumptions and unresolved questions.]
## 3. Business Goals and Background

Presently, students at CampusLiving Berlin can email or submit hard copy forms to either the housing office or caretakers’ office in order to report a maintenance issue. There are several issues with the existing procedure for managing maintenance.

Issues include:

1. Requests can become misplaced, may be duplicated and can also take many days to be dealt with.
2. Students are often unaware of whether, and when, their request is being dealt with.
3. Caretakers are provided with a daily hard copy prority list but lack an effective means of identifying which priorities need to be addressed.
4. It is also not simple for management to analyse how quickly maintenance is dealt with.

To overcome these issues, CampusLiving would like to implement FixMyRoom so that students can more easily and effectively report, allocate and monitor requests.

### 3.2 Business Goals

There are four key busines goals for this project:

| Goal ID | Business Goal | Supporting Features |
|---|---|---|
| BG1 | No requests are misplaced. | F1, F4 |
| BG2 | Urgent requests are dealt with quicker than at present. | F2, F5 |
| BG3 | Students are continually aware of the status of their request. | F3, F4 |
| BG4 | Management can analyse how quickly requests are dealt with. | F5 |

### 3.3 Relationship Between Features and Business Goals

All features relate to one or more business goals:

**F1 – Report a problem:** Enables students to report maintenance issues via a single method. Students can therefore more effectivly avoid misplacing requests (BG1).

**F2 – Allocate and plan work:** Facilitates the head caretaker to prioritise and allocate requests to the correct caretaker or external contractor. By doing this, urgent issues can be dealt with more effectively (BG2).

**F3 – Monitor request status:** Enables students to analyse the progress of their requests. Students can therefore recognise whather their request is being addressed (BG3).

**F4 – Finalise a request:** Offers a mechanism to finalise requests. In addition, students can re-open requests where issues have not yet been resolved. This relates to both BG1 and BG3.

**F5 – Management reports:** Offers data to enable management to analyse maintenance provision and speed of request resolution. This relates to BG4 and also enables management to analyse whether urgent issues are being resolved more effectively (BG2).

### 3.4 Case Facts and Assumptions

The present reporting procedure, along with the aforementioned issues and business goals, are all directly sourced from the FixMyRoom case study.

Whilst the above background information ha established, there are stillsome areas relating to the functionality of the system that need to be further determined. For example, the criteria by which requests will be prioritised, the required timescale for dealing with different types of request, the languages that will be supported, the type of equipment that can be used to access the system, student authentication and the method by which external contractors will both undertake and report back on work.

These aspects are currently assumed as detailed in Section 4.3 (A1 to A8). They should continue to be treated as assumptions until this information can be verified with the appropriate stakeholders.

## 4. Scope and assumptions

### 4.1 In scope
* F-1 Allow for residents to report problems in dorm rooms, kitchens, bathrooms, etc.
* F-2 Allow the head caretaker to assign and schedule work for caretakers and contractors.
* F-3 Track open requests whether a problem is still a problem or whether it is in the process of being fixed.
* F-4 Closing of said requests once they are fixed and no longer a problem.
* F-5 The generating and viewing of reports for management to view and review.

### 4.2 Out of scope
* OS-1 The management of rent be it payment or otherwise
* OS-2 The allocation of rooms to residents
* OS-3 The purchasing of spare parts for maintenance
* OS-4 Invoicing and billing of contractors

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
| OQ-01 | Should room entry requests be handled by the system? (If a caretaker can enter a room without the resident's permission) | Mr. Kofi Mensah, Mr. Dariusz Nowak | Open |
| OQ-02 | If no staff is available either on break or outside of working hours who handles urgent requests? | Mr. Dariusz Nowak | Open |
| OQ-03 | Who pays for repairs? | Ms. Hanna Vogel | Open |
| OQ-04 | How many requests are expected to come in per month? | Ms. Sabine Kraus | Open |


## 5. Features and requirements

> Complete exactly five features (F1–F5) and exactly fifteen requirements (R01–R15). Every requirement must have exactly one feature assignment and exactly one classification: FR, NFR, or C. Write and review all requirement statements as a team using Week 8 PDRE.

### 5.1 Feature catalogue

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
8. Constraints



There are a number of constraints that need to be addressed when developing and using the FixMyRoom system. These include:



8.1 Constraints



Basements and plant rooms



Caretakers can carry out duties in basements and plant rooms. These locations may not always have good access to a network. Consequently, the FixMyRoom system should enable caretakers to log updates whilst without network access. The updates can then be synchronised with the system having re-established access to a network.



Related requirement/s: R06



Type of requirement: NFR



Personal data



The FixMyRoom system will hold people’s personal data. This data must be appropriately secured and not unnecessarily included within management reporting information. Further, the system needs to comply with data storage policies.



Related requirement/s:



R12 (C) - Residents’ names and contact information is anonymised 12 months following closure of a request.



R15 (C) - Residents’ names, contact information and room number are not included in management reporting.



Budget



As the project is subject to a restricted budget, which must be endorsed by the CampusLiving management board, the development of FixMyRoom must consider the funds available. Features should then be listed and ordered in relation to their significance and relevance to stakeholders.



Related stakeholder: CampusLiving management board.



Consideration: Features and development expenditure should be reviewed so as to fit within the established budget.



8.2 Summary of constraint and requirements


| Constraint | Related requirement | Type |
|---|---|---|
| Work in basements/ plant rooms | R06 | NFR |
| Secure handling of residents’ personal data | R12 | C |
| Residents’ personal data not included in management reporting | R15 | C |
| Restricted project budget | No relevant requirement at present | Project constraint |


These constraints should be addressed to ensure that the FixMyRoom system can be used in locations where caretakers operate, that it securely handles residents’ personal data and that the project is delivered within budgetary limits.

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
