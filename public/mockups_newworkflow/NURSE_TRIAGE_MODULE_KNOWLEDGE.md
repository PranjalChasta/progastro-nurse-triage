# Nurse Triage Module — Requirements Knowledge Base
**Version:** 1.0  
**Date:** 2026-02-05  
**Status:** Draft — Pending Finalize

---

## 1. Context & Objective

### What the Client Wants
Extend Progastro.sln to include a comprehensive nurse triage module with:
1. **Episode Management** — Patient journey tracking spanning multiple days (pre-consultation → exam day → follow-up)
2. **Nurse Pre-Exam Consultation** — Remote phone consultations days before procedures to collect anesthesiology information
3. **Exam Day Workflow** — Checklists, monitoring, recovery, and discharge processes

### Business Goals
- Standardize pre-exam patient assessment
- Implement WHO Surgical Safety Checklist compliance
- Track patient journey from scheduling to discharge
- Enable nurse and anesthesiologist independent validation workflows

**Evidence:** `USER: 2026-02-05` (Initial request and Q&A)

---

## 2. Evidence Log (Files Reviewed)

### Screenshots (Legacy System - dotLogic)
| File | Description |
|------|-------------|
| `1 - login and main menu.jpg` | Main menu: "Consultas de Preparação" and "Procedimentos no Exame" |
| `2 - consultas de preparacao. pesquisa.jpg` | Patient list with filters and "Consulta" action button |
| `3 - edicao consulta de enfermagem.jpg` | Nurse consultation form |
| `4 - procedimentos no exame. pesquisa.jpg` | Exam procedures list with Estado Enf/Estado Anest columns |
| `5 - procedimentos exame anestesia. avaliacao pre sedacao.jpg` | Pre-sedation assessment: Mallampati, ASA, Sedation plan |
| `6 - procedimentos exame anestesia. sign in.jpg` | SIGN IN checklist |
| `7 - procedimentos exame anestesia. durante procedimento.jpg` | During procedure monitoring |
| `8 - procedimentos exame enfermagem. antes do procedimento.jpg` | Before procedure nursing checklist |
| `9 - procedimentos exame enfermagem. time out.jpg` | TIME OUT checklist |
| `10 - procedimentos exame enfermagem. sign out.jpg` | SIGN OUT checklist |
| `11 - procedimentos exame enfermagem. recobro.jpg` | Recovery (Recobro) workflow |
| `12 - procedimentos exame enfermagem. alta.jpg` | Discharge (Alta) workflow |
| `13 - informacao complementar.jpg` | Complementary information dialog |
| `14 - follow-up.jpg` | Follow-up dialog with complications tracking |
| `15 - estatistica de follow-up.jpg` | Follow-up statistics reports |
| `16 - histologia.jpg` | Histology results |

### SQL Schema Mockups
| File | Description |
|------|-------------|
| `episodes_sql.sql` | Episode entity with status workflow, history, exam/appointment links |
| `nursetriage_sql.sql` | NurseTrialConsultation with pathology flags, medications, preparations |

### Existing Progastro Code
| File | Description |
|------|-------------|
| `Progastro.Data/Exam.cs` | Core exam entity with Episode string field |
| `Progastro.Data/ExamChecklistsBefore.cs` | Pre-exam checklist (14 items) |
| `Progastro.Data/ExamChecklistsAfter.cs` | Post-exam checklist (7 items) |
| `Progastro.Data/ExamAnesthesiologyMonitoring.cs` | Vital signs time-series |
| `Progastro.Data/Patient.cs` | Patient demographics |
| `Progastro.Data/Medicine.cs` | Medicine lookup |
| `Progastro.Data/Preparation.cs` | Exam preparation lookup |

---

## 3. Tech Stack & Constraints

