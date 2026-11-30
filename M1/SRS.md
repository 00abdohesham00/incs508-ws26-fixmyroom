# Software Requirements Specification — FixMyRoom

## Document control

| Field | Student entry |
|---|---|
| System | FixMyRoom |
| Client / organization | CampusLiving Berlin |
| Course / semester | Requirements Engineering — Winter 2026 |
| Version | 1.0 draft for team review |
| Date | 30 November 2026 |
| Authors / reviewers | Authors: Youssef Ehab Ahmed Elhasheme; Abdelrahman Hesham Hussein Mohamed; Mohamed Amr Mohamed Ahmed Issa; Emad Ahmed Zakaria Abo-Deif Abdelnaeim; Yousssef Bahaa Elsayed Mostafa Aboelmaaty. Peer and stakeholder review: pending. |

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

### 3.1 Current process and problem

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

The priorities below reflect the case-study problems and the stated business goals. They are team-draft rationales, not stakeholder-approved decisions. Assumptions and open questions remain identified in §§4.3–4.4 and §9.

### 6.1 Feature rationale

| Feature | Stakeholder need | Priority rationale |
|---|---|---|
| F1 — Report a problem | Residents need one reliable way to submit room and shared-area maintenance issues; housing staff need complete, identifiable requests. | High: intake is the starting point for every maintenance workflow and directly addresses lost and duplicated reports (BG1). |
| F2 — Assign and schedule work | The head caretaker needs to prioritize requests and allocate work to one caretaker or contractor with a planned date. | High: the current printed list lacks effective prioritization, delaying urgent work (BG2). |
| F3 — Track request status | Residents need to know whether their request has been received and what has happened since. | High: status visibility directly addresses residents' uncertainty (BG3). |
| F4 — Close requests | Caretakers need to record completion, while residents need a short opportunity to report an unsatisfactory repair. | Medium: it supports reliable closure and complements F1–F3 (BG1, BG3). |
| F5 — Management reports | Housing operations and the management board need evidence about maintenance response and resolution performance. | Medium: it supports BG2 and BG4, but depends on requests and status data from F1–F4. |

### 6.2 Requirement rationale

| Requirement | Stakeholder need addressed | Priority rationale |
|---|---|---|
| R01 | Residents need to provide enough location and problem detail for staff to understand a request. | High: valid intake data is necessary to begin the maintenance workflow. |
| R02 | Residents and staff need a stable reference for finding and discussing a request. | High: a unique reference reduces confusion and helps prevent reports from being lost. |
| R03 | Residents need to know when the same shared-area problem is already reported. | Medium: this reduces duplicate reports, while still allowing a new report when needed. |
| R04 | The head caretaker needs to set urgency; other roles should not change that decision. | High: prioritization is central to addressing urgent work (BG2); the categories depend on A1. |
| R05 | The head caretaker needs to assign accountable work and a planned date. | High: an owner and schedule make follow-up possible and address the current allocation gap. |
| R06 | Caretakers need to record work updates in basements and plant rooms with poor connectivity. | Medium: offline capture supports the stated work conditions; the 60-second synchronization target remains to be validated. |
| R07 | Residents need the current status and a dated history of changes. | High: this directly addresses uncertainty about whether work is progressing (BG3). |
| R08 | Residents need timely notification when a request changes status. | High: the five-minute target gives a measurable response to the current lack of updates. |
| R09 | Residents need to understand statuses and notifications in a chosen supported language. | Medium: English and German support international residents; the language scope depends on A3. |
| R10 | Caretakers and contractors need to document what they did before marking work resolved. | High: a completion note supports accountable closure and resident follow-up. |
| R11 | Residents need a way to report that a repair was not satisfactory within a defined period. | Medium: a seven-day reopen period protects residents while allowing requests to close afterward; A7 awaits validation. |
| R12 | The housing office and residents need personal data retained only for the agreed period. | High: timely anonymization addresses the case-study personal-data constraint; the 12-month period depends on A8. |
| R13 | Management needs monthly evidence of resolution performance by urgency. | High: the measure supports BG2 and BG4; its targets are defined by A2. |
| R14 | Management needs reports to remain usable over a year of request data. | Low: the ten-second limit is a measurable performance objective, but reporting is not part of residents' or caretakers' immediate workflow. |
| R15 | Residents need their names, contact details, and room numbers excluded from management reports. | High: limiting personal data in reports addresses the stated privacy constraint. |

### 6.3 PDRE review record

