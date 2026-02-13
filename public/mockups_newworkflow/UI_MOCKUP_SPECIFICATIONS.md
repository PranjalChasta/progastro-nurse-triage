# Nurse Triage Module — UI Mockup Specifications
**Version:** 2.0  
**Date:** 2025-01-15  
**Status:** Updated - Desktop Layout Only

---

## 1. Design System Reference

### 1.1 Technology Stack (Aligned with Progastro.sln)
| Component | Technology | Reference |
|-----------|------------|-----------|
| CSS Framework | **Bootstrap 4.6.0** | Progastro.Web/Content/bootstrap.css |
| UI Template | **Vuexy Admin v2.0** | HTML Bootstrap 4 version |
| Icons | **Feather Icons** | `data-feather="icon-name"` |
| Font | **Montserrat** | Google Fonts CDN |
| Data Tables | DataTables.js | Bootstrap 4 styling |
| Dropdowns | Select2 | Bootstrap 4 theme |

### 1.2 Color Palette (Progastro Exact Values)

| Color | Hex | Usage | CSS Variables |
|-------|-----|-------|---------------|
| **Primary** | `#7367f0` | Actions, links, active states | `--primary` |
| **Success** | `#28c76f` | Validated, verified, approved | `--success` |
| **Warning** | `#ff9f43` | Pending, attention needed | `--warning` |
| **Danger** | `#ea5455` | Errors, cancelled, alerts | `--danger` |
| **Info** | `#00cfe8` | In progress, informational | `--info` |
| **Secondary** | `#82868b` | Inactive, N/A states | `--secondary` |
| **Body Text** | `#6e6b7b` | Main text color | `--body-color` |
| **Headings** | `#5e5873` | Heading text color | `--heading-color` |
| **Background** | `#f8f8f8` | Page background | `--body-bg` |

### 1.3 Badge Classes (Light Variations)

```css
.badge-light-success { background: rgba(40, 199, 111, 0.12); color: #28c76f; }
.badge-light-warning { background: rgba(255, 159, 67, 0.12); color: #ff9f43; }
.badge-light-danger  { background: rgba(234, 84, 85, 0.12); color: #ea5455; }
.badge-light-info    { background: rgba(0, 207, 232, 0.12); color: #00cfe8; }
.badge-light-primary { background: rgba(115, 103, 240, 0.12); color: #7367f0; }
```

### 1.4 Status Badge Mapping

**Episode Status:**
| Status | Phase | Badge Class |
|--------|-------|-------------|
| Agendado | Pre-Exam | `badge-light-warning` |
| Em Consulta Pré | Pre-Exam | `badge-light-info` |
| Validado | Pre-Exam | `badge-light-success` |
| Avaliação Pre-Sedação | Exam Day | `badge-light-info` |
| Sign-in | Exam Day | `badge-light-info` |
| Em Procedimento | Exam Day | `badge-light-primary` |
| Sign-out | Exam Day | `badge-light-info` |
| Recobro | Post-Exam | `badge-light-warning` |
| Alta | Post-Exam | `badge-light-success` |
| Em Follow-up | Post-Discharge | `badge-light-info` |
| Aguarda Histologia | Post-Discharge | `badge-light-warning` |
| Fechado | Closed | `badge-light-secondary` |
| Cancelado | Cancelled | `badge-light-danger` |

---

## 2. Layout Requirements

### 2.1 Desktop-Only Design
- **Minimum viewport:** 1280px width
- **Maximum content width:** 1600px (container-fluid with padding)
- **No mobile/responsive breakpoints required**
- **Target devices:** Clinical workstations with 1920x1080 or higher resolution