### Detected Technologies
| Component | Technology | Evidence |
|-----------|------------|----------|
| Framework | .NET Framework 4.8 | `CODE: Progastro.Web.csproj` |
| Web | ASP.NET MVC 5 + Web API | `CODE: Progastro.Web.csproj` |
| ORM | Entity Framework 6.4.4 (Database First/EDMX) | `CODE: Progastro.Data/ProgastroEntityModel.edmx` |
| DI Container | Autofac | `CODE: Progastro.Web/App_Start/AutofacConfig.cs` |
| Background Jobs | Hangfire | `CODE: Progastro.Web/packages.config` |
| Migrations | FluentMigrator | `CODE: Progastro.Migrations/` |
| Frontend | jQuery + Bootstrap + Vue.js (partial) | `CODE: Progastro.Web/Scripts/` |

### Patterns
- **Repository + Unit of Work** — `IRepository<T>`, `IUnitOfWork`
- **ViewModels** — Manual mapping in constructors
- **Enum-based validation errors** — `List<KeyValuePair<Enum, string>>`
- **EDMX Database First** — Entities generated from T4 templates

### Existing Roles
Administrator, Doctor, Employee, Nurse, ServiceTech, Anesthesiologist

**Evidence:** `CODE: Progastro.Web/Controllers/PatientsController.cs` (ProgastroAuthorize attribute)

---

## 4. Glossary (Observed Terms)

| Term | Definition | Evidence |
|------|------------|----------|
| Episode | Patient journey from scheduling through discharge | `USER: 2026-02-05 Q1/A1` |
| Consulta de Preparação | Nurse pre-exam consultation | `IMG: 1 - login and main menu.jpg` |
| Procedimentos no Exame | Exam day procedures | `IMG: 1 - login and main menu.jpg` |
| Estado Enf | Nursing validation status | `IMG: 4 - procedimentos no exame.jpg` |
| Estado Anest | Anesthesia validation status | `IMG: 4 - procedimentos no exame.jpg` |
| Avaliação Pré-Sedação | Pre-sedation assessment | `IMG: 5 - procedimentos exame anestesia.jpg` |
| SIGN IN | Pre-procedure safety checklist | `IMG: 6 - procedimentos exame anestesia.jpg` |
| TIME OUT | Pause before procedure start | `IMG: 9 - procedimentos exame enfermagem.jpg` |
| SIGN OUT | Post-procedure checklist | `IMG: 10 - procedimentos exame enfermagem.jpg` |
| Recobro | Post-procedure recovery | `IMG: 11 - procedimentos exame enfermagem.jpg` |
| Alta | Patient discharge | `IMG: 12 - procedimentos exame enfermagem.jpg` |
| Aldrete Score | Recovery scoring system (threshold ≥9 for discharge) | `USER: 2026-02-05 Q20/A20` |
| Mallampati | Airway assessment classification (I-IV) | `IMG: 5 - procedimentos exame anestesia.jpg` |
| ASA Classification | Physical status classification (I-IV) | `IMG: 5 - procedimentos exame anestesia.jpg` |
| Plano Sedação | Sedation plan (Ligeira/Moderada/Profunda/Geral) | `IMG: 5 - procedimentos exame anestesia.jpg` |
| Nº Processo | Patient process number | `IMG: 2 - consultas de preparacao.jpg` |

---

## 5. User Decisions Log

### Episode Management (Q1-Q2, Q13-Q14, Q22)
| Question | Answer | Evidence |
|----------|--------|----------|
| Q1: Episode definition | C) Patient journey spanning multiple days | `USER: 2026-02-05` |
| Q2: Episode number source | B) Generated internally with external HIS/ERP reference for integrations | `USER: 2026-02-05` |
| Q13: Episode status workflow | Agendado → Em Consulta Pré → Validado → Avaliação Pre-Sedação → Sign-in → Check list Before → Em Procedimento → Time out → Sign-out → Recobro → Alta → Fechado | `USER: 2026-02-05` |
| Q14: Episode cancellation | A) Can be cancelled at any stage with reason | `USER: 2026-02-05` |
| Q22: Migrate existing data | B) No, new Episode entity for new workflows only | `USER: 2026-02-05` |

