# Software Requirements Specification — FixMyRoom

## Document control

| Field | Student entry |
|---|---|
| System | FixMyRoom |
| Client / organization | CampusLiving Berlin |
| Course / semester | Requirements Engineering — Winter 2026 |
| Version | 2.0 – Milestone 2 submission |
| Date | 11 December 2026 |
| Authors / reviewers | Authors: Youssef Ehab Ahmed Elhasheme; Abdelrahman Hesham Hussein Mohamed; Mohamed Amr Mohamed Ahmed Issa; Emad Ahmed Zakaria Abo-Deif Abdelnaeim; Yousssef Bahaa Elsayed Mostafa Aboelmaaty. The team members reviewed this document with each other. It has not yet been reviewed by any CampusLiving stakeholders. |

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

**F2 – Assign and schedule work:** Facilitates the head caretaker to prioritise and allocate requests to the correct caretaker or external contractor. By doing this, urgent issues can be dealt with more effectively (BG2).

**F3 – Track request status:** Enables students to analyse the progress of their requests. Students can therefore recognise whather their request is being addressed (BG3).

**F4 – Close requests:** Offers a mechanism to finalise requests. In addition, students can re-open requests where issues have not yet been resolved. This relates to both BG1 and BG3.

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

### 5.1 Feature catalogue

| Feature ID | Feature name | User/stakeholder value | Priority and rationale | Case-study source |
|---|---|---|---|---|
| F1 | Report a problem | Residents can report a problem in their room or a shared area from one place in the app, instead of sending an email or filling in a paper form. That way requests stop getting lost or reported twice. | High: nothing else in the system works without requests coming in, and this is where the "lost requests" problem starts. | Scope Hints (Reporting a problem) + Problem bullet 1 + BG1 |
| F2 | Assign and schedule work | The head caretaker sets how urgent each request is and hands it to a caretaker or contractor with a date, so the most urgent problems get handled first. | High: right now caretakers just get a printed list every morning with no priorities, which slows down urgent repairs. | Scope Hints (Assigning and scheduling work) + Problem bullet 3 + BG2 |
| F3 | Track request status | Residents can check what's happening with their request whenever they want, without having to chase the housing office. | High: residents currently have no idea whether anyone is working on their request, and BG3 says they should always know. | Scope Hints (Tracking request status) + Problem bullet 2 + BG3 |
| F4 | Close requests | A request is only finished once the work is written up as done and the resident has had a chance to say it isn't fixed. | Medium: important so requests don't vanish half-done, but it builds on F1–F3 being in place first. | Scope Hints (Closing requests) + BG1 + BG3 |
| F5 | Management reports | Ms. Kraus and the management board can see how quickly requests are actually being dealt with. | Medium: needed for BG4, but it depends on F1–F4 collecting data first, and residents don't use it day to day. | Scope Hints (Reports for management) + Problem bullet 4 + BG4 |
| F6 | Handle out-of-hours emergencies | Residents can report an urgent problem at night or at the weekend and know someone on call will get it, instead of it sitting until the next working day. | High: right now nobody picks up urgent problems outside the caretakers' working hours, so things like leaks get worse overnight (BG2). | First Question 2 + Problem bullet 1 + BG2 |

### 5.2 Requirement catalogue

R01 (FR, F1): The system shall let a logged-in resident submit a maintenance request with a location, a category picked from a fixed list, and a description of up to 1,000 characters.
- Priority: High
- Case-study trace: Problem bullet 1; BG1; Scope: Reporting a problem
- Prototype trace: Resident → Report a problem → request form (location choice, category list, description with 1,000-character counter)

R02 (FR, F1): The system shall give every submitted request a unique reference number and show it on the confirmation screen.
- Priority: High
- Case-study trace: Problem bullet 1 (requests get lost); BG1
- Prototype trace: Resident → Report a problem → confirmation screen showing the new FMR reference number