### 2.2 Page Structure
```
┌─────────────────────────────────────────────────────────────────────────┐
│ PAGE HEADER (gradient background #7367f0)                               │
│ - Breadcrumb                                                            │
│ - Page Title with icon                                                  │
│ - FR reference badge                                                    │
├─────────────────────────────────────────────────────────────────────────┤
│ PATIENT BANNER (when applicable)                                        │
│ - Avatar initials, Name, ID, Age, Exam info                             │
│ - Alert badges (allergies, conditions)                                  │
├─────────────────────────────────────────────────────────────────────────┤
│ CONTENT AREA                                                            │
│ - Cards with content                                                    │
│ - Tables with DataTables                                                │
│ - Forms with Bootstrap 4 styling                                        │
├─────────────────────────────────────────────────────────────────────────┤
│ FOOTER ACTIONS (sticky when needed)                                     │
│ - Cancel, Save, Validate buttons                                        │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Screen Inventory

### 3.1 Episode Management (FR-001, FR-022, FR-023, FR-024)
| Screen | File | Description | Status |
|--------|------|-------------|--------|
| Episode List | `episode-list.html` | DataTable with episodes, filters, stats | ✅ Complete |
| Episode Associations | `episode-appointments.html` | Link episodes to appointments/exams/docs, **NEW: Exam Appointments tab for multiple exams, Follow-up tab, Histologic Results tab** | ✅ Updated |

### 3.2 Pre-Exam Consultation (FR-005, FR-006)
| Screen | File | Description | Status |
|--------|------|-------------|--------|
| Consultation List | `consultation-list.html` | List of scheduled consultations | ✅ Complete |
| Consultation Edit | `consultation-edit.html` | Multi-tab form with all data | ✅ Complete |

### 3.3 Nurse Workflow - Exam Day (FR-015 to FR-020)
| Screen | File | Description | Status |
|--------|------|-------------|--------|
| **Nurse Dashboard** | `nurse-dashboard.html` | **NEW: Live DataTable dashboard with workflow indicators, auto-refresh** | ✅ Complete |
| Nurse Workflow | `nurse-workflow.html` | Multi-tab: Pré-Procedimento, Time Out, Sign-Out, Recovery, Discharge (6 tabs). **URL param sync** | ✅ Updated |
| Checklist Before (standalone) | `checklist-before.html` | V/NV/NA pattern checklist | ✅ Complete |
| Recovery (standalone) | `recovery.html` | Aldrete score with vitals | ✅ Complete |
| Discharge (standalone) | `discharge.html` | Discharge criteria and instructions | ✅ Complete |

### 3.4 Anesthesiology Workflow (FR-012 to FR-014)
| Screen | File | Description | Status |
|--------|------|-------------|--------|
| **Anesthesia Dashboard** | `anesthesia-dashboard.html` | **NEW: Live DataTable dashboard with ASA classification, workflow indicators** | ✅ Complete |
| Anesthesia Workflow | `anesthesia-workflow.html` | Multi-tab: **Consulta Pré-Exame (NEW)**, Pre-Assessment, Sign-In, Intra-Procedure, Post-Sedation. **URL param sync** | ✅ Updated |

### 3.5 Post-Discharge (FR-023, FR-024)
| Screen | File | Description | Status |
|--------|------|-------------|--------|
| Follow-up Tab | `episode-appointments.html` | Post-discharge follow-up call form with complication tracking, symptom checklist, satisfaction (new tab in Episode Associations) | ✅ Complete |
| Histologic Results Tab | `episode-appointments.html` | Histologic results per ExamPathology with detailed classification, adenoma/malignant flags (new tab in Episode Associations) | ✅ Complete |

---

## 4. Detailed Screen Specifications

---

### SCREEN-001: Episode List
**File:** `episode-list.html`  
**Requirements:** FR-001  

#### Layout
```
┌─────────────────────────────────────────────────────────────────────────┐
│ PAGE HEADER: "Gestão de Episódios"                                      │
├─────────────────────────────────────────────────────────────────────────┤
│ STATISTICS CARDS (6 cards):                                             │
│ [Total: 127] [Agendados: 45] [Em Consulta: 12] [Em Procedimento: 8]    │
│ [Alta: 52] [Cancelados: 10]                                             │
├─────────────────────────────────────────────────────────────────────────┤
│ FILTER CARD:                                                            │
│ [Date Range] [Status Dropdown] [Exam Type] [Search Text] [Buttons]      │
├─────────────────────────────────────────────────────────────────────────┤
│ DATA TABLE:                                                             │
│ Episode ID | Patient | Exam Date | Exam Type | Estado Enf | Estado Anest│
│ EP-2025-001234 | [Avatar] ALBERTO FERREIRA | 15/12/2025 | Colonoscopia │
│ ...                                                                      │
├─────────────────────────────────────────────────────────────────────────┤
│ STATUS LEGEND                                                           │
└─────────────────────────────────────────────────────────────────────────┘
```

#### Key Components
- **Stats Cards:** Count by status with clickable filtering
- **Patient Cell:** Avatar with initials + name + patient ID
- **Action Buttons:** View episode, Nurse workflow, Anesthesia workflow
- **DataTables:** Portuguese language, 25 rows per page

---

### SCREEN-002: Episode Associations
**File:** `episode-appointments.html`  
**Requirements:** FR-022  

#### Layout
```
┌─────────────────────────────────────────────────────────────────────────┐
│ PAGE HEADER: "Episódio - Associações"                                   │
├───────────────────────────┬─────────────────────────────────────────────┤
│ LEFT COLUMN (4 cols)      │ RIGHT COLUMN (8 cols)                       │
│                           │                                             │
│ Episode Summary Card      │ TABS: Consultas | Marcações Exames | Exames │
│ - Episode ID              │       | Documentos                          │
│ - Created/Exam dates      │                                             │
│ - Status badge            │ Consultas Tab:                              │
│                           │ - Consulta de Preparação [View] [Unlink]   │
│ Patient Info Card         │ - Consulta de Exame [View] [Unlink]        │
│ - Avatar + Name           │                                             │
│ - Patient ID, Age, Sex    │ **Marcações Exames Tab (NEW):**             │
│                           │ - Shows multiple exams for same day        │
│ Workflow Timeline         │ - EDA appointment card (1º Exame)          │
│ - Agendado ✓              │ - Colonoscopia card (2º Exame)             │
│ - Consulta Pré ✓          │ - Summary: total, duration, times          │
│ - Validado ✓              │                                             │
│ - Sign-In ●               │ Exames Tab: Performed exams                 │
│ - Em Procedimento         │ Documents Tab: File uploads                 │
│ - ...                     │ External Reference Card                     │
└───────────────────────────┴─────────────────────────────────────────────┘
```

#### Exam Appointments Tab Features
- **Info Alert:** Indicates episode has multiple exams on same day
- **Appointment Cards:** Each exam with ID, Date/Time, Duration, Room, Doctor, Sedation, Order badge
- **Order Badges:** "1º Exame", "2º Exame" with "Realizar Primeiro" / "Realizar Após EDA"
- **Summary Card:** Total exams, Total duration, Start time, End time

---

### SCREEN-003: Consultation List
**File:** `consultation-list.html`  
**Requirements:** FR-005  

#### Layout
```
┌─────────────────────────────────────────────────────────────────────────┐
│ PAGE HEADER: "Consultas de Preparação"                                  │
├─────────────────────────────────────────────────────────────────────────┤
│ STATISTICS CARDS (4 cards):                                             │
│ [Pendente: 12] [Em Curso: 3] [Completa: 8] [Validada: 45]              │
├─────────────────────────────────────────────────────────────────────────┤
│ FILTER CARD:                                                            │
│ [Desde] [Até] [Nome] [Nº Processo] [Estado] [Pesquisa]                  │
├─────────────────────────────────────────────────────────────────────────┤
│ DATA TABLE:                                                             │
│ Data | Nome | Data Nasc. | Nº Processo | Tipo Exame | Estado | Ações   │
└─────────────────────────────────────────────────────────────────────────┘
```

---

### SCREEN-003B: Nurse Dashboard (NEW)
**File:** `nurse-dashboard.html`  
**Requirements:** FR-015  

#### Layout
```
┌─────────────────────────────────────────────────────────────────────────┐
│ PAGE HEADER: "Dashboard Enfermagem - Dia do Exame" (Primary gradient)   │
│ [LIVE indicator]                               [Date: 15 Dez 2025 14:32]│
├─────────────────────────────────────────────────────────────────────────┤
│ STATISTICS CARDS (6 cards):                                             │
│ [Total Hoje: 24] [Sign-In Pendente: 6] [Em Procedimento: 3]            │
│ [Recobro: 4] [Alta: 11] [Alertas: 3]                                   │
├─────────────────────────────────────────────────────────────────────────┤
│ FILTER CARD:                                                            │
│ [Sala] [Estado] [Tipo Exame] [Alertas] [Pesquisa]                       │
├─────────────────────────────────────────────────────────────────────────┤
│ DATA TABLE (clickable rows):                                            │
│ Hora | Sala | Paciente | Tipo | Workflow(6 dots) | Estado | Alertas | ▶│
│ 08:00| S1   | [Av]ALBERTO..| Col | ●●●○○○ | Em Procedimento | ⚠ | [👁]  │
├─────────────────────────────────────────────────────────────────────────┤
│ LEGEND: Workflow stages + Alert types                                   │
└─────────────────────────────────────────────────────────────────────────┘
```

#### Key Features
- **LIVE indicator:** Red pulsing badge, auto-refresh every 30s
- **Workflow dots:** 6 stages (Consulta → Pré-Procedimento → Timeout → Sign-Out → Recovery → Discharge)
- **Clickable rows:** Navigate to `nurse-workflow.html?tab=<current-stage>`
- **Alert badges:** Allergy (danger), Anticoagulant (warning), Diabetes (info)
- **Stats cards:** Clickable to filter table by status

#### URL Parameter Navigation
| Dashboard State | URL | Tab Activated |
|-----------------|-----|---------------|
| Sign-In Pendente (legacy) | `?tab=signin` | Pré-Procedimento (redirected) |
| Pré-Procedimento | `?tab=pre-procedure` | Pré-Procedimento |
| Em Procedimento | `?tab=timeout` | Time Out |
| Sign-Out | `?tab=signout` | Sign-Out |
| Recobro | `?tab=recovery` | Recobro |
| Alta Pendente | `?tab=discharge` | Alta |

---

### SCREEN-003C: Anesthesia Dashboard (NEW)
**File:** `anesthesia-dashboard.html`  
**Requirements:** FR-012  

#### Layout
```
┌─────────────────────────────────────────────────────────────────────────┐
│ PAGE HEADER: "Dashboard Anestesiologia - Dia do Exame" (Info gradient)  │
│ [LIVE indicator]                               [Date: 15 Dez 2025 14:32]│
├─────────────────────────────────────────────────────────────────────────┤
│ STATISTICS CARDS (6 cards):                                             │
│ [Total Hoje: 24] [Aguarda Avaliação: 6] [Em Sedação: 3]                │
│ [Recobro: 4] [Completos: 11] [ASA III+: 3]                             │
├─────────────────────────────────────────────────────────────────────────┤
│ FILTER CARD:                                                            │
│ [Sala] [Estado] [Classificação ASA] [Plano Sedação] [Pesquisa]          │
├─────────────────────────────────────────────────────────────────────────┤
│ DATA TABLE (clickable rows):                                            │
│ Hora | Sala | Paciente | Tipo | ASA | Sedação | Workflow | Estado | ▶  │
│ 08:00| S1   | [Av]JOSÉ..| Col | II  | Propofol | ●●●○○ | Em Sedação | 🔍│
├─────────────────────────────────────────────────────────────────────────┤
│ LEGEND: Workflow stages + ASA classification + Alert icons              │
└─────────────────────────────────────────────────────────────────────────┘
```

#### Key Features
- **Info color gradient:** `#00cfe8` header (anesthesia screens)
- **ASA badges:** Color-coded (I=green, II=info, III=warning, IV+=danger)
- **Workflow dots:** 5 stages (Consulta Pré → Avaliação → Sign-In → Intra → Pós)
- **Sedation badges:** Propofol (info), Midazolam (secondary), AG (danger)
- **Clickable rows:** Navigate to `anesthesia-workflow.html?tab=<current-stage>`