### Nurse Pre-Consultation (Q3-Q6, Q15-Q16, Q23)
| Question | Answer | Evidence |
|----------|--------|----------|
| Q3: Days before procedure | C) Variable, determined by nurse availability | `USER: 2026-02-05` |
| Q4: Information collected | A) Anesthesiology questionnaire, B) Preparation compliance, C) Demographics verification, D) Clinical history, E) Consent status | `USER: 2026-02-05` |
| Q5: Questionnaire format | C) Both structured fields + free-text notes | `USER: 2026-02-05` |
| Q6: Cancellation/rescheduling | A) Yes, nurse can flag for cancellation/rescheduling | `USER: 2026-02-05` |
| Q15: Consultation statuses | A) Pendente → Em Curso → Completa → Validada | `USER: 2026-02-05` |
| Q16: Pathology flags complete | A) Yes, but need text fields for each pathology information | `USER: 2026-02-05` |
| Q23: Patient link | A) Link to existing Progastro Patient via PatientId FK | `USER: 2026-02-05` |

### Exam Day Workflow (Q7-Q10, Q17-Q21)
| Question | Answer | Evidence |
|----------|--------|----------|
| Q7: Pre-exam checklists | G) Refer to legacy screenshots — mix of existing ExamChecklistsBefore and new items | `USER: 2026-02-05` |
| Q8: Monitoring data | F) Refer to legacy screenshots | `USER: 2026-02-05` |
| Q9: Recovery workflow | Refer to legacy screenshots | `USER: 2026-02-05` |
| Q10: Discharge criteria | Refer to legacy screenshots | `USER: 2026-02-05` |
| Q17: Independent validation | A) Yes, nursing and anesthesia have independent validation workflows | `USER: 2026-02-05` |
| Q18: Safety checklist type | A) WHO Surgical Safety Checklist style | `USER: 2026-02-05` |
| Q19: Vital signs frequency | A) Manual entry at key moments | `USER: 2026-02-05` |
| Q20: Recovery scoring | A) Aldrete score | `USER: 2026-02-05` |
| Q21: Discharge trigger | B) Recovery score threshold (≥9) + checklist complete → Auto-authorize | `USER: 2026-02-05` |

### General (Q11)
| Question | Answer | Evidence |
|----------|--------|----------|
| Q11: User roles | A) Use existing roles as-is | `USER: 2026-02-05` |

---

## 6. Episode Status Workflow (Confirmed)

```
┌─────────────┐     ┌──────────────────┐     ┌───────────┐
│  Agendado   │────►│ Em Consulta Pré  │────►│ Validado  │
│ (Scheduled) │     │(Pre-consultation)│     │(Validated)│
└─────────────┘     └──────────────────┘     └─────┬─────┘
                                                   │
       ┌───────────────────────────────────────────┘
       ▼
┌──────────────────────┐     ┌──────────────────────┐
│ Avaliação Pre-Sedação│────►│   Pré-Procedimento   │
│(Pre-sedation assess) │     │(merged Sign-In+Before)│
└──────────────────────┘     └──────────┬───────────┘
                                        │
       ┌────────────────────────────────┘
       ▼
┌────────────────┐     ┌──────────┐     ┌──────────┐
│ Em Procedimento│────►│ Time Out │────►│ Sign-out │
│ (In Procedure) │     │          │     │          │
└────────────────┘     └──────────┘     └────┬─────┘
                                             │
       ┌─────────────────────────────────────┘
       ▼
┌─────────┐     ┌──────────────┐     ┌─────────┐
│ Recobro │────►│     Alta     │────►│ Fechado │
│(Recovery)│    │ (Discharged) │     │ (Closed)│
└─────────┘     └──────────────┘     └─────────┘

Note: Can be CANCELLED at any stage with reason
```

---

## 7. Nurse Consultation Status Workflow (Confirmed)

```
┌──────────┐     ┌───────────┐     ┌──────────┐     ┌───────────┐
│ Pendente │────►│ Em Curso  │────►│ Completa │────►│ Validada  │
│(Pending) │     │(In Progress)│   │(Complete)│     │(Validated)│
└──────────┘     └───────────┘     └──────────┘     └───────────┘
```

---

## 8. Data Model Summary

### 8.1 Episode Entity (New)
**Source:** `CODE: episodes_sql.sql`