R03 (FR, F1): The system shall show the resident any open requests for the same shared area and category before they submit a new one for that area.
- Priority: Medium
- Case-study trace: Problem bullet 1 (reported several times); First Question 4; BG1
- Prototype trace: Resident → Report a problem (shared area selected) → "Already reported for this area" panel

R04 (FR, F2): The system shall allow only the head caretaker to set a request's urgency to Urgent, Normal or Low.
- Priority: High
- Case-study trace: BG2; First Question 1; Left Open: how urgency is decided
- Prototype trace: Head caretaker → Request queue → request detail → Urgent / Normal / Low buttons

R05 (FR, F2): The system shall let the head caretaker assign each request to exactly one caretaker or one external contractor, along with a scheduled date.
- Priority: High
- Case-study trace: Problem bullet 3; BG2; Scope: external contractors
- Prototype trace: Head caretaker → Request queue → request detail → assignee drop-down + date + "Assign & schedule" button

R06 (NFR, F2): The system shall save status updates a caretaker makes without a network connection and upload them within 60 seconds once the connection is back.
- Priority: Medium
- Case-study trace: Known Constraint: caretakers work in basements and plant rooms
- Prototype trace: Caretaker → My jobs → simulated network switch + "saved on this device" / upload banner

R07 (FR, F3): The system shall show residents the current status of each of their requests, plus the date and time of every earlier status change.
- Priority: High
- Case-study trace: Problem bullet 2; BG3
- Prototype trace: Resident → My requests → request detail → status history timeline

R08 (NFR, F3): The system shall email the resident within 5 minutes whenever the status of their request changes.
- Priority: High
- Case-study trace: Problem bullet 2 (remain unanswered for days); BG3
- Prototype trace: Resident → My requests → request detail → "E-mails sent to you" list (simulated)

R09 (NFR, F3): The system shall show request statuses and notifications in English or German, depending on the language the resident has chosen.
- Priority: Medium
- Case-study trace: Context: many international residents; Left Open: supported languages; BG3
- Prototype trace: Resident → top bar → English / Deutsch language switch

R10 (FR, F4): The system shall require the assigned caretaker or contractor to write a completion note before they can mark a request as Resolved.
- Priority: High
- Case-study trace: Scope: Closing requests; BG1
- Prototype trace: Caretaker or contractor → My jobs → job detail → completion note box + "Mark resolved" button

R11 (FR, F4): The system shall let the resident reopen a Resolved request within 7 days of it being marked Resolved.
- Priority: Medium
- Case-study trace: BG1; BG3
- Prototype trace: Resident → My requests → resolved request → reopen box with deadline

R12 (C, F4): The system shall anonymise the resident's name and contact details on a request 12 months after the request is Closed.
- Priority: High
- Case-study trace: Known Constraint: the system stores personal data about residents
- Prototype trace: Management → Reports → Data retention table

[deleted] R13 (FR, F5): The system shall produce a monthly report showing, for each urgency level, the percentage of requests resolved within the response-time target in A2.
- Priority: High
- Case-study trace: Problem bullet 4; BG4; BG2; First Question 6
- Prototype trace: Management → Reports → monthly report table (% within target per urgency)

[deleted] R14 (NFR, F5): The system shall generate the monthly management report within 10 seconds when it covers up to 12 months of request data.
- Priority: Low
- Case-study trace: BG4; Stakeholder: Ms. Kraus / management board
- Prototype trace: Management → Reports → "Generated in … ms" bar + stress test button

[deleted] R15 (C, F5): The system shall leave resident names, contact details and room numbers out of all management reports.
- Priority: High
- Case-study trace: Known Constraint: personal data; Stakeholder: management board
- Prototype trace: Management → Reports → report tables + "Export CSV" button

[new] R16 (FR, F6): The system shall automatically flag an Urgent request as out-of-hours when it comes in outside the caretakers' scheduled working hours.
- Priority: High
- Case-study trace: First Question 2; Left Open: how caretakers work today
- Prototype trace: Resident → Report a problem → out-of-hours notice after submit