#### URL Parameter Navigation
| Dashboard State | URL | Tab Activated |
|-----------------|-----|---------------|
| Aguarda Avaliação | `?tab=consulta` | Consulta Pré-Exame |
| Sign-In Pendente | `?tab=signin` | Sign-In Anestésico |
| Em Sedação | `?tab=intra` | Intra-Procedimento |
| Pós-Sedação | `?tab=post` | Pós-Sedação |

---

### SCREEN-004: Consultation Edit Form
**File:** `consultation-edit.html`  
**Requirements:** FR-006  

#### Layout with Sidebar Tabs
```
┌─────────────────────────────────────────────────────────────────────────┐
│ PAGE HEADER: "Consulta de Preparação"                                   │
├─────────────────────────────────────────────────────────────────────────┤
│ PATIENT BANNER:                                                         │
│ [Avatar] ALBERTO FERREIRA DA SILVA | #613682 | 76 anos, M              │
│ Exame: 15/12/2025 | Colonoscopia                        [Em Curso]      │
├──────────────────┬──────────────────────────────────────────────────────┤
│ SIDEBAR (3 cols) │ CONTENT (9 cols)                                     │
│                  │                                                      │
│ ● Dados Gerais ✓ │ TAB CONTENT:                                         │
│ ○ Patologias (3) │                                                      │
│ ○ Medicação (5)  │ DADOS GERAIS:                                        │
│ ○ Suspensões (2) │ [Peso] [Altura] [IMC calculated] [Classificação]    │
│ ○ Alergias (1)   │ [Hábitos Tabágicos] [Hábitos Alcoólicos]            │
│ ○ Preparação     │ [Hábitos Intestinais] [Dieta Especial]              │
│ ○ Av. Anestésica │ [Observações Gerais]                                 │
│ ○ Documentos (2) │                                                      │
│                  │ PATOLOGIAS:                                          │
│ Progress: 6/8    │ [Select dropdown] [Add button]                       │
│ ████████░░       │ Tag chips: HTA ✓ | DM2 ⚠ | DPOC ✓                   │
│                  │                                                      │
│                  │ MEDICAÇÃO HABITUAL:                                  │
│                  │ [Med name] [Dose] [Frequency] [Add]                  │
│                  │ Table: Lisinopril 20mg 1x/dia                        │
│                  │                                                      │
│                  │ SUSPENSÕES:                                          │
│                  │ [Select med] [Suspend from] [Resume on] [Add]        │
│                  │ Table: AAS 100mg | 12/12 - 16/12 | Polipectomia     │
│                  │                                                      │
│                  │ ALERGIAS:                                            │
│                  │ [Name] [Type] [Severity] [Add]                       │
│                  │ Alert: Penicilina - GRAVE - Anafilaxia              │
│                  │                                                      │
│                  │ PREPARAÇÃO:                                          │
│                  │ [Tipo preparação] [Dias dieta]                       │
│                  │ Checkboxes: Instructions delivered                   │
│                  │ [Confirmação telefónica]                             │
│                  │                                                      │
│                  │ AVALIAÇÃO ANESTÉSICA:                                │
│                  │ [ASA] [Mallampati] [Abertura Bucal]                  │
│                  │ [Problemas sedação anterior] [Via aérea difícil]    │
│                  │ [Plano sedação proposto]                             │
│                  │                                                      │
│                  │ DOCUMENTOS:                                          │
│                  │ [Drag & drop upload area]                            │
│                  │ File list with view/download/delete                  │
├──────────────────┴──────────────────────────────────────────────────────┤
│ FOOTER ACTIONS:                                                         │
│ [Cancelar]                              [Gravar] [Validar Consulta]     │
└─────────────────────────────────────────────────────────────────────────┘
```