| Field | Type | Notes |
|-------|------|-------|
| EpisodeId | BIGINT | PK |
| PatientId | BIGINT | FK to Patient |
| EpisodeStatusId | BIGINT | FK to EpisodeStatus |
| Closed | BIT | Default 0 |
| StartDateTime | DATETIME2 | Episode start |
| ReferencedBy | NVARCHAR(255) | Referral source |
| Provinience | NVARCHAR(255) | Origin |
| ExecutingEntityId | NVARCHAR(100) | External entity ref |
| ExternalEpisodeId | NVARCHAR(100) | HIS/ERP reference (for integrations) |

**Child Tables:** EpisodeMotives, EpisodeNotes, EpisodeProcedures, EpisodeExams, EpisodeAppointments, EpisodeStaff, EpisodeDiagnosis, EpisodeStatusHistory

### 8.2 EpisodeStatus Lookup (New)
| Field | Type | Notes |
|-------|------|-------|
| EpisodeStatusId | BIGINT | PK |
| Status | NVARCHAR(100) | Status name |
| Order | INT | Display/workflow order |
| Description | NVARCHAR(500) | Status description |
| EpisodePhase | NVARCHAR(100) | Phase grouping |

**Seed Data:**
| Order | Status | EpisodePhase |
|-------|--------|--------------|
| 1 | Agendado | Pre-Exam |
| 2 | Em Consulta Pré | Pre-Exam |
| 3 | Validado | Pre-Exam |
| 4 | Avaliação Pre-Sedação | Exam Day |
| 5 | Pré-Procedimento | Exam Day |
| 6 | Em Procedimento | Exam Day |
| 7 | Time Out | Exam Day |
| 8 | Sign-out | Exam Day |
| 9 | Recobro | Post-Exam |
| 10 | Alta | Post-Exam |
| 11 | Fechado | Closed |
| 99 | Cancelado | Cancelled |

### 8.3 NurseTrialConsultation Entity (New)
**Source:** `CODE: nursetriage_sql.sql`

| Field | Type | Notes |
|-------|------|-------|
| NurseTrialConsultationId | BIGINT | PK |
| PatientId | BIGINT | FK to Progastro Patient |
| EpisodeId | BIGINT | FK to Episode |
| Status | NVARCHAR(50) | Pendente/Em Curso/Completa/Validada |
| ScheduledDateTime | DATETIME2 | Scheduled consultation |
| StartDateTime | DATETIME2 | Actual start |
| EndDateTime | DATETIME2 | Actual end |
| Closed | BIT | Default 0 |
| CreatedBy | BIGINT | FK to User |
| PerformedBy | BIGINT | Nurse FK |
| ReviewedById | BIGINT | Reviewing user FK |
| Weight | DECIMAL(10,2) | Patient weight (kg) |
| Height | DECIMAL(10,2) | Patient height (cm) |
| IMC | DECIMAL(10,2) | BMI (calculated) |
| BowelHabits | NVARCHAR(500) | |
| DietDays | NVARCHAR(500) | |
| ConsultationNotes | NVARCHAR(MAX) | General notes |
| IsSmoker | BIT | |
| HasCardiacPathology | BIT | Flag |
| CardiacPathologyNotes | NVARCHAR(MAX) | Details |
| HasRespiratoryPathology | BIT | Flag |
| RespiratoryPathologyNotes | NVARCHAR(MAX) | Details |
| HasEndocrinePathology | BIT | Flag |
| EndocrinePathologyNotes | NVARCHAR(MAX) | Details |
| HasRenalPathology | BIT | Flag |
| RenalPathologyNotes | NVARCHAR(MAX) | Details |
| HasLiverPathology | BIT | Flag |
| LiverPathologyNotes | NVARCHAR(MAX) | Details |
| HasPastSurgeries | BIT | Flag |
| PastSurgeriesNotes | NVARCHAR(MAX) | Details |
| Notes | NVARCHAR(MAX) | Additional notes |
| FlagForCancellation | BIT | Nurse flags for cancellation |
| CancellationReason | NVARCHAR(MAX) | Reason if flagged |