[new] R17 (FR, F6): The system shall let the head caretaker set which caretaker is on call for each night and weekend.
- Priority: High
- Case-study trace: First Question 2; Stakeholder: Mr. Dariusz Nowak
- Prototype trace: Head caretaker → On-call rota → rota table

[new] R18 (NFR, F6): The system shall notify the on-call caretaker within 5 minutes of an out-of-hours Urgent request being submitted.
- Priority: High
- Case-study trace: BG2; Problem bullet 1
- Prototype trace: Caretaker → My jobs → emergency alert banner

[new] R19 (FR, F6): The system shall pass an out-of-hours Urgent request on to the head caretaker if the on-call caretaker hasn't acknowledged it within 30 minutes.
- Priority: Medium
- Case-study trace: BG2; OQ-02
- Prototype trace: Head caretaker → Request queue → "Escalated" badge

[new] R20 (FR, F6): The system shall display the expected response time to a resident who submits an out-of-hours Urgent request, and warn them to call emergency services for fire, gas, or flooding.
- Priority: Medium
- Case-study trace: BG3; First Question 2
- Prototype trace: Resident → Report a problem → out-of-hours notice after submit

## 6. Requirement rationale and validation

The reasons below are based on the problems and business goals described in the case study, and no stakeholder has approved them yet. The assumptions and open questions they rely on are listed in §4.3, §4.4 and §9.

### 6.1 Feature rationale

| Feature | Stakeholder need | Why it matters |
|---|---|---|
| F1 — Report a problem | Residents need one place to report problems in their room or in shared areas. Housing staff need every report to arrive complete and easy to identify. | High priority: every request starts here, and it stops reports from being lost or sent twice (BG1). |
| F2 — Assign and schedule work | The head caretaker needs to decide which requests come first and give each one to a caretaker or contractor with a date. | High priority: caretakers currently work from a printed list with no priorities, so urgent problems wait too long (BG2). |
| F3 — Track request status | Residents need to see whether their request was received and what has happened to it since. | High priority: residents currently have no idea whether anyone is working on their request (BG3). |
| F4 — Close requests | Caretakers and contractors need to record that a job is done. Residents need a short chance to say the problem is not fixed. | Medium priority: it makes sure requests are only closed when the work is really finished, but it builds on F1–F3 (BG1, BG3). |
[deleted]| F5 — Management reports | Housing staff and management need reports that show how well maintenance requests are handled. | Medium priority: the reports support the project’s goals, but depend on information collected through F1–F4. |
|  F6 — Handle out-of-hours emergencies |Residents can report an urgent problem at night or on the weekend and know someone on call will receive it instead of it waiting until the next working day. | High priority: Urgent issues such as leaks can worsen overnight when nobody picks them up outside the caretakers’ working hours. BG2. |

### 6.2 Requirement rationale