This is an initial review against the Week 8 principles. The team should confirm the course-specific interpretation and record any changes after its own review.

| Check | Draft review result / evidence | Status |
|---|---|---|
| SOLID principles | Each requirement is assigned to one feature and describes a focused system responsibility; role restrictions are explicit in R04, R05, and R10. The team should confirm which SOLID interpretation the course expects for requirements. | Team review pending |
| KISS: clear, specific, single interpretation | Requirements use named actors, states, limits, or outcomes where they affect behavior. R13 relies on A2, and R11–R12 rely on A7–A8; those dependencies are visible rather than treated as confirmed facts. | Team review pending |
| DRY: no duplicated business need | R12 concerns retention after closure; R15 concerns exclusion from reports. They address different privacy controls. R07 describes status history, while R08 describes notification. | Team review pending |
| YAGNI: no speculative or unneeded scope | F1–F5 stay within the case-study scope. Rent, room allocation, spare-part purchasing, and contractor invoicing are listed out of scope. Assumptions are not presented as stakeholder-approved requirements. | Team review pending |
| Necessary and feasible | Each requirement supports a stated stakeholder need or constraint. The prototype demonstrates the intended interactions, but live authentication, email delivery, synchronization, and production data handling require implementation beyond this prototype. | Team review pending |
| Verifiable / testable | The catalogue gives a prototype trace for each R01–R15. R06, R08, and R14 include measurable timing targets; R12 and R15 have explicit privacy checks. | Prototype checks performed; team review pending |
| Stakeholder validation completed | A1–A8 are marked unvalidated in §4.3 and OQ-01–OQ-04 remain open in §4.4. No stakeholder approval is claimed in this draft. | Not completed |

## 7. Prototype traceability

The prototype is a discussion and demonstration artifact. Login, email delivery, network loss, historical request data, and performance measurements are simulated or local to the browser; they do not establish production behavior. Requirement statements and classifications below are the same as in §5.2.

| Requirement | Prototype location and demonstration |
|---|---|
| R01 | Resident → Report a problem. Choose a room or shared area, select a category, enter a description, and submit; the description counter stops at 1,000 characters. |
| R02 | Resident → Report a problem → confirmation. Submit a request and observe its new FMR reference; submit another to see a different reference. |
| R03 | Resident → Report a problem. Select Shared area → Laundry room → Appliance; the panel lists the matching open request before submission. |
| R04 | Head caretaker → Request queue → request detail. Set urgency on a request; switch to a resident or caretaker to see urgency without edit controls. |
| R05 | Head caretaker → Request queue → request detail. Select one caretaker or contractor and a date, then assign and schedule. |
| R06 | Caretaker → My jobs. Turn simulated network offline and update a job; reconnect and observe the queued update upload. This demonstrates a simulation, not production synchronization. |
| R07 | Resident → My requests → request detail. Observe current status and the dated status-history timeline. |
| R08 | Change a request status, then open its detail as the resident and inspect the simulated email entry and displayed delay. No email is delivered. |
| R09 | Resident → top-bar language switch. Select English or Deutsch and observe localized labels and statuses; future simulated email uses the resident's selected language. |
| R10 | Caretaker → My jobs → job detail. The Mark resolved action remains unavailable until a completion note is entered. |
| R11 | Resident → My requests → FMR-1004. Its resolved date is within seven days, so the reopen control is available. FMR-1005 is beyond the period and closes automatically. |
| R12 | Management → Reports → Data retention. FMR-0870 is shown with resident name and email removed. Its status-history attribution is shown as Resident after anonymization. |
| R13 | Management → Reports. Select a month and inspect resolved-within-target percentages for Urgent, Normal, and Low using the response targets stated in A2. |
| R14 | Management → Reports. Inspect the displayed generation time; run the stress check for twelve months of generated records and compare its duration with ten seconds. This is a prototype performance check on sample data. |
| R15 | Management → Reports. Inspect the urgency and building aggregates, then export the CSV; verify that names, contact details, and room numbers are absent. |

All 15 prototype traces were checked against the current prototype and the requirement catalogue. The feature-level trace and tags are also available in the prototype's Traceability page.

## 8. Constraints



There are a number of constraints that need to be addressed when developing and using the FixMyRoom system. These include:



### 8.1 Constraints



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



### 8.2 Summary of constraint and requirements