**Decision:** Each pathology flag has corresponding text field for details (`USER: 2026-02-05 Q16`)

**Child Tables:** NurseTrialAuxiliaryMethods, NurseTrialSuspendingMedication, NurseTrialConsultationAppointments, NurseTrialHomeMedication, NurseTrialPreparations, NurseTrialVerifications

### 8.4 Aldrete Score Entity (New for Recovery)
| Field | Type | Notes |
|-------|------|-------|
| AldreteScoreId | BIGINT | PK |
| ExamId | INT | FK to Exam |
| EpisodeId | BIGINT | FK to Episode |
| RecordedAt | DATETIME2 | Timestamp |
| RecordedBy | BIGINT | Nurse FK |
| Activity | INT | 0-2 score |
| Respiration | INT | 0-2 score |
| Circulation | INT | 0-2 score |
| Consciousness | INT | 0-2 score |
| OxygenSaturation | INT | 0-2 score |
| TotalScore | INT | Sum (0-10), auto-discharge ≥9 |
| Notes | NVARCHAR(MAX) | |

**Business Rule:** When TotalScore ≥ 9 AND discharge checklist complete → Auto-authorize discharge (`USER: 2026-02-05 Q21`)

### 8.5 Existing Entities to Extend/Integrate
| Entity | Integration | Evidence |
|--------|-------------|----------|
| Patient | FK reference from NurseTrialConsultation.PatientId | `USER: 2026-02-05 Q23` |
| Exam | Link via EpisodeExams junction | `CODE: Exam.cs` |
| Appointment | Link via EpisodeAppointments junction | `CODE: Appointment.cs` |
| Medicine | FK from NurseTrialHomeMedication, NurseTrialSuspendingMedication | `CODE: Medicine.cs` |
| ExamChecklistsBefore | Existing pattern to follow for new checklists | `CODE: ExamChecklistsBefore.cs` |
| ExamAnesthesiologyMonitoring | Existing pattern for vital signs | `CODE: ExamAnesthesiologyMonitoring.cs` |

---

## 9. UI Screens Identified (From Screenshots)

### Nurse Module Main Menu
- Two entry points: "Consultas de Preparação", "Procedimentos no Exame"

### Consultas de Preparação (Pre-Consultations)
1. **List Screen** — Filters: Desde/Até (dates), Nome, Nº Processo; Columns: Data, Nome, Data Nasc., Num. Processo, Estado; Action: "Consulta" button
2. **Edit Screen** — Nurse consultation form (details from screenshot 3)

### Procedimentos no Exame (Exam Procedures)
1. **List Screen** — Same filters; Additional columns: Estado Enf, Estado Anest; Actions: "Enfermagem", "Anestesia" buttons
2. **Anesthesia Screens** (tabs):
   - AVALIAÇÃO PRÉ-SEDAÇÃO — Mallampati (visual I-IV), ASA (I-IV), Plano Sedação, Auscultação, Observações, Diagnóstico
   - SIGN IN — Patient identity/consent/equipment checklist (Sim/Não/NA)
   - DURANTE O PROCEDIMENTO — Vital signs monitoring