| Requirement | Need | Why it matters |
|---|---|---|
| R01 | Residents need to give enough detail about where the problem is and what it is for staff to act on it. | High priority: without a complete report, no one can start working on the problem (BG1). |
| R02 | Residents and staff need a reference number to find a request and talk about it. | High priority: a unique number makes it much harder for a request to get lost or mixed up (BG1). |
| R03 | Residents need to see if a problem in a shared area has already been reported. | Medium priority: it cuts down on duplicate reports, but residents can still report the problem if they need to (BG1). |
| R04 | The head caretaker needs to be the only person who decides how urgent a request is. | High priority: getting urgent problems fixed faster depends on clear priorities (BG2). The urgency levels and who sets them are based on assumption A1. |
| R05 | The head caretaker needs to give each job to one person or company and set a date for it. | High priority: when a job has a clear owner and date, it can be followed up and does not get forgotten (BG1, BG2). |
| R06 | Caretakers need to record their work in basements and plant rooms where there is little or no signal. | Medium priority: it matches the conditions caretakers actually work in. It depends on assumption A5, and the 60-second upload time still needs to be checked. |
| R07 | Residents need to see the current status of their request and when each change happened. | High priority: it answers the question residents keep asking, "is anyone working on this?" (BG3). |
| R08 | Residents need to be told quickly when something changes on their request. | High priority: an email within five minutes means residents no longer wait days for an update (BG3). |
| R09 | Residents need to read statuses and notifications in a language they understand. | Medium priority: many residents are international, so offering English and German helps them follow their requests (BG3). The language choice is based on assumption A3. |
| R10 | Caretakers and contractors need to write down what they did before they close a job. | High priority: the note shows what was done and gives residents something to check before the request is closed (BG1, BG3). |
| R11 | Residents need to report a repair that did not solve the problem. | Medium priority: residents can reopen a request within seven days. This time limit still needs confirmation. |
| R12 | Residents and housing staff need personal details removed after the agreed retention period. | High priority: this helps protect personal information. The proposed 12-month period still needs confirmation. |
[deleted]| R13 | Management needs a monthly report showing how often requests are resolved within the target time for each urgency level. | High priority: the report helps management review maintenance performance. The targets still need confirmation. |
[deleted]| R14 | Management needs reports that work with a year’s worth of requests. | Low priority: the prototype checks whether a report can be created within ten seconds. This is a test using sample data. |
[deleted]| R15 | Residents need their personal details kept out of management reports. | High priority: reports should not include residents’ names, contact details, or room numbers. |
R16 — High: The on-call caretaker needs urgent after-hours requests flagged so they can be identified and acted on promptly. This supports BG2 by preventing urgent problems from sitting unnoticed until the next working day.
R17 — High: The property manager needs to set the rota so the system knows which named person is responsible during each period. Named coverage makes responsibility clear and ensures each alert has someone to reach.
R18 — High: The on-call caretaker needs the alert within five minutes. A quick alert helps limit damage or danger from a problem such as a leak worsening while it goes unanswered.
R19 — Medium: The supervisor or property manager needs to know if the on-call person has not acknowledged the request within 30 minutes. Escalation makes a missed alert visible and gives someone else a chance to follow up.
R20 — Medium: The resident needs clear guidance on how to report an urgent after-hours problem and what to do while waiting for a response. That guidance helps them provide the information needed and take appropriate next steps.

### 6.3 PDRE review record

This is the team’s first review of the requirements using the Week 8 principles. The team should check that the course expects the same interpretation and update this table after its review.

| Check | Draft review | Status |
|---|---|---|
| SOLID principles | Each requirement describes one main system responsibility. The rules about who can set urgency, assign work, and mark work as resolved are stated in R04, R05, and R10. The team should confirm how SOLID applies to requirements. | Team review pending |
| KISS: clear and easy to understand | The requirements name the people involved and describe the expected result or limit. R16–R20 cover after-hours reporting, named rota coverage, alerts, escalation, and resident guidance. R20’s response-time target comes from A2, which remains unconfirmed and pending validation. | Team review pending |
| DRY: avoid repetition | R18 covers the initial alert within five minutes. R19 covers escalation if there is no acknowledgement after 30 minutes. These requirements address different steps in the same process; the team should confirm their responsibilities remain distinct. | Team review pending |
| YAGNI: include only needed features | F1–F4 and F6 stay within the case-study scope. Rent, room allocation, spare-parts purchasing, and contractor invoicing are outside the project. Assumptions are not treated as approved requirements. | Team review pending |
| Necessary and feasible | Each requirement supports a stated need or constraint. The prototype shows the intended interactions. Features such as real login, email, offline syncing, and production data handling would still need to be built. | Team review pending |
| Verifiable and testable | The catalogue covers 17 active requirements: R01–R12 and R16–R20. R06 and R08 have timing targets; R18 requires an alert within five minutes, and R19 requires escalation after thirty minutes without acknowledgement. R12 includes a personal-data check. | Prototype checks done; team review pending |
| Stakeholder validation | A1–A8 still need confirmation, and OQ-01–OQ-04 remain open. The draft does not claim stakeholder approval. | Not completed |
## 7. Prototype traceability

