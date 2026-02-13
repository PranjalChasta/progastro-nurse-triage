# Nurse Triage Module — Feature Requirements Document
**Version:** 1.0  
**Date:** 2026-02-05  
**Status:** Draft — Pending Finalize

---

## 1. Context & Objective

### What the Client Wants
Extend Progastro.sln to include a comprehensive **Nurse Triage Module** enabling:
- Episode-based patient journey tracking from scheduling through discharge.
- Pre-exam nurse consultations via phone calls to collect anesthesiology and preparation information
- Exam day workflows with WHO-compliant safety checklists, monitoring, recovery (Recobro), and discharge (Alta)

### Current Pain Points
- No structured episode management — exams use only a string `Episode` field
- No pre-consultation workflow for nurse assessments
- Incomplete safety checklist compliance
- No standardized recovery scoring (Aldrete) or auto-discharge logic

**Evidence:** `USER: 2026-02-05` (Initial request), `CODE: Progastro.Data/Exam.cs` (Episode string field)

### Business Goals
- Standardize pre-exam patient assessment across all procedures
- Implement WHO Surgical Safety Checklist compliance (SIGN IN, TIME OUT, SIGN OUT)
- Track complete patient journey with audit trail
- Enable independent nurse and anesthesiologist validation workflows
- Auto-authorize discharge when Aldrete score ≥9 and checklist complete

**Evidence:** `USER: 2026-02-05 Q18,Q21`

---

## 2. Evidence Log (Files Reviewed)

### Screenshots (Legacy System - dotLogic)
- `1 - login and main menu.jpg` through `16 - histologia.jpg`
- Location: `dotlogic ecras/`

### SQL Schema Mockups
- `episodes_sql.sql` — Episode entity design
- `nursetriage_sql.sql` — Nurse consultation entity design
- Location: `dotlogic ecras/DbSchemaMockup/`

### Existing Progastro Code
- `Progastro.Data/Exam.cs`, `Patient.cs`, `Medicine.cs`, `Preparation.cs`
- `Progastro.Data/ExamChecklistsBefore.cs`, `ExamChecklistsAfter.cs`
- `Progastro.Data/ExamAnesthesiologyMonitoring.cs`

---

## 3. Tech Stack & Constraints

| Component | Technology | Evidence |
|-----------|------------|----------|
| Framework | .NET Framework 4.8 | `CODE: Progastro.Web.csproj` |
| Web | ASP.NET MVC 5 + Web API | `CODE: Progastro.Web.csproj` |
| ORM | Entity Framework 6.4.4 (Database First/EDMX) | `CODE: Progastro.Data/ProgastroEntityModel.edmx` |
| DI Container | Autofac | `CODE: Progastro.Web/App_Start/AutofacConfig.cs` |
| Migrations | FluentMigrator | `CODE: Progastro.Migrations/` |
| Frontend | jQuery + Bootstrap + Vue.js (partial) | `CODE: Progastro.Web/Scripts/` |

### Patterns to Follow
- Repository + Unit of Work (`IRepository<T>`, `IUnitOfWork`)
- ViewModels with manual mapping
- Enum-based validation errors
- EDMX Database First with T4 templates

**Evidence:** `CODE: Progastro.Data/IUnitOfWork.cs`, `CODE: Progastro.Data/Repositories/`

---

## 4. Glossary

| Term | Definition | Evidence |
|------|------------|----------|
| Episode | Patient journey from scheduling through discharge, spanning multiple days | `USER: 2026-02-05 Q1` |
| Consulta de Preparação | Nurse pre-exam phone consultation | `IMG: 1 - login and main menu.jpg` |
| Estado Enf / Estado Anest | Independent nursing/anesthesia validation statuses | `IMG: 4 - procedimentos no exame.jpg` |
| SIGN IN | Pre-procedure safety checklist (WHO) | `IMG: 6` |
| TIME OUT | Pause before procedure start (WHO) | `IMG: 9` |
| SIGN OUT | Post-procedure checklist (WHO) | `IMG: 10` |
| Recobro | Post-procedure recovery phase | `IMG: 11` |
| Alta | Patient discharge | `IMG: 12` |
| Aldrete Score | Recovery scoring system (0-10), discharge threshold ≥9 | `USER: Q20,Q21` |
| Mallampati | Airway assessment classification (I-IV) | `IMG: 5` |
| ASA Classification | Physical status classification (I-IV) | `IMG: 5` |
| Follow-up | Post-discharge phone call to check patient recovery | `IMG: 14, 14_1` |
| Resultados Histológicos | Histologic/pathology results from biopsies taken during exam | `IMG: 15` |
| Adenoma | Benign neoplastic polyp; key indicator for colorectal cancer screening | `IMG: 15` |
| Displasia | Dysplasia grading: DBG (Baixo Grau / Low-Grade), DAG (Alto Grau / High-Grade) | `IMG: 15` |

---

## 5. Observed User Journeys

### Journey 1: Pre-Exam Nurse Consultation
**Trigger:** Patient scheduled for endoscopy/colonoscopy procedure

**Happy Path:**
1. Nurse opens "Consultas de Preparação" list
2. Filters by date range, searches for patient
3. Clicks "Consulta" to open consultation form
4. Calls patient, records: weight, height, pathologies, medications, allergies, preparation compliance
5. Saves consultation (Status: Completa)
6. Validates consultation (Status: Validada)

**Exceptions:**
- Patient unreachable → Reschedule consultation
- Patient not fit for procedure → Flag for cancellation with reason

**Screens:** List (IMG: 2), Edit Form (IMG: 3)

**Evidence:** `IMG: 2, 3`, `USER: Q3-Q6,Q15`

---

### Journey 2: Exam Day — Anesthesia Workflow
**Trigger:** Patient arrives on exam day

**Happy Path:**
1. Anesthesiologist opens "Procedimentos no Exame" list
2. Clicks "Anestesia" button for patient
3. Completes tabs in order:
   - **AVALIAÇÃO PRÉ-SEDAÇÃO**: Mallampati, ASA, sedation plan, auscultation
   - **SIGN IN**: Identity/consent/equipment checklist
   - **DURANTE O PROCEDIMENTO**: Vital signs monitoring
4. Saves and validates (Estado Anest: Validado)

**Screens:** List (IMG: 4), Pre-sedation (IMG: 5), Sign In (IMG: 6), During Procedure (IMG: 7)

**Evidence:** `IMG: 4-7`, `USER: Q17,Q19`

---

### Journey 3: Exam Day — Nursing Workflow
**Trigger:** Patient arrives on exam day

**Happy Path:**
1. Nurse opens "Procedimentos no Exame" list
2. Clicks "Enfermagem" button for patient
3. Completes tabs in order:
   - **ANTES DO PROCEDIMENTO**: Pre-procedure checklist
   - **TIME OUT**: WHO safety checklist before starting
   - **SIGN OUT**: Post-procedure checklist
   - **RECOBRO**: Recovery monitoring with Aldrete scoring
   - **ALTA**: Discharge when Aldrete ≥9 + checklist complete
4. Saves and validates (Estado Enf: Validado)

**Screens:** Before Procedure (IMG: 8), Time Out (IMG: 9), Sign Out (IMG: 10), Recobro (IMG: 11), Alta (IMG: 12)

**Evidence:** `IMG: 8-12`, `USER: Q17,Q20,Q21`

---

### Journey 4: Post-Discharge — Follow-up & Histologic Results
**Trigger:** Patient discharged (Alta) from episode

**Happy Path:**
1. Patient is discharged → Episode moves to "Alta" status
2. System activates parallel post-discharge sub-states:
   - "Em Follow-up" — always activated
   - "Aguarda Histologia" — activated only if linked exams have biopsies (`ExamPathology.Histology == true`)
3. Nurse calls patient 24–72h post-discharge
4. Records follow-up data: complications, symptoms, satisfaction
5. Marks follow-up as complete
6. If biopsies exist: lab results arrive days/weeks later
7. Staff enters histologic classification per specimen (Normal, Adenoma subtypes, Carcinoma, etc.)
8. Marks histology as complete
9. When all applicable sub-states are complete → Episode transitions to "Fechado"