#### Tab Details

**Tab: Dados Gerais**
- Weight (kg), Height (cm) inputs
- IMC auto-calculated with classification badge
- Smoking/Alcohol habits dropdowns
- Intestinal habits, Diet notes textareas
- General observations textarea

**Tab: Patologias**
- Searchable dropdown with common pathologies
- Tag-style chips showing active pathologies
- Status badges per condition (Controlled, Monitor, Stable)
- Notes textarea

**Tab: Medicação Habitual**
- Add form: Name, Dose, Frequency, Route
- Table with all medications
- Edit/Delete actions per row

**Tab: Suspensões**
- Select from habitual medications
- Date range: Suspend from, Resume on
- Reason field
- Warning table highlighting suspended meds

**Tab: Alergias**
- Add form: Allergy name, Type, Severity
- Danger alert for severe allergies
- Details textarea for reaction description

**Tab: Preparação**
- Preparation type dropdown (Moviprep, Klean-Prep, etc.)
- Diet days dropdown
- Checkboxes for instructions delivered
- Phone confirmation date/time/status

**Tab: Avaliação Anestésica**
- ASA classification dropdown (I-V)
- Mallampati dropdown (I-IV)
- Mouth opening dropdown
- Radio buttons: Previous problems, Difficult airway
- Sedation plan dropdown

**Tab: Documentos**
- Drag & drop upload area (dashed border)
- File list with icon, name, size, date
- Actions: View, Download, Delete

---

### SCREEN-005: Nurse Workflow (Exam Day)
**File:** `nurse-workflow.html`  
**Requirements:** FR-015 to FR-020  