The prototype is for discussion and demonstration. Login, email delivery, network problems, request history, and performance results are simulated or limited to the browser. They do not show how a live system would work. The traces below link each requirement to a place in the prototype; the requirement wording and categories are the same as in §5.2.

| Requirement | Where to find it in the prototype |
|---|---|
| R01 | Resident → Report a problem: Choose a room or shared area, select a category, enter a description, and submit. The description is limited to 1,000 characters. |
| R02 | Resident → Report a problem → Confirmation: Submit a request and note its FMR reference. Submit another to see a different reference. |
| R03 | Resident → Report a problem: Choose Shared area → Laundry room → Appliance. The panel shows a matching open request before submission. |
| R04 | Head caretaker → Request queue → Request detail: Set urgency on a request. Switch to a resident or caretaker view to confirm the urgency is visible but cannot be changed there. |
| R05 | Head caretaker → Request queue → Request detail: Choose a caretaker or contractor and a date, then assign and schedule the request. |
| R06 | Caretaker → My jobs: Turn on the simulated offline mode and update a job. Reconnect to see the queued update upload. This is a simulation, not real offline syncing. |
| R07 | Resident → My requests → Request detail: View the current status and the dated history of status changes. |
| R08 | Change a request’s status, then open it in the resident view. Check the simulated email entry and displayed delay. No email is actually sent. |
| R09 | Resident → Language switch: Choose English or German and check the translated labels and statuses. Future simulated emails use the selected language. |
| R10 | Caretaker → My jobs → Job detail: The Mark resolved action is unavailable until a completion note is entered. |
| R11 | Resident → My requests → FMR-1004: The request was resolved within the past seven days, so the reopen control is available. FMR-1005 is outside the period and closes automatically. |
| R12 | Data retention → Reports → Data retention: FMR-0870 shows the resident’s name and email removed. After anonymization, the status history shows the actor as “Resident.” |
[deleted]| R13 | Management → Reports: Choose a month and view the percentage of requests resolved within the target time for each urgency level. The targets come from A2. |
[deleted]| R14 | Management → Reports: Check the displayed report generation time. Run the stress check using twelve months of generated sample records and compare the result with the ten-second target. |
[deleted]| R15 | Management → Reports: Review the urgency and building summaries, then export the CSV. Check that it contains no names, contact details, or room numbers. |

All 15 traces were checked against the current prototype and requirement catalogue. The prototype’s Traceability page also shows the feature links and tags.
- R16:Set the demo clock to Tonight 22:30 → as a resident, tick This is an emergency and submit the report → it appears in the head caretaker’s queue as Urgent + Out of hours.
R17: Open Out-of-hours as the head caretaker → assign a caretaker to each night shift and weekend day → the rota shows who is covering each shift.
- R18: Open the request’s alert in Out-of-hours → check the notification time against the five-minute limit.
- R19: Open On-call alerts as the on-call caretaker → acknowledge the request, or use “Demo: let 31 minutes pass” → if it isn’t acknowledged, it goes to the head caretaker’s queue with a banner.
- R20:Submit an after-hours emergency report as a resident → check the confirmation → it shows the expected response time (about 60 minutes; A2 still needs confirmation) and the 112 warning.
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

None of the items below has been decided by a stakeholder yet; they are still assumptions or open questions. Each status should only change once the named stakeholder has confirmed it.

### 9.1 Open decisions