**Exceptions:**
- Patient unreachable for follow-up → Retry with log, mark as "Não Contactável" after N attempts
- Complications reported → Flag episode, generate alert for physician review
- Malignant histologic result → Flag for urgent clinical follow-up

**Screens:** Episode Associations page, Follow-up tab (IMG: 14, 14_1), Histologic Results tab (IMG: 15)

**Evidence:** `IMG: 13, 14, 14_1, 15`, `CODE: ExamPathology.cs`

---

## 6. Requirements Index

| ID | Title | Priority | Type | Depends On | Mockup |
|----|-------|----------|------|------------|--------|
| FR-001 | Episode Entity & Status Management | P0 | Data | — | N |
| FR-002 | Episode Status Workflow Engine | P0 | API/Logic | FR-001 | N |
| FR-003 | Episode Cancellation | P1 | API/Logic | FR-001 | N |
| FR-004 | Nurse Pre-Consultation Entity | P0 | Data | FR-001 | N |
| FR-005 | Nurse Consultation List Screen | P0 | UI | FR-004 | Y |
| FR-006 | Nurse Consultation Edit Form | P0 | UI | FR-004 | Y |
| FR-007 | Nurse Consultation Status Workflow | P0 | API/Logic | FR-004 | N |
| FR-008 | Patient Pathology Tracking | P0 | Data | FR-004 | N |
| FR-009 | Home Medication Tracking | P1 | Data/UI | FR-004 | Y |
| FR-010 | Suspending Medication Tracking | P1 | Data/UI | FR-004 | Y |
| FR-011 | Exam Procedures List Screen | P0 | UI | FR-001 | Y |
| FR-012 | Pre-Sedation Assessment Form | P0 | UI | FR-001 | Y |
| FR-013 | SIGN IN Checklist (Anesthesia) | P0 | UI/Data | FR-001 | Y |
| FR-014 | During Procedure Monitoring | P0 | UI/Data | FR-001 | Y |
| FR-015 | Pré-Procedimento (merged Sign-In + Before) | P0 | UI/Data | FR-001 | Y |
| FR-016 | TIME OUT Checklist (WHO) | P0 | UI/Data | FR-001 | Y |
| FR-017 | SIGN OUT Checklist | P0 | UI/Data | FR-001 | Y |
| FR-018 | Recovery (Recobro) Monitoring | P0 | UI/Data | FR-001 | Y |
| FR-019 | Aldrete Score Recording | P0 | Data/Logic | FR-018 | N |
| FR-020 | Discharge (Alta) Workflow | P0 | UI/Logic | FR-018, FR-019 | Y |
| FR-021 | Independent Validation Statuses | P0 | Data/Logic | FR-001 | N |
| FR-022 | Episode-Exam-Appointment Linking | P1 | Data | FR-001 | N |
| FR-023 | Post-Discharge Follow-up Call | P1 | Data/UI | FR-020 | Y |
| FR-024 | Histologic Results Tracking | P1 | Data/UI | FR-001, FR-022 | Y |

---

## 7. Detailed Requirements

---

### FR-001 — Episode Entity & Status Management

**Observed Description**  
Create a new Episode entity to track patient journeys from scheduling through discharge. Episodes group related appointments and exams for a single patient visit.

**Origin**
- Requested by client for new triage workflow
- `USER: 2026-02-05 Q1` — Episode = patient journey spanning multiple days
- `CODE: episodes_sql.sql` — Schema mockup provided

**Scope**
- Includes: Episode table, EpisodeStatus lookup, EpisodeStatusHistory audit trail
- Excludes: Migration of existing `Exam.Episode` string data (`USER: Q22`)

**Business Rules (Evidence Only)**
- Episodes are generated internally with optional external HIS/ERP reference (`USER: Q2`)
- Episode links to exactly one Patient (`USER: Q23`)
- Episode can have multiple Appointments and Exams via junction tables

**Functional Behavior (Evidence Only)**
- MUST: Create Episode with initial status "Agendado"
- MUST: Store PatientId as FK to existing Progastro Patient
- MUST: Support ExternalEpisodeId for HIS/ERP integration
- SHOULD: Track status history with timestamps and user

**Data (Evidence Only)**

**Episode Table:**
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| EpisodeId | BIGINT | PK | Auto-increment |
| PatientId | INT | Yes | FK to Patient |
| EpisodeStatusId | BIGINT | Yes | FK to EpisodeStatus |
| Closed | BIT | Yes | Default 0 |
| StartDateTime | DATETIME2 | No | Episode start |
| ReferencedBy | NVARCHAR(255) | No | Referral source |
| Provinience | NVARCHAR(255) | No | Origin |
| ExecutingEntityId | NVARCHAR(100) | No | External entity |
| ExternalEpisodeId | NVARCHAR(100) | No | HIS/ERP reference |

**EpisodeStatus Lookup (Updated — merged Sign-In + Check list Before into Pré-Procedimento):**
| EpisodeStatusId | Status | Order | EpisodePhase |
|-----------------|--------|-------|--------------|
| 1 | Agendado | 1 | Pre-Exam |
| 2 | Em Consulta Pré | 2 | Pre-Exam |
| 3 | Validado | 3 | Pre-Exam |
| 4 | Avaliação Pre-Sedação | 4 | Exam Day |
| 5 | Pré-Procedimento | 5 | Exam Day |
| 6 | Em Procedimento | 6 | Exam Day |
| 7 | Time Out | 7 | Exam Day |
| 8 | Sign-out | 8 | Exam Day |
| 9 | Recobro | 9 | Post-Exam |
| 10 | Alta | 10 | Post-Exam |
| 11 | Em Follow-up | 11 | Post-Discharge |
| 12 | Aguarda Histologia | 12 | Post-Discharge |
| 13 | Fechado | 13 | Closed |
| 99 | Cancelado | 99 | Cancelled |

> **Note on Post-Discharge Parallel Sub-States:**  
> Statuses 11 ("Em Follow-up") and 12 ("Aguarda Histologia") are **parallel sub-states** that activate independently after Alta (10). "Em Follow-up" always activates. "Aguarda Histologia" only activates if any linked exam has biopsies (`ExamPathology.Histology == true`). The episode transitions to "Fechado" (13) only when ALL applicable sub-states are complete. See FR-023 and FR-024 for details.

**Evidence:** `CODE: episodes_sql.sql`, `USER: Q13`

**Acceptance Criteria**
```gherkin
Given a new patient appointment is created
When the Episode is initialized
Then EpisodeStatusId = 1 (Agendado)
And StartDateTime is set to current timestamp
And PatientId references existing Patient

Given an Episode exists
When the status changes
Then a record is added to EpisodeStatusHistory
And ChangedBy and ChangedByDate are recorded
```

**Dependencies**
- Existing `Patient` entity (FK reference)
- FluentMigrator for database changes

**Evidence**
- CODE: `episodes_sql.sql#L12-L140`
- USER: `2026-02-05 Q1,Q2,Q13,Q22`

**UX Handoff**
- Mockup(s) required: No (backend entity)
- Episode status displayed in list screens (FR-005, FR-011)

---

### FR-002 — Episode Status Workflow Engine

**Observed Description**  
Implement a workflow engine that enforces valid status transitions for Episodes and tracks history.

**Origin**
- Required to enforce the confirmed workflow sequence
- `USER: Q13` — Full workflow defined

**Scope**
- Includes: Status transition validation, history recording
- Excludes: UI for manual status override (admin only)

**Business Rules (Evidence Only)**
- Status transitions must follow the defined order (see FR-001)
- Backward transitions not allowed except to "Cancelado"
- Any status can transition to "Cancelado" with reason
- **Post-Discharge Parallel States (NEW):**
  - After "Alta" (10) → automatically activate "Em Follow-up" (11)
  - After "Alta" (10) → if any linked exam has `ExamPathology.Histology == true`, also activate "Aguarda Histologia" (12)
  - "Fechado" (13) requires: FollowupStatus == Complete AND (HasBiopsies == false OR HistologyStatus == Complete)
  - Both sub-states can be completed independently and in any order