#### Layout with Horizontal Tabs
```
┌─────────────────────────────────────────────────────────────────────────┐
│ PAGE HEADER: "Workflow Enfermagem - Dia do Exame"                       │
├─────────────────────────────────────────────────────────────────────────┤
│ PATIENT BANNER:                                                         │
│ [Avatar] ALBERTO FERREIRA | 76A, M | Colonoscopia | Sala 2              │
│ Alerts: [Penicilina] [Diabético]                    [Em Procedimento]   │
├─────────────────────────────────────────────────────────────────────────┤
│ WORKFLOW TABS:                                                          │
│ [Consulta ✓] [Pré-Procedimento ✓] [Time Out ✓] [Sign-Out ●] [Recobro] [Alta]
├─────────────────────────────────────────────────────────────────────────┤
│ TAB CONTENT:                                                            │
│                                                                         │
│ PRÉ-PROCEDIMENTO (FR-015 — merged Sign-In + Before Procedure):         │
│ Left col (8/12):                                                        │
│ - 7 checklist items Sim/Não/NA (Jejum, Prep Pré-Exame, Próteses,       │
│   Antec. Anestésicos, Complic. Anestésicas, Alergias, Prevenção Queda) │
│ - Terapêutica do Domicílio (Sim/Não + textarea)                        │
│ - Anticoagulação table (4 rows × S/N + Med/Dosagem/Última Admin)       │
│ - Terapêutica administered table (dynamic rows)                         │
│ - Acesso Venoso, Acompanhado por, Observações Enfermagem               │
│ Right col (4/12):                                                       │
│ - Sinais Vitais (vital-card grid + timeline + new-entry form)           │
│ - Documentos Anexos (file upload)                                       │
│                                                                         │
│ TIME OUT (FR-016):                                                      │
│ Warning alert: PAUSA OBRIGATÓRIA                                        │
│ Team present card (Endoscopista, Anestesista, Enfermeiros)             │
│ Mandatory confirmations                                                 │
│                                                                         │
│ SIGN-OUT (FR-017):                                                      │
│ End of procedure checklist                                              │
│ Procedure summary card                                                  │
│                                                                         │
│ RECOBRO (FR-018/019) — Layout matches `recovery.html`:                  │
│ Left col (8/12):                                                        │
│ - Aldrete Score card with 5 `.aldrete-item` criteria:                   │
│   Atividade Motora, Respiração, Circulação, Consciência, SpO2           │
│   Each with 3 clickable `.aldrete-option` cards (score 0/1/2)           │
│   Selected option gets `.selected` class + purple score circle          │
│ - Vitals Timeline: `.vitals-grid` with color-coded `.vital-card`s       │
│   (PA, FC, SpO2, Temp) per time entry (10:45, 10:30, 10:15)            │
│ - New Vitals Entry form (Hora, PA, FC, SpO2, Temp + Registar btn)       │
│ Right col (4/12):                                                       │
│ - `.aldrete-total.ready-discharge` gradient card (score 9/10)           │
│ - Score History table (Hora, Score, Responsável, progress bars)          │
│ - Critérios de Alta checkboxes (rec_crit1–rec_crit4)                    │
│ - Observações textarea                                                  │
│                                                                         │
│ ALTA (FR-020) — Layout matches `discharge.html`:                        │
│ Left col (8/12):                                                        │
│ - Checklist de Alta card with 3 `.checklist-section` groups:            │
│   Critérios Clínicos (6 items: Aldrete≥9, vitals, EVA≤3, náuseas,      │
│     líquidos orais, sem hemorragia) — checkboxes alta_chk1–6            │
│   Critérios Administrativos (2 items: acompanhante, instruções)         │
│     — checkboxes alta_chk7–8 with companion name                        │
│   Condições Obrigatórias 24h (3 items: não conduzir, não operar         │
│     máquinas, não tomar decisões) — checkboxes alta_chk9–11             │
│ - Instruções de Alta card with 4 `.instruction-card` dashed boxes:      │
│   Alimentação, Atividade, Sinais de Alarme, Contactos                   │
│ - Medicação Prescrita table (Paracetamol, Omeprazol)                    │
│ - Seguimento form (Próxima Consulta date + Médico select)               │
│ Right col (4/12):                                                       │
│ - `.discharge-summary` gradient card ("Alta Autorizada")                │
│ - Resumo do Procedimento table (7 fields)                               │
│ - Score Final Aldrete (large 9/10 + progress bar)                       │
│ - Validações card (Enfermeiro + Médico with timestamps)                  │
│ - Imprimir Alta + Confirmar Alta buttons                                │
├─────────────────────────────────────────────────────────────────────────┤
│ FOOTER: [Voltar] [Gravar] [Validar & Avançar]                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

### SCREEN-005b: Episode Associations — Follow-up Tab (NEW)
**File:** `episode-appointments.html` (tab "Follow-up")
**Requirements:** FR-023

#### Layout
```
┌─────────────────────────────────────────────────────────────────────────┐
│ TAB: "Follow-up" (phone-call icon, badge Pendente/Completo)           │
├─────────────────────────────────────────────────────────────────────────┤
│ HEADER: "Follow-up Pós-Alta" + Status badge                           │
│ [Data Contacto] [Hora Contacto] [Contactado por: Ana Santos]          │
├─────────────────────────────────────────────────────────────────────────┤
│ CARD: "Complicações Gerais"                                             │
│ [Complicações após exame: Sim/Não]                                     │
│ [Recorreu a médico/clínica: Sim/Não]                                   │
│ [Recorreu ao serviço de urgências: Sim/Não]                             │
├─────────────────────────────────────────────────────────────────────────┤
│ CARD: "Sintomas Reportados" (2-column grid)                            │
│ [Dor abdominal: S/N] [Dor torácica: S/N]                               │
│ [Febre: S/N]         [Vómitos: S/N]                                    │
│ [Perfuração: S/N]     [Odinofagia/Disfagia: S/N]                       │
│ [Hemorragia Alta: S/N] [Hemorragia Baixa: S/N]                         │
├─────────────────────────────────────────────────────────────────────────┤
│ CARD: "Informação Adicional"                                            │
│ [Necessidade de internamento: Sim/Não]                                 │
│ [Necessidade de transfusão: Sim/Não]                                   │
├─────────────────────────────────────────────────────────────────────────┤
│ CARD: "Satisfação"                                                      │
│ [Satisfação com o serviço: ★★★★☆ (1-5)]                              │
├─────────────────────────────────────────────────────────────────────────┤
│ [Observações: textarea]                                                 │
├─────────────────────────────────────────────────────────────────────────┤
│ FOOTER: [Guardar] [Marcar como Completo]                               │
└─────────────────────────────────────────────────────────────────────────┘
```

#### CSS Added (Sim/Não Toggle)
```css
.toggle-group { display: flex; gap: 0.5rem; }
.toggle-btn { padding: 0.3rem 0.75rem; border: 1px solid var(--input-border); border-radius: 0.357rem; cursor: pointer; }
.toggle-btn.active-yes { background: rgba(40, 199, 111, 0.12); color: var(--success); border-color: var(--success); }
.toggle-btn.active-no { background: rgba(234, 84, 85, 0.12); color: var(--danger); border-color: var(--danger); }
```

---

### SCREEN-005c: Episode Associations — Histologic Results Tab (NEW)
**File:** `episode-appointments.html` (tab "Histologia")
**Requirements:** FR-024

#### Layout
```
┌─────────────────────────────────────────────────────────────────────────┐
│ TAB: "Histologia" (clipboard icon, badge: 3 amostras)                 │
├─────────────────────────────────────────────────────────────────────────┤
│ INFO ALERT: "Resultados histológicos das biópsias realizadas nos      │
│ exames deste episódio. Apenas amostras com Histologia=Sim."           │
├─────────────────────────────────────────────────────────────────────────┤
│ TABLE: Resultados Histológicos                                        │
│ Tipo Amostra | Localização | Nº Amostra | Exame | Resultado |         │
│ Classificação (dropdown) | Displasia | Contagem Adenoma                │
│                                                                       │
│ Pólipo | Colon transverso | 1 | EXM-012344 | [Adenoma T DBG] |       │
│ [Tubular Adenoma ▼] | [DBG] | [1]                                     │
│ Pólipo | Recto | 2 | EXM-012345 | [Hiperplásico] |                     │
│ [Hyperplastic ▼] | [—] | [0]                                          │
│ Biópsia | Antro | 3 | EXM-012344 | [Pendente...] |                     │
│ [Selecionar ▼] | [—] | [—]                                            │
├─────────────────────────────────────────────────────────────────────────┤
│ SUMMARY CARD (light background):                                      │
│ [Total: 3] [Adenomas: 1] [Malignos: 0] [Taxa Adenoma: 33%]            │
├─────────────────────────────────────────────────────────────────────────┤
│ FOOTER: [Guardar] [Marcar Histologia Completa]                         │
└─────────────────────────────────────────────────────────────────────────┘
```

#### HistologicClassification Dropdown Options
```html
<select class="form-control">
    <option value="">Selecionar...</option>
    <option value="1">Normal</option>
    <option value="2">Hiperplásico</option>
    <option value="3">Adenoma Tubular</option>
    <option value="4">Adenoma Viloso</option>
    <option value="5">Adenoma Túbulo-Viloso</option>
    <option value="6">Displasia Baixo Grau (DBG)</option>
    <option value="7">Displasia Alto Grau (DAG)</option>
    <option value="8">Carcinoma</option>