| ID | Decision needed | Stakeholder(s) | Current status |
|---|---|---|---|
| A1 | Check whether the three urgency levels make sense and whether the head caretaker should be the one who sets them. | Mr. Dariusz Nowak | Unvalidated; see §4.3. |
| A2 | Agree on how long Urgent, Normal and Low requests may take, and whether the targets count calendar days. | Ms. Sabine Kraus | Unvalidated; see §4.3. |
| A3 | Check whether English and German are enough for the residents. | Mr. Kofi Mensah | Unvalidated; see §4.3. |
| A4 | Agree on how resident accounts are created and whether email and password is the right way to log in. | Ms. Hanna Vogel | Unvalidated; see §4.3. |
| A5 | Find out which devices residents and caretakers will use and where there is no mobile signal. | Mr. Dariusz Nowak | Unvalidated; see §4.3. |
| A6 | Decide what contractors can see in the system and how they get and report their jobs. | Mr. Dariusz Nowak | Unvalidated; see §4.3. |
| A7 | Check whether seven days is a fair time for residents to reopen a request before it closes automatically. | Mr. Kofi Mensah | Unvalidated; see §4.3. |
| A8 | Agree on how long resident names and contact details may be kept after a request is closed. | Ms. Hanna Vogel | Unvalidated; see §4.3. |
| OQ-01 | Decide whether entering a resident's room, and getting their permission, is handled in FixMyRoom. | Mr. Kofi Mensah; Mr. Dariusz Nowak | Open; see §4.4. |
| OQ-02 | Decide who deals with urgent requests outside working hours or when no staff are available. | Mr. Dariusz Nowak | Open; see §4.4. |
| OQ-03 | Decide who pays for each kind of repair. | Ms. Hanna Vogel | Open; see §4.4. |
| OQ-04 | Find out roughly how many requests come in each month. | Ms. Sabine Kraus | Open; see §4.4. |

### 9.2 Risks and follow-up

| Risk | What could happen | Follow-up |
|---|---|---|
| A1–A2 are not confirmed. | Urgent requests could be flagged using rules that have not been agreed, and residents could be given an unconfirmed response-time target. | Confirm urgency rules with Mr. Nowak and the response-time target with Ms. Kraus. |
| A4 and A6 are not confirmed, and the prototype uses simulated user roles. | Residents, caretakers, or contractors could see or change requests they should not have access to. | Agree on account setup and role permissions with Ms. Vogel and Mr. Nowak, then test access controls before using real resident data. |
| A5 is not confirmed, and offline syncing is only simulated. | Updates could be delayed, duplicated, or conflict when a device reconnects. | Confirm device and connectivity needs with Mr. Nowak, then test syncing and conflict handling. |
| A8 is not confirmed. | Personal details could be kept for too long or removed before the agreed retention period. | Confirm the retention period with Ms. Vogel, then check data removal and report handling. |
| OQ-02: F6 covers urgent after-hours requests, but rota coverage and escalation arrangements are undecided. | A shift could have no clear on-call person, or an unanswered request might not reach someone who can act. | Confirm shift coverage and who handles escalation with Mr. Nowak. |
| OQ-01 and OQ-03 remain undecided. | Residents and staff could disagree about room access, consent, or who pays for repairs. | Confirm room-entry rules with Mr. Mensah and Mr. Nowak, and repair-payment responsibility with Ms. Vogel, before adding these areas to the system. |

## 10. Appendices

There are no appendices for Milestone 1.

---

## Pre-submission count and quality check

- [x] Official Week 7 template headings and required sections have been followed.
- [x] Exactly five features are present: F1–F5.
- [x] Exactly fifteen requirements are present: R01–R15.
- [x] Every requirement has one unique ID, one classification (FR/NFR/C), and one feature assignment.
- [x] Every requirement traces to evidence in the assigned case description or a recorded stakeholder decision.
- [x] Every requirement traces to a real prototype screen/interaction/simulation.
- [x] Requirements are clear, necessary, feasible, verifiable, and non-duplicated.
- [x] Week 8 PDRE principles have been applied and reviewed.
- [x] Assumptions and open questions are visibly distinguished from confirmed facts.
- [x] The team has reviewed and understands all SRS content; instructor-approved AI assistance is accurately recorded in `AI-USE.md`.