**Functional Behavior (Evidence Only)**
- MUST: Validate transition is allowed before updating status
- MUST: Record all transitions in EpisodeStatusHistory
- MUST: Allow cancellation from any status with mandatory reason
- MUST: Activate parallel post-discharge sub-states after Alta
- MUST: Check all sub-state completion before allowing transition to Fechado
- SHOULD: Provide method to get allowed next statuses

**Acceptance Criteria**
```gherkin
Given an Episode in status "Validado" (3)
When attempting to transition to "Avaliação Pre-Sedação" (4)
Then the transition succeeds
And EpisodeStatusHistory records the change

Given an Episode in status "Validado" (3)
When attempting to transition to "Agendado" (1)
Then the transition fails with validation error
And status remains unchanged

Given an Episode in any status
When attempting to transition to "Cancelado" (99)
Then the transition succeeds if CancellationReason is provided
And the transition fails if CancellationReason is empty
```

**Evidence**
- USER: `2026-02-05 Q13,Q14`

**UX Handoff**
- Mockup(s) required: No

---

### FR-003 — Episode Cancellation

**Observed Description**  
Allow Episodes to be cancelled at any stage with a mandatory reason.

**Origin**
- `USER: Q14` — Can be cancelled at any stage with reason

**Scope**
- Includes: Cancellation status, reason field, audit
- Excludes: Automatic notifications (future scope)

**Business Rules (Evidence Only)**
- Cancellation reason is mandatory
- Cancelled Episodes cannot be reopened (create new Episode instead)

**Data (Evidence Only)**
- Add `CancellationReason NVARCHAR(MAX)` to Episode or store in history

**Acceptance Criteria**
```gherkin
Given an Episode in status "Em Procedimento"
When nurse cancels with reason "Patient refused procedure"
Then EpisodeStatusId = 99 (Cancelado)
And CancellationReason is stored
And EpisodeStatusHistory records the cancellation
```

**Evidence**
- USER: `2026-02-05 Q14`

---

### FR-004 — Nurse Pre-Consultation Entity

**Observed Description**  
Create entity to store nurse phone consultations conducted days before procedures.

**Origin**
- `USER: Q3-Q6` — Consultation details defined
- `CODE: nursetriage_sql.sql` — Schema mockup

**Scope**
- Includes: Main consultation entity, pathology flags with notes, linking to Episode
- Excludes: Scheduling integration with external calendar (TBD)

**Business Rules (Evidence Only)**
- One consultation per Episode (or per appointment within Episode)
- Consultation can flag Episode for cancellation/rescheduling
- Links to existing Progastro Patient via PatientId

**Data (Evidence Only)**

**NurseTrialConsultation Table:**
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| NurseTrialConsultationId | BIGINT | PK | Auto-increment |
| PatientId | INT | Yes | FK to Patient |
| EpisodeId | BIGINT | Yes | FK to Episode |
| Status | NVARCHAR(50) | Yes | Workflow status |
| ScheduledDateTime | DATETIME2 | No | Scheduled time |
| StartDateTime | DATETIME2 | No | Actual start |
| EndDateTime | DATETIME2 | No | Actual end |
| Closed | BIT | Yes | Default 0 |
| CreatedBy | INT | No | FK to User |
| PerformedBy | INT | No | Nurse FK |
| ReviewedById | INT | No | Reviewing user |
| Weight | DECIMAL(10,2) | No | kg |
| Height | DECIMAL(10,2) | No | cm |
| IMC | DECIMAL(10,2) | No | Calculated BMI |
| BowelHabits | NVARCHAR(500) | No | |
| DietDays | NVARCHAR(500) | No | |
| ConsultationNotes | NVARCHAR(MAX) | No | General notes |
| IsSmoker | BIT | No | Default 0 |
| FlagForCancellation | BIT | No | Default 0 |
| CancellationReason | NVARCHAR(MAX) | No | If flagged |

**Evidence:** `CODE: nursetriage_sql.sql#L39-L68`, `USER: Q4,Q5,Q6,Q23`

**Acceptance Criteria**
```gherkin
Given a patient with scheduled procedure
When nurse creates consultation
Then NurseTrialConsultation links to Episode and Patient
And Status = "Pendente"

Given nurse completes consultation
When FlagForCancellation = true
Then CancellationReason is required
And Episode can be transitioned to review
```

**Evidence**
- CODE: `nursetriage_sql.sql`
- USER: `2026-02-05 Q3-Q6,Q15,Q16,Q23`

---

### FR-005 — Nurse Consultation List Screen

**Observed Description**  
List screen showing scheduled nurse consultations with filtering and search.

**Origin**
- `IMG: 2 - consultas de preparacao. pesquisa.jpg`

**Scope**
- Includes: List with filters, pagination, "Consulta" action button
- Excludes: Bulk operations

**UI/UX (Evidence Only)**
- **Screens involved:** Consultas Preparação (List)
- **Components:** Data grid, date range filter, text search, action button
- **Visible states:**
  - Loading: TBD
  - Empty: TBD
  - Error: TBD
- **Filters observed:**
  - Desde (date from)
  - Até (date to)
  - Nome (patient name)
  - Nº Processo (process number)
- **Columns observed:**
  - Data (date)
  - Nome (patient name)
  - Data Nasc. (birth date)
  - Num. Processo (process number)
  - Estado (status)
  - Action: "Consulta" button (blue)
- **Copy (exact):** "Consultas Preparação", "Q Pesquisa"

**Evidence:** `IMG: 2`

**Acceptance Criteria**
```gherkin
Given nurse opens Consultas de Preparação
When page loads
Then list shows consultations for current date range
And can filter by date range, name, process number

Given consultation in list
When nurse clicks "Consulta" button
Then consultation edit form opens (FR-006)
```

**UX Handoff**
- Mockup(s) required: Yes
- Must-include elements: Date range filters, search box, sortable columns, status badges, Consulta button
- Observed interactions: Filter on change, sort on column click, open form on button click
- Exact copy: "Consultas Preparação", "Desde", "Até", "Nome", "Nº Processo", "Q Pesquisa"

---

### FR-006 — Nurse Consultation Edit Form

**Observed Description**  
Form for nurses to record consultation details including patient assessment, pathologies, and medications.

**Origin**
- `IMG: 3 - edicao consulta de enfermagem.jpg`
- `USER: Q4,Q5,Q16`

**Scope**
- Includes: All fields from NurseTrialConsultation, pathology sections, medication grids
- Excludes: Document attachments (observed but scope TBD)