3. **Nursing Screens** (tabs in `nurse-workflow.html`):
   - PRÉ-PROCEDIMENTO — Merged Sign-In + Before Procedure: checklist (7 items), anticoagulação, terapêutica, sinais vitais, documentos
   - TIME OUT — WHO-style safety checklist
   - SIGN OUT — Post-procedure checklist (item 2 has textarea for problem description, flex-wrap layout)
   - RECOBRO — Layout matches `recovery.html`:
     - **Left col (8/12):** Aldrete Score card with 5 `.aldrete-item` criteria (Atividade Motora, Respiração, Circulação, Consciência, SpO2), each with 3 clickable `.aldrete-option` cards (score 0/1/2); Vitals Timeline with `.vitals-grid` color-coded `.vital-card`s per time entry (PA, FC, SpO2, Temp); New Vitals Entry form (Hora, PA, FC, SpO2, Temp + Registar button)
     - **Right col (4/12):** `.aldrete-total.ready-discharge` gradient score card (9/10); Score History table (Hora, Score, Responsável with progress bars); Critérios de Alta checkboxes (`rec_crit1`–`rec_crit4`: Aldrete≥9, vitals estáveis, sem dor significativa, tolera líquidos); Observações textarea
   - ALTA — Layout matches `discharge.html`:
     - **Left col (8/12):** Checklist de Alta with 3 `.checklist-section` groups: Critérios Clínicos (6 items: Aldrete≥9, vitals estáveis 30min, EVA≤3, sem náuseas, tolera líquidos, sem hemorragia), Critérios Administrativos (2 items: acompanhante presente, instruções entregues), Condições Obrigatórias 24h (3 items: não conduzir, não operar máquinas, não tomar decisões); Instruções de Alta with 4 `.instruction-card` dashed boxes (Alimentação, Atividade, Sinais de Alarme, Contactos); Medicação Prescrita table; Seguimento form (Próxima Consulta + Médico)
     - **Right col (4/12):** `.discharge-summary` gradient card ("Alta Autorizada"); Resumo do Procedimento (7 fields); Score Final Aldrete (9/10 + progress bar); Validações (Enfermeiro + Médico with timestamps + badges); Imprimir Alta + Confirmar Alta buttons

### Supporting Dialogs
- Follow-up — Complications, satisfaction, symptoms tracking
- Estatística de Follow-up — Statistics reports
- Histologia — Histology results

---

## 10. Checklist Items (From Screenshots)

### SIGN IN (Anesthesia) — IMG: screenshot 6
| Item | Options | Evidence |
|------|---------|----------|
| O doente confirma a sua identidade, o local e o procedimento | Sim / Não / NA | `IMG: 6` |
| O doente deu o consentimento | Sim / Não / NA | `IMG: 6` |
| O equipamento foi verificado | Sim / Não | `IMG: 6` |
| Via aérea difícil ou risco de aspiração | Sim / Não | `IMG: 6` |

### TIME OUT (Nursing) — IMG: screenshot 9
| Item | Options | Evidence |
|------|---------|----------|
| Confirmar os elementos da equipa, seus nomes e funções | Sim / Não | `IMG: 9` |
| Confirmar o nome do doente, o procedimento e o local/via de acesso | Sim / Não | `IMG: 9` |
| O médico enuncia em voz alta quais os passos críticos ou fora da rotina | Sim / Não / NA | `IMG: 9` |
| O médico enuncia em voz alta se existem preocupações específicas com o doente | Sim / Não / NA | `IMG: 9` |
| O enfermeiro enuncia em voz alta se existem problemas com equipamentos/dispositivos | Sim / Não / NA | `IMG: 9` |
| Os MCDTs essenciais para a realização do exame estão disponíveis | Sim / Não | `IMG: 9` |

### PRÉ-SEDAÇÃO Assessment (Anesthesia) — IMG: screenshot 5
| Field | Type | Values | Evidence |
|-------|------|--------|----------|
| Auscultação Cardíaca | Text | Free text | `IMG: 5` |
| Auscultação Pulmonar | Text | Free text | `IMG: 5` |
| Via aérea Mallampati | Visual Selection | I, II, III, IV | `IMG: 5` |
| Classificação ASA | Radio | I, II, III, IV | `IMG: 5` |
| Plano Sedação | Radio | Ligeira, Sedação Moderada, Sedação Profunda, Anestesia Geral | `IMG: 5` |
| Observações | Text | Free text | `IMG: 5` |
| Diagnóstico | Text | Free text | `IMG: 5` |

---

## 11. Open Questions (TBD)