</select>
```

---

### SCREEN-006: Anesthesia Workflow (UPDATED)
**File:** `anesthesia-workflow.html`  
**Requirements:** FR-012 to FR-014  

#### Layout with Horizontal Tabs
```
┌─────────────────────────────────────────────────────────────────────────┐
│ PAGE HEADER: "Workflow Anestesiologia" (info gradient #00cfe8)          │
├─────────────────────────────────────────────────────────────────────────┤
│ PATIENT BANNER:                                                         │
│ [Avatar] ALBERTO FERREIRA | 76A, M | 78kg, 172cm, IMC 26.4             │
│ Alerts: [Penicilina - Anafilaxia] [ASA II] [DM2]     [Em Procedimento] │
├─────────────────────────────────────────────────────────────────────────┤
│ WORKFLOW TABS (5 tabs - NEW tab added):                                 │
│ [Consulta Pré-Exame] [Av. Pré-Sedação ✓] [Sign-In ✓] [Intra ●] [Pós]  │
├─────────────────────────────────────────────────────────────────────────┤
│ TAB CONTENT:                                                            │
│                                                                         │
│ **CONSULTA PRÉ-EXAME (NEW - Read-only from consultation-edit.html):**   │
│ Info alert: "Informação recolhida durante a Consulta de Pré-Exame"     │
│ ┌─────────────────┬─────────────────┐                                  │
│ │ ASA Card        │ Sedation History│                                  │
│ │ [II] Doença     │ [✓] Não         │                                  │
│ │ sistémica lig.  │ Last: 2021      │                                  │
│ ├─────────────────┼─────────────────┤                                  │
│ │ Mallampati Card │ Difficult Airway│                                  │
│ │ [II] Úvula parc.│ [✓] Não         │                                  │
│ ├─────────────────┼─────────────────┤                                  │
│ │ Mouth Opening   │ Sedation Plan   │                                  │
│ │ > 3 dedos       │ [Sedação Prof.] │                                  │
│ │                 │ Propofol/Fent.  │                                  │
│ └─────────────────┴─────────────────┘                                  │
│ Anesthesia Notes Card (with author/date)                               │
│ Warning: "Confirme a avaliação no dia do procedimento"                 │
│                                                                         │
│ AVALIAÇÃO PRÉ-SEDAÇÃO (FR-012):                                         │
│ ASA Classification cards (I-V selectable)                               │
│ Mallampati visual cards (I-IV selectable)                               │
│ Mouth opening, thyromental distance, cervical mobility                  │
│ Difficult airway assessment                                             │
│ Sedation plan (type, primary drug, estimated dose)                      │
│                                                                         │
│ SIGN-IN ANESTÉSICO (FR-013):                                            │
│ Pre-sedation checklist                                                  │
│ Baseline vitals card                                                    │
│                                                                         │
│ INTRA-PROCEDIMENTO (FR-014):                                            │
│ VITALS MONITOR (dark background):                                       │
│ [SpO2: 98%] [FC: 72] [PA: 135/82] [EtCO2: 38]                          │
│                                                                         │
│ Medication Administration:                                              │
│ [Drug] [Dose] [Time] [Route] [Add]                                     │
│ Med cards: Propofol 150mg 08:16 Indução                                │
│            Propofol 30mg 08:25 Bolus                                   │
│            Buscopan 20mg 08:30 Antiespasm.                             │
│                                                                         │
│ Vitals timeline table (every 5 min)                                     │
│                                                                         │
│ Oxygen delivery card                                                    │
│ Intercurrences checklist                                                │
│                                                                         │
│ PÓS-SEDAÇÃO:                                                            │
│ Sedation summary (duration, max level, total drugs)                     │
│ Quality assessment                                                      │
│ Final notes                                                             │
├─────────────────────────────────────────────────────────────────────────┤
│ FOOTER: [Voltar] [Gravar] [Validar & Fechar]                           │
└─────────────────────────────────────────────────────────────────────────┘
```

#### URL Parameter Sync (NEW)
The workflow supports direct tab navigation via URL parameters:

| URL Parameter | Tab Activated | Use Case |
|---------------|---------------|----------|
| `?tab=consulta` | Consulta Pré-Exame | View pre-consultation data |
| `?tab=pre-assessment` | Avaliação Pré-Sedação | Start day-of assessment |
| `?tab=signin` | Sign-In Anestésico | Begin sign-in checklist |
| `?tab=intra` | Intra-Procedimento | Monitor during procedure |
| `?tab=post` | Pós-Sedação | Complete sedation notes |

#### Tab Mapping JavaScript
```javascript
const tabMapping = {
    'consulta': 'tab-consulta',
    'pre-assessment': 'tab-pre-assessment',
    'signin': 'tab-signin',
    'intra': 'tab-intra',
    'post': 'tab-post'
};
```

---

## 5. Component Patterns

### 5.1 Checklist Item (V/NV/NA)
```html
<div class="checklist-item">
    <span class="item-text">1. Confirmação da identidade do paciente</span>
    <div class="item-options">
        <div class="option-btn success active">
            <i data-feather="check"></i>
        </div>
        <div class="option-btn danger">
            <i data-feather="x"></i>
        </div>
        <div class="option-btn warning">NA</div>
    </div>
</div>
```

### 5.2 Patient Banner
```html
<div class="patient-banner">
    <div class="d-flex align-items-center">
        <div class="patient-avatar mr-3">AF</div>
        <div class="flex-grow-1">
            <h5 class="mb-1">ALBERTO FERREIRA DA SILVA</h5>
            <div class="text-muted">
                <span class="mr-3">#613682</span>
                <span class="mr-3">76 anos, M</span>
                <span>Colonoscopia</span>
            </div>
        </div>
        <div class="text-right">
            <span class="badge badge-light-info badge-pill">Em Curso</span>
        </div>
    </div>
</div>
```

### 5.3 Stats Card
```html
<div class="card">
    <div class="card-body">
        <div class="d-flex justify-content-between">
            <div>
                <h2 class="font-weight-bold mb-0" style="color: var(--primary);">45</h2>
                <span class="text-muted">Agendados</span>
            </div>
            <div class="avatar bg-light-primary">
                <i data-feather="calendar"></i>
            </div>
        </div>
    </div>
</div>
```

### 5.4 Alert Badge (Allergy/Condition)
```html
<span class="alert-badge allergy">
    <i data-feather="alert-triangle"></i>
    Penicilina
</span>
<span class="alert-badge diabetes">
    <i data-feather="droplet"></i>
    Diabético
</span>
```

---

## 6. File Index

| File | Screen | Requirements | Lines | Status |
|------|--------|--------------|-------|--------|
| `index.html` | Navigation Hub | - | ~500 | Updated |
| `episode-list.html` | Episode List | FR-001 | ~300 | Complete |
| `episode-appointments.html` | Episode Associations | FR-022, FR-023, FR-024 | ~1100 | **Updated** |
| `consultation-list.html` | Consultation List | FR-005 | ~350 | Complete |
| `consultation-edit.html` | Consultation Edit | FR-006 | ~950 | Complete |
| `nurse-dashboard.html` | **Nurse Dashboard (LIVE)** | FR-015 | ~550 | **NEW** |
| `nurse-workflow.html` | Nurse Workflow | FR-015-020 | ~2100 | **Updated** |
| `anesthesia-dashboard.html` | **Anesthesia Dashboard (LIVE)** | FR-012 | ~550 | **NEW** |
| `anesthesia-workflow.html` | Anesthesia Workflow | FR-012-014 | ~1050 | **Updated** |
| `checklist-before.html` | Pre-Procedure Checklist | FR-015 | ~250 | Complete |
| `recovery.html` | Aldrete Recovery | FR-018/019 | ~350 | Complete |
| `discharge.html` | Discharge Workflow | FR-020 | ~400 | Complete |

---

## 7. CDN Resources

```html
<!-- Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet">

<!-- Bootstrap 4.6 -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css" rel="stylesheet">

<!-- Feather Icons -->
<script src="https://cdn.jsdelivr.net/npm/feather-icons/dist/feather.min.js"></script>

<!-- jQuery + Bootstrap JS -->
<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/js/bootstrap.bundle.min.js"></script>

<!-- DataTables (when needed) -->
<link href="https://cdn.datatables.net/1.11.5/css/dataTables.bootstrap4.min.css" rel="stylesheet">
<script src="https://cdn.datatables.net/1.11.5/js/jquery.dataTables.min.js"></script>
<script src="https://cdn.datatables.net/1.11.5/js/dataTables.bootstrap4.min.js"></script>
```

---

## Changelog

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2025-01-05 | Initial version with mobile-first approach |
| 2.0 | 2025-01-15 | Updated to desktop-only layout, correct Progastro styling (Bootstrap 4, #7367f0, Feather Icons), added all new screens |
| 2.1 | 2026-02-06 | **NEW:** Added `nurse-dashboard.html` - Live DataTable dashboard for nurses with workflow indicators, stats cards, filters, auto-refresh. **NEW:** Added `anesthesia-dashboard.html` - Live DataTable dashboard for anesthesiologists with ASA classification, sedation plans, workflow stages. **UPDATED:** `nurse-workflow.html` - Added URL parameter sync (`?tab=`) for dashboard-to-workflow navigation. **UPDATED:** `anesthesia-workflow.html` - Added new "Consulta Pré-Exame" tab showing pre-consultation anesthesia data (ASA, Mallampati, sedation plan, notes), added URL parameter sync. **UPDATED:** `episode-appointments.html` - Added "Marcações Exames" tab for episodes with multiple exams on same day (EDA + Colonoscopia example), order badges, summary card. **UPDATED:** `episode-list.html` - Table rows now clickable to open `episode-appointments.html`, action buttons with `stopPropagation()`. |
| 2.2 | 2026-02-06 | **UPDATED:** `episode-appointments.html` - "Consulta de Preparação" card now clickable to navigate to `consultation-edit.html` with cursor pointer, tooltip, and `stopPropagation()` on action buttons. |
| 2.3 | 2026-02-07 | **UPDATED:** `nurse-workflow.html` — **Recobro tab** completely replaced with `recovery.html` layout: `.aldrete-item` clickable option cards (5 criteria × 3 options), `.vitals-grid` color-coded timeline (3 time entries), new vitals entry form, `.aldrete-total.ready-discharge` score card, Score History table, Critérios de Alta checkboxes, Observações textarea. Added CSS: `.aldrete-total/.ready-discharge`, `.aldrete-item/.item-header/.item-options`, `.aldrete-option/.selected/.score-value`. **Alta tab** completely replaced with `discharge.html` layout: `.checklist-section` groups (Critérios Clínicos 6 items, Administrativos 2 items, Condições Obrigatórias 3 items) with Bootstrap custom checkboxes (IDs `alta_chk1`–`alta_chk11`), `.instruction-card` dashed boxes (Alimentação, Atividade, Sinais de Alarme, Contactos), Medicação Prescrita table, Seguimento form, `.discharge-summary` gradient card, Resumo do Procedimento, Score Final Aldrete, Validações, Imprimir/Confirmar buttons. Added CSS: `.checklist-section/.section-header/.section-body`, `.checklist-item.checked`, `.discharge-summary`, `.instruction-card`. |
| 2.4 | 2026-02-07 | **NEW FEATURES:** `episode-appointments.html` — Added **Follow-up tab** (FR-023): post-discharge follow-up call form with Complicações Gerais (3 Sim/Não toggles), Sintomas Reportados (8 Sim/Não toggles in 2-col grid: Dor abdominal, Dor torácica, Febre, Vómitos, Perfuração, Odinofagia/Disfagia, Hemorragia Alta, Hemorragia Baixa), Informação Adicional (Internamento, Transfusão), Satisfação rating (1-5 stars), Observações textarea, contact date/time/user log. Added `.toggle-btn/.active-yes/.active-no`, `.satisfaction-stars` CSS. Added **Histologia tab** (FR-024): table of ExamPathology specimens (Histology=true only) with editable Resultado text, Classificação dropdown (8 categories: Normal, Hiperplásico, Adenoma Tubular/Viloso/Túbulo-Viloso, Displasia DBG/DAG, Carcinoma), Displasia grade, Contagem Adenoma. Summary statistics card (Total Amostras, Adenomas, Malignos, Taxa Adenoma). Added **2 new workflow timeline items** for "Follow-up" and "Resultados Histológicos" as parallel post-discharge sub-states after Alta. **UPDATED:** Status Badge Mapping with `Em Follow-up` (`badge-light-info`) and `Aguarda Histologia` (`badge-light-warning`). FR badge updated to FR-022, FR-023, FR-024. |