| Constraint | Related requirement | Type |
|---|---|---|
| Work in basements/ plant rooms | R06 | NFR |
| Secure handling of residents’ personal data | R12 | C |
| Residents’ personal data not included in management reporting | R15 | C |
| Restricted project budget | No relevant requirement at present | Project constraint |


These constraints should be addressed to ensure that the FixMyRoom system can be used in locations where caretakers operate, that it securely handles residents’ personal data and that the project is delivered within budgetary limits.

## 9. Unresolved decisions and risks

The following items remain assumptions or questions; this SRS does not treat them as stakeholder decisions. Statuses should be updated only after the named stakeholder confirms a decision.

### 9.1 Open decisions

| ID | Decision needed | Stakeholder(s) | Current status |
|---|---|---|---|
| A1 | Confirm urgency definitions and who sets urgency. | Mr. Dariusz Nowak | Unvalidated; see §4.3. |
| A2 | Confirm response-time targets and the calendar-day basis. | Ms. Sabine Kraus | Unvalidated; see §4.3. |
| A3 | Confirm English and German as the supported languages. | Mr. Kofi Mensah | Unvalidated; see §4.3. |
| A4 | Confirm account creation and resident email/password login. | Ms. Hanna Vogel | Unvalidated; see §4.3. |
| A5 | Confirm supported resident devices and caretaker connectivity needs. | Mr. Dariusz Nowak | Unvalidated; see §4.3. |
| A6 | Confirm contractor account scope and how contractors receive and report work. | Mr. Dariusz Nowak | Unvalidated; see §4.3. |
| A7 | Confirm the seven-day reopen period and automatic closure behavior. | Mr. Kofi Mensah | Unvalidated; see §4.3. |
| A8 | Confirm the 12-month retention period for resident names and contact details. | Ms. Hanna Vogel | Unvalidated; see §4.3. |
| OQ-01 | Decide whether room-entry requests and resident permission are handled in FixMyRoom. | Mr. Kofi Mensah; Mr. Dariusz Nowak | Open; see §4.4. |
| OQ-02 | Decide who handles urgent requests when staff are unavailable or outside working hours. | Mr. Dariusz Nowak | Open; see §4.4. |
| OQ-03 | Decide who pays for repairs. | Ms. Hanna Vogel | Open; see §4.4. |
| OQ-04 | Estimate expected monthly request volume. | Ms. Sabine Kraus | Open; see §4.4. |

### 9.2 Risks and follow-up

| Risk | Potential effect | Follow-up |
|---|---|---|
| Urgency definitions and response targets in A1–A2 are unvalidated. | Requests may be prioritized incorrectly, and management percentages may not reflect agreed service targets. | Confirm A1 with Mr. Nowak and A2 with Ms. Kraus before accepting the urgency rules or report results. |
| Authentication and contractor access in A4 and A6 are unvalidated; the prototype uses simulated roles. | A production system could expose resident requests or allow contractors to see work outside their assignments if access rules are not defined and implemented. | Agree account lifecycle and role permissions with Ms. Vogel and Mr. Nowak; security-test implementation before live resident data is used. |
| Connectivity and offline synchronization in A5 are unvalidated; the prototype uses a simulated offline switch and local storage. | Real updates could be delayed, duplicated, or conflict when devices reconnect. | Confirm devices and expected offline workflows with Mr. Nowak, then test synchronization and conflict handling in the deployed design. |
| Retention and reporting constraints in A8 are unvalidated. | The system may retain personal data for the wrong period or expose it in records or exports. | Confirm retention policy with Ms. Vogel and test anonymization and report exports before production use. |
| OQ-02 has no after-hours escalation decision. | An urgent issue could remain unassigned when normal staff are unavailable. | Agree an escalation owner and procedure with Mr. Nowak before operational rollout. |
| OQ-04 request volume is unknown; the R14 prototype check uses generated sample data. | Production report performance may differ from the prototype measurement. | Obtain an expected-volume estimate from Ms. Kraus and benchmark representative production-scale data. |
| OQ-01 and OQ-03 remain open. | Room access without consent or unclear repair responsibility could create privacy, safety, or cost disputes. | Resolve room-entry consent with Mr. Mensah and Mr. Nowak, and payment responsibility with Ms. Vogel before extending scope. |

## 10. Appendices

No appendices are included in this draft. Any stakeholder interview notes or prioritization evidence should be added here if required for the final submission.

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
- [ ] The team has reviewed and understands all SRS content; instructor-approved AI assistance is accurately recorded in `AI-USE.md`.