**UI/UX (Evidence Only)**
- **Screens involved:** Consultation Edit Form
- **Components:** Form sections, toggle switches, text areas, grids for medications
- **Sections observed:**
  - Patient header (Name, DOB, Process #, Exam Date, Exam Time, Exam Type)
  - Physical measurements (Weight, Height, IMC auto-calculated)
  - Pathology flags with notes (Cardiac, Respiratory, Endocrine, Renal, Liver, Past Surgeries)
  - Smoker flag
  - Home medications grid
  - Medications to suspend grid
  - Bowel habits, Diet days
  - Consultation notes
  - Flag for cancellation with reason
- **Actions:** Gravar (Save), Validar (Validate)
- **Side panel:** "Documentos Anexos" with "Adicionar" button

**Evidence:** `IMG: 3`, `USER: Q4,Q5,Q16`

**Acceptance Criteria**
```gherkin
Given nurse opens consultation form
When editing pathology (e.g., HasCardiacPathology = true)
Then corresponding notes field (CardiacPathologyNotes) is enabled

Given consultation data entered
When nurse clicks "Gravar"
Then data is saved and Status remains current

Given consultation complete
When nurse clicks "Validar"
Then Status changes to "Validada"
And consultation is read-only
```

**UX Handoff**
- Mockup(s) required: Yes
- Must-include elements: Patient header, measurements section, pathology toggles with notes, medication grids, action buttons
- Exact copy: "Gravar", "Validar", "Documentos Anexos", "Adicionar"
- TBD items: Document attachment functionality scope

---

### FR-007 — Nurse Consultation Status Workflow

**Observed Description**  
Workflow statuses for nurse consultations: Pendente → Em Curso → Completa → Validada

**Origin**
- `USER: Q15`

**Business Rules (Evidence Only)**
- Pendente: Initial state, consultation scheduled
- Em Curso: Nurse has started the call
- Completa: Nurse has finished entering data
- Validada: Consultation reviewed and approved

**Acceptance Criteria**
```gherkin
Given consultation in "Pendente"
When nurse starts editing
Then Status can transition to "Em Curso"

Given consultation in "Completa"
When nurse clicks "Validar"
Then Status = "Validada"
And consultation becomes read-only
```

**Evidence**
- USER: `2026-02-05 Q15`

---

### FR-008 — Patient Pathology Tracking

**Observed Description**  
Track patient pathologies with boolean flags and detailed notes for each category.

**Origin**
- `USER: Q16` — Need text fields for each pathology information
- `CODE: nursetriage_sql.sql` — Has*Pathology fields

**Data (Evidence Only)**

| Flag Field | Notes Field | Category |
|------------|-------------|----------|
| HasCardiacPathology | CardiacPathologyNotes | Cardiac |
| HasRespiratoryPathology | RespiratoryPathologyNotes | Respiratory |
| HasEndocrinePathology | EndocrinePathologyNotes | Endocrine |
| HasRenalPathology | RenalPathologyNotes | Renal |
| HasLiverPathology | LiverPathologyNotes | Liver |
| HasPastSurgeries | PastSurgeriesNotes | Surgeries |
| IsSmoker | (no notes) | Lifestyle |

**Evidence:** `CODE: nursetriage_sql.sql`, `USER: Q16`

---

### FR-009 — Home Medication Tracking

**Observed Description**  
Track patient's current home medications during pre-consultation.

**Origin**
- `CODE: nursetriage_sql.sql` — NurseTrialHomeMedication table

**Data (Evidence Only)**

**NurseTrialHomeMedication Table:**
| Field | Type | Notes |
|-------|------|-------|
| Id | BIGINT | PK |
| NurseTrialConsultationId | BIGINT | FK |
| MedicationId | INT | FK to Medicine |
| MedicationQuantity | INT | Dosage quantity |
| MeasureUnit | NVARCHAR(100) | Unit |
| Notes | NVARCHAR(MAX) | Additional notes |

**Evidence:** `CODE: nursetriage_sql.sql#L114-L125`

**UX Handoff**
- Mockup(s) required: Yes (as part of FR-006 form)
- Grid with: Medication (lookup), Quantity, Unit, Notes

---

### FR-010 — Suspending Medication Tracking

**Observed Description**  
Track medications patient must suspend before procedure with timing.

**Origin**
- `CODE: nursetriage_sql.sql` — NurseTrialSuspendingMedication table

**Data (Evidence Only)**

**NurseTrialSuspendingMedication Table:**
| Field | Type | Notes |
|-------|------|-------|
| Id | BIGINT | PK |
| NurseTrialConsultationId | BIGINT | FK |
| MedicationId | INT | FK to Medicine |
| StopingTime | TIME | When to stop |

**Evidence:** `CODE: nursetriage_sql.sql#L87-L96`

**UX Handoff**
- Mockup(s) required: Yes (as part of FR-006 form)
- Grid with: Medication (lookup), Stop Time

---

### FR-011 — Exam Procedures List Screen

**Observed Description**  
List screen showing patients on exam day with independent nursing and anesthesia statuses.

**Origin**
- `IMG: 4 - procedimentos no exame. pesquisa.jpg`

**UI/UX (Evidence Only)**
- **Filters:** Same as FR-005 (Desde, Até, Nome, Nº Processo)
- **Columns observed:**
  - Data/Hora (date/time)
  - Nome (patient name)
  - Data Nasc. (birth date)
  - Num. Processo (process number)
  - Estado Enf (nursing status)
  - Estado Anest (anesthesia status)
  - Procedimentos: "Enfermagem" button, "Anestesia" button
- **Copy (exact):** "Procedimentos no Exame"

**Evidence:** `IMG: 4`, `USER: Q17`

**Acceptance Criteria**
```gherkin
Given exam day patient list
When displaying a row
Then Estado Enf and Estado Anest show independently
And both can be "Validado" independently

Given patient row
When nurse clicks "Enfermagem"
Then nursing workflow opens (FR-015 through FR-020)

Given patient row
When anesthesiologist clicks "Anestesia"
Then anesthesia workflow opens (FR-012 through FR-014)
```

**UX Handoff**
- Mockup(s) required: Yes
- Must-include elements: Two status columns, two action buttons per row
- Exact copy: "Procedimentos no Exame", "Estado Enf", "Estado Anest", "Enfermagem", "Anestesia"

---

### FR-012 — Pre-Sedation Assessment Form

**Observed Description**  
Anesthesiologist assessment form with Mallampati classification, ASA score, and sedation plan.

**Origin**
- `IMG: 5 - procedimentos exame anestesia. avaliacao pre sedacao.jpg`

**UI/UX (Evidence Only)**
- **Tab name:** AVALIAÇÃO PRÉ-SEDAÇÃO
- **Fields observed:**
  - Auscultação Cardíaca (text)
  - Auscultação Pulmonar (text)
  - Via aérea Mallampati (visual selector I-IV with throat images)
  - Classificação ASA (radio: I, II, III, IV)
  - Plano Sedação (radio: Ligeira, Sedação Moderada, Sedação Profunda, Anestesia Geral)
  - Observações (textarea)
  - Diagnóstico (textarea)
- **Patient header:** Name, Age, DOB, Sex, Process #, Exam Date, Exam Time, Exam Type
- **Actions:** Gravar, Validar
- **Side panel:** Documentos Anexos

**Evidence:** `IMG: 5`

**UX Handoff**
- Mockup(s) required: Yes
- Must-include elements: Mallampati visual selector (4 throat images), ASA radio group, Sedation plan radio group
- Exact copy: "AVALIAÇÃO PRÉ-SEDAÇÃO", "Auscultação Cardíaca", "Auscultação Pulmonar", "Via aérea Mallampati", "Classificação ASA", "Plano Sedação", "Ligeira", "Sedação Moderada", "Sedação Profunda", "Anestesia Geral", "Observações", "Diagnóstico"

---

### FR-013 — SIGN IN Checklist (Anesthesia)

**Observed Description**  
WHO-style safety checklist completed before procedure begins.

**Origin**
- `IMG: 6 - procedimentos exame anestesia. sign in.jpg`
- `USER: Q18` — WHO Surgical Safety Checklist style

**UI/UX (Evidence Only)**
- **Tab name:** SIGN IN
- **Section header:** "Na Presença do Enfermeiro e do Médico:"
- **Checklist items:**
  | Item | Options |
  |------|---------|
  | O doente confirma a sua identidade, o local e o procedimento | Sim / Não / NA |
  | O doente deu o consentimento | Sim / Não / NA |
  | O equipamento foi verificado | Sim / Não |
  | Via aérea difícil ou risco de aspiração | Sim / Não |

**Evidence:** `IMG: 6`, `USER: Q18`

**UX Handoff**
- Mockup(s) required: Yes
- Must-include elements: Radio button groups for each item (Sim/Não/NA pattern)
- Exact copy: See checklist items above

---

### FR-014 — During Procedure Monitoring

**Observed Description**  
Vital signs recording during procedure by anesthesiologist.

**Origin**
- `IMG: 7 - procedimentos exame anestesia. durante procedimento.jpg`
- `USER: Q19` — Manual entry at key moments
- `CODE: ExamAnesthesiologyMonitoring.cs` — Existing pattern

**UI/UX (Evidence Only)**
- **Tab name:** DURANTE O PROCEDIMENTO
- **Follows existing pattern** from ExamAnesthesiologyMonitoring

**Data (Evidence Only)**
- Uses existing `ExamAnesthesiologyMonitoring` entity pattern:
  - TA (Blood Pressure)
  - FC (Heart Rate)
  - SAT (Oxygen Saturation)
  - ETCO2 (Carbon Dioxide)
  - Hora (Time)
  - Notes

**Evidence:** `IMG: 7`, `CODE: ExamAnesthesiologyMonitoring.cs`, `USER: Q19`

---

### FR-015 — Pré-Procedimento (Nursing — merged Sign-In + Before Procedure)

**Observed Description**  
Unified pre-procedure tab combining patient verification (formerly Sign-In) with the nursing checklist, vital signs, anticoagulation details, and medication administration. This single tab replaces the previous separate Sign-In and Pré-Procedimento tabs.

**Origin**
- `IMG: 8 - procedimentos exame enfermagem. antes do procedimento.jpg` (primary source for all items)
- Note: Items from `ExamChecklistsBefore.cs` were intentionally discarded; only items visible in IMG: 8 are used.

**UI/UX (Evidence Only)**
- **Tab name:** PRÉ-PROCEDIMENTO
- **Layout:** Two-column (8/4 grid). Left: checklist + anticoagulation + therapeutics + notes. Right: vital signs + documents.
- **Note:** "Antecedentes Pessoais" from IMG: 8 excluded (already covered in Consulta Pré-Exame tab).

#### A. Verification Checklist (Sim / Não / NA)

| # | Portuguese Text | English | Options |
|---|-----------------|---------|--------|
| 1 | Jejum | Fasting | Sim / Não / NA |
| 2 | Preparação Pré-Exame | Pre-Exam Preparation | Sim / Não / NA |
| 3 | Retiradas Próteses | Prostheses Removed | Sim / Não / NA |
| 4 | Antecedentes Anestésicos | Anesthetic History | Sim / Não / NA |
| 5 | Complicações Anestésicas | Anesthetic Complications | Sim / Não / NA |
| 6 | Alergias | Allergies | Sim / Não / NA + Notes |
| 7 | Medidas universais prevenção queda | Universal Fall Prevention Measures | Sim / Não / NA |

#### B. Terapêutica do Domicílio
- Sim / Não radio + free-text detail textarea

#### C. Anticoagulação (table)

| Row | Fields |
|-----|--------|
| Anti-agregantes | S/N, Medicamento, Dosagem (mg), Última Admin. |
| Anticoagulação Oral | S/N, Medicamento, Dosagem (mg), Última Admin. |
| Enoxaparina | S/N, Medicamento, Dosagem (mg), Última Admin. |
| Outro | S/N, Medicamento, Dosagem (mg), Última Admin. |

#### D. Terapêutica (administered medications table)
- Columns: Data/Hora, Medicamento, Dose, Via, Hora Prescrição, Médico Nº Mec., Hora Admin., Enfermeiro Nº Mec.
- Dynamic rows (add/remove)

#### E. Additional Fields
- **Acesso Venoso** — text input (e.g., "MSD")
- **Acompanhado por** — text input (e.g., "Irmã")
- **Observações Enfermagem** — free-text textarea

#### F. Sidebar — Sinais Vitais
- Vital-card grid: PA (Sistólica/Diastólica), FC, SpO₂, Temp., O₂, Glicemia, Dor (0-10), Dor Localização
- Timeline display of recorded entries + new-entry form

#### G. Sidebar — Documentos Anexos
- File upload area

**Evidence:** `IMG: 8`, `USER: explicit decision to use IMG items only`

**UX Handoff**
- Mockup(s): `nurse-workflow.html` (tab "Pré-Procedimento"), `checklist-before.html` (standalone mobile view)
- Must-include elements: V/NV/NA toggle buttons, anticoagulation table with medication details, vital-card grid, therapeutics table
- Exact copy: See sections A–G above

---

### FR-016 — TIME OUT Checklist (WHO)

**Observed Description**  
WHO-mandated pause before procedure starts to verify critical information.

**Origin**
- `IMG: 9 - procedimentos exame enfermagem. time out.jpg`
- `USER: Q18` — WHO Surgical Safety Checklist

**UI/UX (Evidence Only)**
- **Tab name:** TIME OUT
- **Section header:** "Na Presença do Enfermeiro e do Médico:"
- **Checklist items:**
  | Item | Options |
  |------|---------|
  | Confirmar os elementos da equipa, seus nomes e funções | Sim / Não |
  | Confirmar o nome do doente, o procedimento e o local/via de acesso | Sim / Não |
  | O médico enuncia em voz alta quais os passos críticos ou fora da rotina | Sim / Não / NA |
  | O médico enuncia em voz alta se existem preocupações específicas com o doente | Sim / Não / NA |
  | O enfermeiro enuncia em voz alta se existem problemas com equipamentos/dispositivos | Sim / Não / NA |
  | Os MCDTs essenciais para a realização do exame estão disponíveis | Sim / Não |

**Evidence:** `IMG: 9`, `USER: Q18`

**UX Handoff**
- Mockup(s) required: Yes
- Must-include elements: Radio button groups (Sim/Não/NA pattern)
- Exact copy: See checklist items above

---

### FR-017 — SIGN OUT Checklist

**Observed Description**  
Post-procedure WHO-style checklist confirming procedure completion and specimen handling.

**Origin**
- `IMG: 10 - procedimentos exame enfermagem. sign out.jpg`
- `CODE: ExamChecklistsAfter.cs` — Existing post-exam checklist pattern
- `USER: Q18` — WHO Surgical Safety Checklist

**UI/UX (Evidence Only)**
- **Tab name:** SIGN OUT
- **Section header:** "Na Presença do Enfermeiro e do Médico:"
- **Checklist items (WHO SIGN OUT + ExamChecklistsAfter.cs):**

| # | Portuguese Text | English | Options |
|---|-----------------|---------|--------|
| 1 | O enfermeiro confirma verbalmente o nome do procedimento realizado | Nurse confirms procedure name | Sim / Não |
| 2 | Contagem de instrumentos, esponjas e agulhas | Instrument/sponge/needle count | Sim / Não / NA |
| 3 | Etiquetagem Produtos Biológicos | Biological Products Labeling | V / NV / NA + Notes |
| 4 | Requisição Produtos Biológicos | Biological Products Requisition | V / NV / NA + Notes |
| 5 | Relatório Exame | Exam Report | V / NV / NA + Notes |
| 6 | Complicações Exame | Exam Complications | V / NV / NA + Notes |
| 7 | Problemas Equipamento Endoscópico | Endoscopic Equipment Problems | V / NV / NA + Notes |
| 8 | Recomendações Pós Alta | Post-Discharge Recommendations | V / NV / NA + Notes |
| 9 | Marcação Consulta | Appointment Scheduling | V / NV / NA + Notes |
| 10 | Notas Finais | Final Notes | Free text |

**Evidence:** `IMG: 10`, `CODE: ExamChecklistsAfter.cs`, `USER: Q18`

**UX Handoff**
- Mockup(s) required: Yes
- Must-include elements: WHO confirmation items + Progastro V/NV/NA pattern with notes
- Exact copy: See checklist items above

---

### FR-018 — Recovery (Recobro) Monitoring

**Observed Description**  
Post-procedure recovery monitoring with vital signs and Aldrete scoring. Layout uses clickable option cards for score selection, color-coded vitals timeline, and discharge readiness indicators.

**Origin**
- `IMG: 11 - procedimentos exame enfermagem. recobro.jpg`
- `USER: Q20,Q21` — Aldrete score with ≥9 threshold
- `CODE: ExamAnesthesiologyMonitoring.cs` — Vital signs pattern
- Mockup: `nurse-workflow.html` tab "Recobro" (layout matches `recovery.html`)

**UI/UX (Evidence Only)**
- **Tab name:** RECOBRO
- **Layout:** Two-column (8/4 grid)

**Left Column (8/12):**

1. **Aldrete Score Card** — 5 `.aldrete-item` criteria, each with:
   - `.aldrete-item-header` showing criterion name
   - `.aldrete-item-options` containing 3 clickable `.aldrete-option` cards (score 0, 1, 2)
   - Selected option gets `.selected` class with purple score circle (`.score-value`)
   - Score descriptions shown inside each option card

**Aldrete Score Components (0-2 points each, Total 0-10):**

| # | Portuguese | English | Score 0 | Score 1 | Score 2 |
|---|------------|---------|---------|---------|--------|
| 1 | Atividade Motora | Motor Activity | Sem movimento | Move 2 membros | Move 4 membros |
| 2 | Respiração | Respiration | Apneia | Dispneia/superficial | Resp. profunda/tosse |
| 3 | Circulação | Circulation | PA ±50% basal | PA ±20-50% basal | PA ±20% basal |
| 4 | Consciência | Consciousness | Não responde | Desperta se chamado | Totalmente acordado |
| 5 | Saturação O2 | Oxygen Sat | SatO2 <90% | SatO2 90-92% c/O2 | SatO2 >92% ar amb. |

2. **Vitals Timeline** — `.vitals-grid` with color-coded `.vital-card` entries:
   - Each time entry shows: PA (`.vital-card.warning` if abnormal), FC, SpO2 (`.vital-card.success`), Temp
   - Time-stamped entries (e.g., 10:45, 10:30, 10:15) in chronological reverse order
   - Color variants: `.vital-card.warning` (orange), `.vital-card.success` (green), `.vital-card.danger` (red)

3. **New Vitals Entry Form** — Inline form with fields:
   - Hora (time input), PA Sistólica, PA Diastólica, FC, SpO2, Temperatura
   - "Registar" button to add new reading

**Right Column (4/12):**

4. **Aldrete Total Score Card** — `.aldrete-total.ready-discharge` gradient (green when ≥9):
   - Large score number (e.g., "9"), "/10" label
   - Switches from primary gradient (<9) to success gradient (≥9)

5. **Score History Table** — Time-series with columns:
   - Hora, Score (with progress bar), Responsável
   - Progress bar color: green for ≥9, warning for <9

6. **Critérios de Alta** (4 checkboxes, IDs `rec_crit1`–`rec_crit4`):
   - Score Aldrete ≥ 9
   - Sinais vitais estáveis
   - Sem dor significativa
   - Tolera líquidos por via oral

7. **Observações** — Free-text textarea

**Vital Signs Fields:**
- PA (Blood Pressure) - mmHg (Sistólica/Diastólica)
- FC (Heart Rate) - bpm
- SpO2 (Oxygen Saturation) - %
- Temperatura - °C
- Hora (Time)

**CSS Components Added:**
- `.aldrete-total` / `.aldrete-total.ready-discharge`
- `.aldrete-item` / `.aldrete-item-header` / `.aldrete-item-options`
- `.aldrete-option` / `.aldrete-option.selected` / `.score-value`
- `.vitals-grid` / `.vital-card` (+ `.warning`, `.success`, `.danger`)
- `.timeline-entry` / `.timeline-time` / `.timeline-content`

**Evidence:** `IMG: 11`, `USER: Q9,Q20,Q21`, `CODE: ExamAnesthesiologyMonitoring.cs`, Mockup: `recovery.html`, `nurse-workflow.html` tab-recovery

**Acceptance Criteria**
```gherkin
Given the nurse is on the Recobro tab
When they click an aldrete-option card for a criterion
Then the option is visually selected (.selected class)
And the total Aldrete score recalculates
And the aldrete-total card updates color (green if ≥9, purple if <9)

Given vitals are entered in the new entry form
When the nurse clicks "Registar"
Then a new timeline entry appears with color-coded vital-cards
And the entry timestamp is recorded

Given Aldrete score ≥ 9
And all 4 Critérios de Alta checkboxes are checked
Then the patient is ready for discharge (FR-020)
```

**UX Handoff**
- Mockup(s): `nurse-workflow.html` tab "Recobro" (matches `recovery.html` layout)
- Must-include elements:
  - Clickable `.aldrete-option` cards (NOT radio buttons) with score circle
  - `.aldrete-total` gradient card with large score number
  - `.vitals-grid` color-coded timeline (NOT plain text)
  - Score history table with progress bars
  - Critérios de Alta inline checkboxes
  - Observações textarea

---

### FR-019 — Aldrete Score Recording

**Observed Description**  
Record and calculate Aldrete recovery score with 5 criteria.

**Origin**
- `USER: Q20` — Aldrete score
- `USER: Q21` — Threshold ≥9 for discharge

**Data (Evidence Only)**

**AldreteScore Table:**
| Field | Type | Notes |
|-------|------|-------|
| AldreteScoreId | BIGINT | PK |
| ExamId | INT | FK to Exam |
| EpisodeId | BIGINT | FK to Episode |
| RecordedAt | DATETIME2 | Timestamp |
| RecordedBy | INT | Nurse FK |
| Activity | INT | 0-2 |
| Respiration | INT | 0-2 |
| Circulation | INT | 0-2 |
| Consciousness | INT | 0-2 |
| OxygenSaturation | INT | 0-2 |
| TotalScore | INT | Calculated 0-10 |
| Notes | NVARCHAR(MAX) | |

**Business Rules (Evidence Only)**
- TotalScore = Activity + Respiration + Circulation + Consciousness + OxygenSaturation
- Discharge auto-authorized when TotalScore ≥ 9

**Evidence:** `USER: Q20,Q21`

**Acceptance Criteria**
```gherkin
Given Aldrete score recorded
When TotalScore >= 9
And discharge checklist is complete
Then discharge is auto-authorized

Given Aldrete score recorded
When TotalScore < 9
Then discharge requires manual authorization
```

---

### FR-020 — Discharge (Alta) Workflow

**Observed Description**  
Patient discharge workflow with checklist and auto-authorization based on Aldrete score.

**Origin**
- `IMG: 12 - procedimentos exame enfermagem. alta.jpg`
- `USER: Q21` — Auto-authorize when Aldrete ≥9 + checklist complete

**UI/UX (Evidence Only)**
- **Tab name:** ALTA
- **Components:**
  1. **Discharge Status Card** - Visual indicator of readiness (green/red)
  2. **Discharge Conditions** - List showing what's met/pending
  3. **Discharge Checklist** - Final verification items
  4. **Authorize Button** - Enabled only when all conditions met

**Discharge Conditions (auto-checked):**

| # | Condition | Portuguese | How Verified |
|---|-----------|------------|-------------|
| 1 | Aldrete Score ≥ 9 | Score Aldrete ≥ 9 | From FR-019 latest score |
| 2 | SIGN OUT Complete | Sign Out Completo | All FR-017 items checked |
| 3 | Companion Present | Acompanhante Presente | Manual confirmation |

**Discharge Checklist Items:**

| # | Portuguese Text | English | Options |
|---|-----------------|---------|--------|
| 1 | Doente orientado no tempo e espaço | Patient oriented (time/space) | Sim / Não |
| 2 | Sinais vitais estáveis | Vital signs stable | Sim / Não |
| 3 | Sem náuseas ou vómitos | No nausea/vomiting | Sim / Não |
| 4 | Sem dor significativa | No significant pain | Sim / Não |
| 5 | Acompanhante identificado | Companion identified | Sim / Não |
| 6 | Instruções pós-alta entregues | Post-discharge instructions given | Sim / Não |
| 7 | Contacto emergência fornecido | Emergency contact provided | Sim / Não |
| 8 | Próxima consulta agendada | Follow-up scheduled | Sim / Não / NA |
| 9 | Notas Finais | Final Notes | Free text |

**Business Rules (Evidence Only)**
- Auto-authorize discharge when: Aldrete TotalScore ≥ 9 AND all discharge checklist items = Sim (or NA)
- Manual authorization required otherwise (with supervisor override)
- Discharge timestamp recorded with authorizing nurse

**Evidence:** `IMG: 12`, `USER: Q21`

**UX Handoff**
- Mockup(s) required: Yes
- Must-include elements:
  - Large status card ("PRONTO PARA ALTA" / "AGUARDAR")
  - Progress bar showing % conditions met
  - Checklist with Sim/Não/NA options
  - Conditional "Autorizar Alta" button (disabled until all conditions met)
  - Warning alert if attempting to discharge with unmet conditions
- Mobile: Large "Authorize Discharge" button for bedside confirmation

---

### FR-021 — Independent Validation Statuses

**Observed Description**  
Nursing and anesthesia workflows have independent validation statuses.

**Origin**
- `USER: Q17` — Independent validation workflows
- `IMG: 4` — Estado Enf and Estado Anest columns

**Data (Evidence Only)**
- Add to Exam or Episode:
  - NursingStatus (NVARCHAR or FK)
  - NursingValidatedBy (INT, FK to User)
  - NursingValidatedAt (DATETIME2)
  - AnesthesiaStatus (NVARCHAR or FK)
  - AnesthesiaValidatedBy (INT, FK to User)
  - AnesthesiaValidatedAt (DATETIME2)

**Business Rules (Evidence Only)**
- Both must be "Validado" before procedure can be marked complete
- Each role validates their own workflow

**Evidence:** `USER: Q17`, `IMG: 4`

---

### FR-022 — Episode-Exam-Appointment Linking

**Observed Description**  
Link Episodes to Exams and Appointments via junction tables.

**Origin**
- `CODE: episodes_sql.sql` — EpisodeExams, EpisodeAppointments tables

**Data (Evidence Only)**

**EpisodeExams:**
| Field | Type | Notes |
|-------|------|-------|
| Id | BIGINT | PK |
| EpisodeId | BIGINT | FK to Episode |
| ExamId | INT | FK to Exam |

**EpisodeAppointments:**
| Field | Type | Notes |
|-------|------|-------|
| Id | BIGINT | PK |
| EpisodeId | BIGINT | FK to Episode |
| AppointmentId | INT | FK to Appointment |

**Evidence:** `CODE: episodes_sql.sql#L83-L102`

---

### FR-023 — Post-Discharge Follow-up Call

**Observed Description**  
After patient discharge (Alta), a follow-up phone call is made 24–72 hours later to check patient recovery status, detect complications, and record satisfaction. This is a parallel post-discharge sub-state that always activates after Alta.

**Origin**
- `IMG: 14 - informação complementar - followup.jpg`
- `IMG: 14_1 - informação complementar - followup.jpg`
- `IMG: 15 - informação complementar - estatísticas de followup.jpg`
- `USER: 2026-02-07` — Follow-up call post-discharge requirement

**Scope**
- Includes: Follow-up entity, complication tracking, symptom checklist, satisfaction recording, contact log
- Excludes: Automated notification/scheduling (future scope), follow-up statistics dashboard (FR for later)

**Business Rules (Evidence Only)**
- Follow-up is mandatory for every discharged episode
- Typically performed 24–72 hours after Alta
- Episode remains in "Em Follow-up" until follow-up is marked as complete
- If complications are reported (Complications == true), generate alert for physician review
- If patient unreachable after multiple attempts, mark status as "Não Contactável"
- Contact date/time and user are logged for audit trail

**Functional Behavior (Evidence Only)**
- MUST: Create EpisodeFollowup record when episode reaches Alta status
- MUST: Record all complication and symptom flags (Sim/Não)
- MUST: Log ContactDate and ContactedBy for each attempt
- MUST: Allow marking follow-up as complete
- SHOULD: Flag episodes with reported complications for physician attention
- SHOULD: Track multiple contact attempts with timestamps

**Data (Evidence Only)**

**EpisodeFollowup Table:**
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| EpisodeFollowupId | BIGINT | PK | Auto-increment |
| EpisodeId | BIGINT | Yes | FK to Episode |
| ContactDate | DATETIME2 | No | Date/time of contact attempt |
| ContactedBy | INT | No | FK to User (nurse who called) |
| Status | NVARCHAR(50) | Yes | Pendente / Contactado / Não Contactável / Completo |
| Complications | BIT | No | Complicações após exame (Sim/Não) |
| VisitedDoctor | BIT | No | Recorreu a médico/clínica assistente |
| VisitedEmergency | BIT | No | Recorreu ao serviço de urgências |
| AbdominalPain | BIT | No | Dor abdominal |
| ChestPain | BIT | No | Dor torácica |
| Fever | BIT | No | Febre |
| Vomiting | BIT | No | Vómitos |
| Perforation | BIT | No | Perfuração |
| DysphagiaOdinophagia | BIT | No | Odinofagia/Disfagia |
| UpperBleeding | BIT | No | Hemorragia Alta |
| LowerBleeding | BIT | No | Hemorragia Baixa |
| Hospitalization | BIT | No | Necessidade de internamento |
| Transfusion | BIT | No | Necessidade de transfusão |
| ServiceSatisfaction | INT | No | Satisfação com o serviço (1–5 scale) |
| Notes | NVARCHAR(MAX) | No | Observações |

**Evidence:** `IMG: 14, 14_1, 15`, `USER: 2026-02-07`

**Acceptance Criteria**
```gherkin
Given an Episode transitions to Alta status
When the discharge is confirmed
Then an EpisodeFollowup record is created with Status = "Pendente"
And the Episode activates the "Em Follow-up" sub-state

Given a nurse opens the Follow-up tab for an episode
When they record Complications = Sim with symptom flags
Then each flag is saved as BIT (true/false)
And ContactDate and ContactedBy are logged

Given all follow-up fields are completed
When the nurse clicks "Marcar como Completo"
Then EpisodeFollowup.Status = "Completo"
And the "Em Follow-up" sub-state is resolved

Given Complications = true
Then an alert is flagged for physician review
```

**UX Handoff**
- Mockup(s): `episode-appointments.html` tab "Follow-up"
- Must-include elements:
  - Contact date/time fields with logged user
  - "Complicações Gerais" section: 3 Sim/Não toggles (Complicações, Médico, Urgências)
  - "Sintomas Reportados" section: 8 Sim/Não toggles in 2-column grid
  - "Informação Adicional" section: Internamento, Transfusão toggles
  - "Satisfação" section: Star/numeric rating
  - Observações textarea
  - Guardar / Marcar como Completo buttons

---

### FR-024 — Histologic Results Tracking

**Observed Description**  
When exams involve biopsies (specimens sent for histologic analysis), the results arrive days or weeks after the procedure. These results must be recorded per specimen in the existing `ExamPathology` entity with classification for statistical tracking of adenoma detection rate and malignant findings.

**Origin**
- `IMG: 15 - informação complementar - resultados histológicos.jpg`
- `CODE: Progastro.Data/ExamPathology.cs` — Existing entity with `Histology` flag
- `CODE: Progastro.Web/Models/ExamPathologyModel.cs` — Existing ViewModel with `Histology` bool
- `USER: 2026-02-07` — Track adenoma and malignant results for statistics

**Scope**
- Includes: Extend existing ExamPathology with histologic result fields, classification lookup, adenoma/malignant flagging
- Excludes: Lab system integration (manual entry), standalone histology statistics dashboard (future phase)

**Business Rules (Evidence Only)**
- Only applicable to `ExamPathology` records where `Histology == true`
- Classification determines automatic `IsAdenoma` and `IsMalignant` computed flags
- IsAdenoma = true when HistologicClassification ∈ {Tubular Adenoma, Villous Adenoma, Tubulovillous Adenoma}
- IsMalignant = true when HistologicClassification ∈ {High-Grade Dysplasia, Carcinoma}
- AdenomaCount is tracked per specimen for aggregate statistics
- Episode "Aguarda Histologia" sub-state only activates if linked exams have biopsy specimens
- Episode can transition to Fechado only when all biopsy specimens have results entered

**Functional Behavior (Evidence Only)**
- MUST: Extend ExamPathology table with histologic result columns
- MUST: Provide HistologicClassification lookup with detailed categories
- MUST: Auto-compute IsAdenoma and IsMalignant from classification
- MUST: Record who entered results and when
- MUST: Show only ExamPathology records with Histology=true in the histology tab
- SHOULD: Aggregate adenoma detection rate per episode/period/doctor
- SHOULD: Flag malignant results for urgent clinical follow-up

**Data (Evidence Only)**

**Extend existing ExamPathology table with new columns:**
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| HistologicResult | NVARCHAR(500) | No | Free-text result (e.g., "Adenoma T DBG") |
| HistologicClassificationId | INT | No | FK to HistologicClassification lookup |
| DysplasiaGrade | NVARCHAR(50) | No | DBG (Baixo Grau) / DAG (Alto Grau) |
| IsAdenoma | BIT | No | Computed: true if classification is adenoma subtype |
| IsMalignant | BIT | No | Computed: true if classification is HGD or Carcinoma |
| AdenomaCount | INT | No | Contagem de adenoma per specimen |
| HistologicResultDate | DATETIME2 | No | When result was entered |
| HistologicResultBy | INT | No | FK to User who entered result |

**HistologicClassification Lookup:**
| Id | Name | Portuguese | IsAdenoma | IsMalignant |
|----|------|------------|-----------|-------------|
| 1 | Normal | Normal | false | false |
| 2 | Hyperplastic | Hiperplásico | false | false |
| 3 | Tubular Adenoma | Adenoma Tubular | true | false |
| 4 | Villous Adenoma | Adenoma Viloso | true | false |
| 5 | Tubulovillous Adenoma | Adenoma Túbulo-Viloso | true | false |
| 6 | Low-Grade Dysplasia | Displasia Baixo Grau (DBG) | false | false |
| 7 | High-Grade Dysplasia | Displasia Alto Grau (DAG) | false | true |
| 8 | Carcinoma | Carcinoma | false | true |

**Evidence:** `IMG: 15`, `CODE: ExamPathology.cs`, `CODE: ExamPathologyModel.cs`, `USER: 2026-02-07`

**Acceptance Criteria**
```gherkin
Given an episode with exams that have biopsy specimens (ExamPathology.Histology == true)
When the patient is discharged
Then the episode activates "Aguarda Histologia" sub-state
And the Histologic Results tab shows only specimens with Histology=true

Given a specimen in the Histologic Results tab
When staff selects HistologicClassification = "Tubular Adenoma"
Then IsAdenoma is automatically set to true
And IsMalignant remains false

Given a specimen in the Histologic Results tab
When staff selects HistologicClassification = "Carcinoma"
Then IsMalignant is automatically set to true
And an alert is flagged for urgent clinical follow-up

Given all biopsy specimens have HistologicResult entered
When the staff clicks "Marcar Histologia Completa"
Then the "Aguarda Histologia" sub-state is resolved
And if Follow-up is also complete, Episode transitions to Fechado

Given histologic results are recorded
Then statistics queries can aggregate:
  - Adenoma Detection Rate per period/doctor/exam type
  - Malignant Finding Rate per period/doctor/exam type
  - Total adenoma count per episode
```

**UX Handoff**
- Mockup(s): `episode-appointments.html` tab "Histologia"
- Must-include elements:
  - Info alert explaining tab shows biopsies from linked exams
  - Table with columns: Tipo de Amostra, Localização, Nº Amostra/Vial, Exame, Resultado (text input), Classificação (dropdown), Grau Displasia, Contagem Adenoma
  - Summary statistics card: Total Amostras, Adenomas Detectados, Resultados Malignos
  - Guardar / Marcar Histologia Completa buttons

---

## 8. Traceability Matrix

| Requirement | Evidence Sources |
|-------------|------------------|
| FR-001 | `CODE: episodes_sql.sql`, `USER: Q1,Q2,Q13,Q22` |
| FR-002 | `USER: Q13,Q14` |
| FR-003 | `USER: Q14` |
| FR-004 | `CODE: nursetriage_sql.sql`, `USER: Q3-Q6,Q23` |
| FR-005 | `IMG: 2` |
| FR-006 | `IMG: 3`, `USER: Q4,Q5,Q16` |
| FR-007 | `USER: Q15` |
| FR-008 | `CODE: nursetriage_sql.sql`, `USER: Q16` |
| FR-009 | `CODE: nursetriage_sql.sql` |
| FR-010 | `CODE: nursetriage_sql.sql` |
| FR-011 | `IMG: 4`, `USER: Q17` |
| FR-012 | `IMG: 5` |
| FR-013 | `IMG: 6`, `USER: Q18` |
| FR-014 | `IMG: 7`, `CODE: ExamAnesthesiologyMonitoring.cs`, `USER: Q19` |
| FR-015 | `IMG: 8`, `USER: explicit decision to use IMG items only` |
| FR-016 | `IMG: 9`, `USER: Q18` |
| FR-017 | `IMG: 10`, `CODE: ExamChecklistsAfter.cs`, `USER: Q18` |
| FR-018 | `IMG: 11`, `USER: Q9,Q20,Q21`, `CODE: ExamAnesthesiologyMonitoring.cs`, Mockup: `recovery.html`, `nurse-workflow.html` tab-recovery |
| FR-019 | `USER: Q20,Q21` |
| FR-020 | `IMG: 12`, `USER: Q21`, Mockup: `discharge.html`, `nurse-workflow.html` tab-discharge |
| FR-021 | `IMG: 4`, `USER: Q17` |
| FR-022 | `CODE: episodes_sql.sql` |
| FR-023 | `IMG: 14, 14_1, 15`, `USER: 2026-02-07` |
| FR-024 | `IMG: 15`, `CODE: ExamPathology.cs`, `CODE: ExamPathologyModel.cs`, `USER: 2026-02-07` |

---

## 9. Open Questions

| # | Question | Why It Matters | Related FR | Evidence |
|---|----------|----------------|------------|----------|
| 1 | ~~Exact checklist items for ANTES DO PROCEDIMENTO~~ | Data model completeness | FR-015 | **RESOLVED** — 7 items from IMG: 8 (see FR-015 sections A–G) |
| 2 | Exact checklist items for SIGN OUT | Data model completeness | FR-017 | `IMG: 10` |
| 3 | ~~Exact monitoring fields for RECOBRO~~ | Data model completeness | FR-018 | **RESOLVED** — 5 Aldrete criteria × 3 options, vitals grid (PA/FC/SpO2/Temp), score history, 4 discharge-readiness checkboxes, observações (see FR-018 mockup) |
| 4 | ~~Exact checklist items for ALTA~~ | Data model completeness | FR-020 | **RESOLVED** — 11 items in 3 groups (6 clinical, 2 administrative, 3 mandatory 24h), instruction cards, medication table, follow-up, dual validation (see FR-020 mockup) |
| 5 | Document attachment scope (Documentos Anexos) | Feature scope | FR-006, FR-012 | `IMG: 3,5` |
| 6 | External calendar integration for scheduling | Integration scope | FR-004 | TBD |
| 7 | Audit trail requirements for checklist changes | Compliance | All checklists | TBD |
| 8 | Report requirements beyond follow-up statistics | Reporting scope | New FR | `IMG: 15` |

---

## 10. Implementation Priority Phases

### Phase 1 — Core Infrastructure (P0)
- FR-001: Episode Entity
- FR-002: Episode Status Workflow
- FR-004: Nurse Consultation Entity
- FR-007: Consultation Workflow
- FR-008: Pathology Tracking
- FR-021: Independent Validation
- FR-022: Episode-Exam-Appointment Linking

### Phase 2 — Pre-Consultation UI (P0)
- FR-005: Consultation List Screen
- FR-006: Consultation Edit Form
- FR-009: Home Medication
- FR-010: Suspending Medication

### Phase 3 — Exam Day Workflow (P0)
- FR-011: Exam Procedures List
- FR-012: Pre-Sedation Assessment
- FR-013: SIGN IN Checklist
- FR-014: During Procedure Monitoring
- FR-015: Before Procedure Checklist
- FR-016: TIME OUT Checklist
- FR-017: SIGN OUT Checklist

### Phase 4 — Recovery & Discharge (P0)
- FR-018: Recovery Monitoring
- FR-019: Aldrete Score
- FR-020: Discharge Workflow

### Phase 5 — Enhancements (P1)
- FR-003: Episode Cancellation (detailed audit)
- FR-023: Post-Discharge Follow-up Call
- FR-024: Histologic Results Tracking
- Document attachments
- External calendar integration
- Reporting / Statistics dashboards

---

*Document generated by Requirements Agent — 2026-02-05*
*Updated: 2026-02-07 — Added FR-023 (Follow-up) and FR-024 (Histologic Results)*
*Status: Draft — Pending Finalize*