| # | Question | Impact | Related FR | Status |
|---|----------|--------|------------|--------|
| 1 | Aldrete score threshold for auto-discharge | Discharge business rule | FR-Recovery | **RESOLVED: ≥9** |
| 2 | Exact fields for Recobro monitoring screen | Data model completeness | FR-Recovery | **RESOLVED: Mockup complete** — 5 Aldrete criteria (Atividade Motora, Respiração, Circulação, Consciência, SpO2) × 3 options (0/1/2), vitals grid (PA, FC, SpO2, Temp) with time entries, score history table, 4 discharge criteria checkboxes, observações textarea |
| 3 | Exact fields for Alta discharge checklist | Data model completeness | FR-Discharge | **RESOLVED: Mockup complete** — 11 checklist items in 3 groups (6 clinical, 2 administrative, 3 mandatory 24h conditions), instruction cards (Alimentação, Atividade, Sinais de Alarme, Contactos), medication table, follow-up scheduling, procedure summary, dual validation (Enfermeiro + Médico) |
| 4 | Should consultation scheduling integrate with external calendar? | Integration scope | FR-Consultation | TBD |
| 5 | Audit trail requirements for checklist changes? | Compliance | FR-Checklists | TBD |
| 6 | Report requirements beyond follow-up statistics? | Reporting scope | FR-Reports | TBD |

---

## 12. Traceability Matrix (Draft)

| Requirement Area | Evidence Sources |
|------------------|------------------|
| Episode Entity | `CODE: episodes_sql.sql`, `USER: Q1,Q2,Q13,Q14,Q22` |
| Episode Status Workflow | `USER: Q13`, `IMG: screenshots 4-12` |
| Nurse Pre-Consultation | `CODE: nursetriage_sql.sql`, `USER: Q3-Q6,Q15,Q16,Q23`, `IMG: screenshots 2,3` |
| Consultation Statuses | `USER: Q15`, `IMG: screenshot 2` |
| Pathology Tracking | `CODE: nursetriage_sql.sql`, `USER: Q16` |
| Independent Validation | `USER: Q17`, `IMG: screenshot 4` |
| WHO Safety Checklist | `USER: Q18`, `IMG: screenshots 6,9` |
| Vital Signs Monitoring | `USER: Q19`, `CODE: ExamAnesthesiologyMonitoring.cs`, `IMG: screenshot 7` |
| Aldrete Score | `USER: Q20,Q21` |
| Auto-Discharge | `USER: Q21` |
| Patient Integration | `USER: Q23`, `CODE: Patient.cs` |
| Existing Roles | `USER: Q11`, `CODE: PatientsController.cs` |

---

## 13. Next Steps

1. ✅ **Knowledge document saved** — This file
2. **Analyze Recobro/Alta screenshots** — Extract detailed field lists (deferred)
3. **Draft formal FR-xxx requirements** — With acceptance criteria
4. **Mockup preparation** — Identify screens requiring UX mockups
5. **Technical design** — Define migrations, entities, repositories

---

## Appendix A: Screenshot Reference Index

| # | Filename | Module | Screen Type |
|---|----------|--------|-------------|
| 1 | login and main menu | Main | Menu |
| 2 | consultas de preparacao. pesquisa | Pre-Consultation | List |
| 3 | edicao consulta de enfermagem | Pre-Consultation | Edit Form |
| 4 | procedimentos no exame. pesquisa | Exam Day | List |
| 5 | procedimentos exame anestesia. avaliacao pre sedacao | Exam Day - Anesthesia | Form (Tab 1) |
| 6 | procedimentos exame anestesia. sign in | Exam Day - Anesthesia | Checklist (Tab 2) |
| 7 | procedimentos exame anestesia. durante procedimento | Exam Day - Anesthesia | Monitoring (Tab 3) |
| 8 | procedimentos exame enfermagem. antes do procedimento | Exam Day - Nursing | Checklist (Tab 1) |
| 9 | procedimentos exame enfermagem. time out | Exam Day - Nursing | Checklist (Tab 2) |
| 10 | procedimentos exame enfermagem. sign out | Exam Day - Nursing | Checklist (Tab 3) |
| 11 | procedimentos exame enfermagem. recobro | Exam Day - Nursing | Recovery (Tab 4) |
| 12 | procedimentos exame enfermagem. alta | Exam Day - Nursing | Discharge (Tab 5) |
| 13 | informacao complementar | Supporting | Dialog |
| 14 | follow-up | Supporting | Dialog |
| 15 | estatistica de follow-up | Supporting | Reports |
| 16 | histologia | Supporting | Dialog |

---

*Document generated by Requirements Agent — 2026-02-05*
