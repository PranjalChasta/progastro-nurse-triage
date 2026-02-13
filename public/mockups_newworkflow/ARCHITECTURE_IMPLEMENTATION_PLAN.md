# Progastro Nurse Triage Module — Architecture & Implementation Plan

**Version:** 1.0  
**Date:** 2026-02-07  
**Status:** Approved  
**Author:** Architecture Planning Session  

---

## 1. Executive Summary

Build the Nurse Triage module as a **separate solution** (`Progastro.Triage.sln`) with a **.NET 10 LTS API** backend and **React 19 + Vite + TypeScript** SPA frontend. It connects to **Progastro's existing SQL Server database** — same tables, same `[dbo]` schema. Database migrations go into the **existing `Progastro.Migrations` project** (inside `Progastro.sln`) using FluentMigrator with raw SQL. The API uses **EF Core 10 for mapping only** (no EF migrations). Authentication reuses Progastro-API's **JWT tokens** (shared signing key). **SignalR** pushes real-time workflow state changes. The frontend uses **shadcn/ui + Tailwind CSS v4** with **TanStack Query v5** for server state (invalidated by SignalR events) and **Zustand** for UI state.

**Not microservices** — a modular monolith sharing one database.

---

## 2. Key Decisions Log

| Decision | Chosen | Over | Rationale |
|----------|--------|------|-----------|
| Solution structure | Separate `.sln` | Same `.sln` / Hybrid | .NET FW 4.8 and .NET 10 cannot share a solution |
| Backend | .NET 10 LTS (C#) | Node.js | Shared ecosystem with Progastro-API, same DB/auth patterns |
| Frontend | React 19 + Vite + TS (SPA) | Next.js / Vue / Blazor | Fast builds, SPA (no SSR needed for internal module), AI-friendly |
| UI library | shadcn/ui + Tailwind CSS v4 | MUI (Vuexy) | Best for AI vibe coding, lightweight, copy-paste components |
| ORM | EF Core 10 (mapping only) | Dapper / EF Core + migrations | Maps to tables created by FluentMigrator; no EF migrations |
| Migrations | Existing `Progastro.Migrations` | New FM project | All DDL in one place, same `.bat` runner, same conventions |
| Database | Same SQL Server, same `[dbo]` schema | Separate DB / separate schema | FK to existing Progastro tables, single source of truth |
| Auth | Shared JWT (same signing key) | Keycloak OIDC / Separate auth | Zero new infra; upgrade to Keycloak when Progastro migrates |
| Real-time | SignalR | WebSockets / SSE | Already in Progastro, first-class .NET + React support, Groups feature |
| Server state | TanStack Query v5 | Redux Toolkit | Cache + auto-refetch + SignalR invalidation, less boilerplate, AI-friendly |
| Client state | Zustand | Redux / Context API | Minimal, 3-line stores, AI generates fluently |
| Forms | React Hook Form + Zod | Formik / manual | Type-safe validation, AI-friendly, lightweight |
| Tables | TanStack Table | AG Grid / DataTables | Headless, shadcn/ui integration, AI-friendly |
| Routing | React Router v7 | TanStack Router | Standard, well-known by AI tools |
| Logging | Serilog | NLog | Modern structured logging for .NET 10 |
| CQRS | CQRS-lite + MediatR | Full CQRS + Event Sourcing | Clean separation without event bus complexity |

---

## 3. Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Runtime** | .NET 10 LTS | Latest |
| **API Framework** | ASP.NET Core Web API | 10.x |
| **Real-time** | ASP.NET Core SignalR | 10.x |
| **ORM** | Entity Framework Core (mapping only) | 10.x |
| **Mediator** | MediatR | Latest |
| **Validation** | FluentValidation | Latest |
| **Logging** | Serilog | Latest |
| **API Docs** | Swashbuckle / Swagger | Latest |
| **Auth** | JWT Bearer (`Microsoft.AspNetCore.Authentication.JwtBearer`) | 10.x |
| **Frontend** | React | 19.x |
| **Build** | Vite | Latest |
| **Language** | TypeScript | 5.x |
| **UI Components** | shadcn/ui | Latest |
| **CSS** | Tailwind CSS | v4 |
| **Server State** | TanStack Query | v5 |
| **Client State** | Zustand | Latest |
| **Forms** | React Hook Form + Zod | Latest |
| **Tables** | TanStack Table | v8 |
| **Router** | React Router | v7 |
| **SignalR Client** | @microsoft/signalr | Latest |
| **HTTP Client** | Axios | Latest |
| **Database** | SQL Server (Progastro's existing) | — |
| **Migrations** | FluentMigrator 2.0.7 (in Progastro.Migrations) | 2.0.7 |

---

## 4. Solution Structure

```
Progastro.Triage/                          # NEW REPO / FOLDER
├── Progastro.Triage.sln
│
├── src/
│   ├── Progastro.Triage.Domain/           # Pure C#, zero dependencies
│   │   ├── Entities/
│   │   │   ├── Episode.cs
│   │   │   ├── NurseConsultation.cs
│   │   │   ├── AldreteScore.cs
│   │   │   ├── SignInChecklist.cs
│   │   │   ├── TimeOutChecklist.cs
│   │   │   ├── SignOutChecklist.cs
│   │   │   ├── HomeMedication.cs
│   │   │   ├── SuspendingMedication.cs
│   │   │   ├── EpisodeFollowup.cs
│   │   │   ├── EpisodeStatusHistory.cs
│   │   │   ├── EpisodeStaff.cs
│   │   │   ├── EpisodeNote.cs
│   │   │   └── EpisodeMotive.cs
│   │   ├── Enums/
│   │   │   ├── EpisodeStatus.cs           # 14 states
│   │   │   ├── ConsultationStatus.cs      # 4 states
│   │   │   └── HistologicClassification.cs
│   │   ├── Events/
│   │   │   ├── EpisodeStatusChangedEvent.cs
│   │   │   ├── ConsultationStatusChangedEvent.cs
│   │   │   └── AldreteScoreRecordedEvent.cs
│   │   ├── ValueObjects/
│   │   │   ├── VitalSigns.cs
│   │   │   └── ManchesterScore.cs
│   │   └── Interfaces/
│   │       ├── IEpisodeRepository.cs
│   │       └── IConsultationRepository.cs
│   │
│   ├── Progastro.Triage.Application/      # Use cases, DTOs, MediatR handlers
│   │   ├── Commands/
│   │   │   ├── Episodes/
│   │   │   │   ├── TransitionEpisodeStatusCommand.cs
│   │   │   │   ├── CreateEpisodeCommand.cs
│   │   │   │   └── CancelEpisodeCommand.cs
│   │   │   ├── Consultations/
│   │   │   │   ├── CreateConsultationCommand.cs
│   │   │   │   └── UpdateConsultationCommand.cs
│   │   │   ├── Checklists/
│   │   │   │   ├── CompleteSignInCommand.cs
│   │   │   │   ├── CompleteTimeOutCommand.cs
│   │   │   │   └── CompleteSignOutCommand.cs
│   │   │   ├── Recovery/
│   │   │   │   ├── RecordAldreteScoreCommand.cs
│   │   │   │   └── DischargePatientCommand.cs
│   │   │   └── Followup/
│   │   │       ├── RecordFollowupCommand.cs
│   │   │       └── RecordHistologyCommand.cs
│   │   ├── Queries/
│   │   │   ├── GetEpisodeListQuery.cs
│   │   │   ├── GetEpisodeDetailQuery.cs
│   │   │   ├── GetDashboardStatsQuery.cs
│   │   │   ├── GetConsultationListQuery.cs
│   │   │   └── GetConsultationDetailQuery.cs
│   │   ├── DTOs/
│   │   ├── Validators/
│   │   ├── Mappings/                      # AutoMapper profiles
│   │   └── Interfaces/
│   │       └── INotificationService.cs    # For SignalR abstraction
│   │
│   ├── Progastro.Triage.Infrastructure/   # EF Core, Repos, SignalR, JWT
│   │   ├── Data/
│   │   │   ├── TriageDbContext.cs          # Mapping only, no EF migrations
│   │   │   ├── Configurations/            # IEntityTypeConfiguration<T> per entity
│   │   │   └── ReadOnlyEntities/          # EF mappings for existing Progastro tables (read-only)
│   │   │       ├── Patient.cs
│   │   │       ├── User.cs
│   │   │       ├── Appointment.cs
│   │   │       ├── Exam.cs
│   │   │       ├── Doctor.cs
│   │   │       ├── Nurse.cs
│   │   │       ├── Room.cs
│   │   │       └── ExamType.cs
│   │   ├── Repositories/
│   │   ├── Hubs/
│   │   │   └── TriageHub.cs
│   │   ├── Services/
│   │   │   └── SignalRNotificationService.cs
│   │   └── Auth/
│   │       └── JwtConfiguration.cs        # Shared signing key config
│   │
│   └── Progastro.Triage.Api/             # ASP.NET Core Web API entry point
│       ├── Controllers/
│       │   ├── EpisodesController.cs
│       │   ├── ConsultationsController.cs
│       │   ├── ChecklistsController.cs
│       │   ├── DashboardController.cs
│       │   ├── RecoveryController.cs
│       │   └── FollowupsController.cs
│       ├── Middleware/
│       │   ├── GlobalExceptionHandler.cs
│       │   └── CorrelationIdMiddleware.cs
│       ├── Program.cs
│       ├── appsettings.json               # Connection string + JWT config (same keys)
│       └── appsettings.Development.json
│
├── client/                                # React + Vite SPA
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   ├── index.html
│   └── src/
│       ├── main.tsx                       # Entry point
│       ├── App.tsx                        # Router setup
│       ├── components/
│       │   ├── ui/                        # shadcn/ui components (Button, Badge, Card, Table, etc.)
│       │   ├── layout/
│       │   │   ├── AppLayout.tsx          # Sidebar + header + content area
│       │   │   ├── PatientBanner.tsx      # Reusable patient info banner
│       │   │   └── PageHeader.tsx         # Gradient header with breadcrumb
│       │   └── shared/
│       │       ├── StatusBadge.tsx        # Episode/Consultation status badges
│       │       ├── WorkflowDots.tsx       # 6-dot workflow progress indicator
│       │       ├── LiveIndicator.tsx      # Pulsing red LIVE badge
│       │       └── AlertBadges.tsx        # Allergy, Anticoagulant, Diabetes alerts
│       ├── features/
│       │   ├── auth/
│       │   │   ├── LoginPage.tsx
│       │   │   ├── useAuth.ts            # Auth context + JWT management
│       │   │   └── ProtectedRoute.tsx
│       │   ├── dashboard/
│       │   │   ├── NurseDashboard.tsx     # SCREEN-003B
│       │   │   └── AnesthesiaDashboard.tsx # SCREEN-003C
│       │   ├── episodes/
│       │   │   ├── EpisodeList.tsx        # SCREEN-001
│       │   │   ├── EpisodeDetail.tsx      # SCREEN-002
│       │   │   └── EpisodeTimeline.tsx    # Workflow timeline component
│       │   ├── consultations/
│       │   │   ├── ConsultationList.tsx   # SCREEN-003
│       │   │   └── ConsultationEdit.tsx   # SCREEN-004 (multi-tab form)
│       │   ├── workflow/
│       │   │   ├── NurseWorkflow.tsx      # SCREEN-005 (6 tabs)
│       │   │   └── AnesthesiaWorkflow.tsx # SCREEN-006 (5 tabs)
│       │   ├── recovery/
│       │   │   ├── RecoveryForm.tsx       # Aldrete score + vitals
│       │   │   └── DischargeForm.tsx      # Discharge criteria
│       │   └── followup/
│       │       ├── FollowupForm.tsx       # Post-discharge call
│       │       └── HistologyForm.tsx      # Histologic results
│       ├── hooks/
│       │   ├── useSignalR.ts             # SignalR connection + query invalidation
│       │   └── useWorkflowTransition.ts  # Optimistic status transitions
│       ├── lib/
│       │   ├── api.ts                    # Axios instance with JWT interceptor
│       │   ├── queryClient.ts            # TanStack Query client config
│       │   ├── queryKeys.ts              # Centralized query key factory
│       │   └── signalr.ts               # SignalR connection setup
│       ├── stores/
│       │   ├── uiStore.ts               # Sidebar state, modal visibility (Zustand)
│       │   └── filterStore.ts           # Dashboard/list filter persistence (Zustand)
│       └── types/
│           ├── episode.ts
│           ├── consultation.ts
│           ├── checklist.ts
│           └── api.ts                    # API response/request types
│
└── tests/
    ├── Progastro.Triage.Api.Tests/
    ├── Progastro.Triage.Application.Tests/
    └── client/                           # Vitest for frontend
```

---

## 5. Database Strategy

### 5.1 Location & Schema
- **Same SQL Server instance** as Progastro
- **Same database** as Progastro
- **Same `[dbo]` schema** — new tables coexist with existing Progastro tables
- FK references to existing tables: `Patients`, `Users`, `Appointments`, `Exams`, `Doctors`, `Nurses`, `Rooms`, `ExamTypes`, `ExecutingEntities`

### 5.2 Existing Progastro Tables Referenced (Read-Only from Triage API)

| Table | PK | Used For |
|-------|-----|----------|
| `[dbo].[Patients]` | `PatientId` (int) | Patient demographics |
| `[dbo].[Users]` | `UserId` (int) | Staff who performed actions |
| `[dbo].[Appointments]` | `AppointmentId` (int) | Scheduled exam appointments |
| `[dbo].[Exams]` | `ExamId` (int) | Performed exam records |
| `[dbo].[Doctors]` | `DoctorId` (int) | Doctor info (has UserId FK) |
| `[dbo].[Nurses]` | `NurseId` (int) | Nurse info (has UserId FK) |
| `[dbo].[Rooms]` | `RoomId` (int) | Exam rooms |
| `[dbo].[ExamTypes]` | `ExamTypeId` (int) | Procedure types |
| `[dbo].[ExecutingEntities]` | `ExecutingEntityId` (int) | Clinical entities |
| `[dbo].[Roles]` | `Id` (int) | User roles |
| `[dbo].[UserRoles]` | (junction) | User-Role mapping |

### 5.3 New Tables (Created via FluentMigrator)

**Episode Core:**
- `[dbo].[Episodes]` — PK `EpisodeId BIGINT IDENTITY`, FK to Patients, ExecutingEntities
- `[dbo].[EpisodeStatus]` — Lookup: 14 statuses with Phase grouping
- `[dbo].[EpisodeStatusHistory]` — Audit trail, FK to Episodes, Users
- `[dbo].[EpisodeAppointments]` — Junction: Episodes ↔ Appointments
- `[dbo].[EpisodeExams]` — Junction: Episodes ↔ Exams
- `[dbo].[EpisodeStaff]` — FK to Episodes, Users (role assignment per episode)
- `[dbo].[EpisodeNotes]` — FK to Episodes, Users
- `[dbo].[EpisodeMotives]` — FK to Episodes
- `[dbo].[EpisodeDiagnosis]` — FK to Episodes

**Nurse Consultation:**
- `[dbo].[NurseTrialConsultation]` — 30+ fields (vitals, pathology flags, smoking, scheduling)
- `[dbo].[NurseTrialHomeMedication]` — FK to NurseTrialConsultation
- `[dbo].[NurseTrialSuspendingMedication]` — FK to NurseTrialConsultation
- `[dbo].[NurseTrialAuxiliaryMethods]` — FK to NurseTrialConsultation
- `[dbo].[NurseTrialPreparations]` — FK to NurseTrialConsultation
- `[dbo].[NurseTrialVerifications]` — FK to NurseTrialConsultation
- `[dbo].[NurseTrialConsultationAppointments]` — Junction

**WHO Checklists:**
- `[dbo].[SignInChecklist]` — FK to Episodes
- `[dbo].[TimeOutChecklist]` — FK to Episodes
- `[dbo].[SignOutChecklist]` — FK to Episodes

**Recovery & Discharge:**
- `[dbo].[AldreteScore]` — 5 criteria (0-2 each), total 0-10, FK to Episodes

**Post-Discharge:**
- `[dbo].[EpisodeFollowup]` — Complications, symptoms, satisfaction (18+ fields)
- `[dbo].[HistologicClassification]` — 8-category lookup

**Lookup/Seed Tables:**
- `[dbo].[AuxiliaryMethods]`
- `[dbo].[Preparations]`
- `[dbo].[VerificationTypes]`

### 5.4 Migration Conventions (MUST FOLLOW)

All migrations go into **`Progastro.Migrations/DatabaseMigrations/`** in the existing `Progastro.sln`:

```csharp
using FluentMigrator;
using System;

namespace Progastro.Migrations._2026.m202602
{
    [Migration(20260207120000)]
    public class CreateEpisodesTable : Migration
    {
        public static string query = @"
            SET ANSI_NULLS ON
            GO
            CREATE TABLE [dbo].[Episodes] (
                [EpisodeId] BIGINT IDENTITY(1,1) NOT NULL,
                [PatientId] INT NOT NULL,
                [EpisodeStatusId] INT NOT NULL,
                ...
                CONSTRAINT [PK_Episodes] PRIMARY KEY CLUSTERED ([EpisodeId]),
                CONSTRAINT [FK_Episodes_Patients] FOREIGN KEY ([PatientId])
                    REFERENCES [dbo].[Patients] ([PatientId]),
                ...
            )
            GO
        ";

        public override void Up()
        {
            Execute.Sql(query);
        }

        public override void Down()
        {
            throw new NotImplementedException();
        }
    }
}
```

**Rules:**
- Folder: `DatabaseMigrations/mYYYYMM/`
- File: `{YYYYMMDDHHmmss}_{Description}.cs`
- Namespace: `Progastro.Migrations._YYYY.mYYYYMM`
- Attribute: `[Migration(timestamp)]`
- **Always raw T-SQL** via `Execute.Sql(query)` — never use FluentMigrator fluent API
- `Down()` always throws `NotImplementedException()`
- **Manually add** `<Compile Include="...">` to `Progastro.Migrations.csproj`
- Run via existing `.bat` files (builds DLL → `Migrate.exe` executes against SQL Server)

### 5.5 EF Core Mapping (No Migrations)

`TriageDbContext` maps to tables created by FluentMigrator. **Never use `Add-Migration` or `Update-Database`.**

```csharp
public class TriageDbContext : DbContext
{
    // New triage tables (read-write)
    public DbSet<Episode> Episodes { get; set; }
    public DbSet<NurseConsultation> NurseConsultations { get; set; }
    // ...

    // Existing Progastro tables (READ-ONLY — never insert/update)
    public DbSet<Patient> Patients { get; set; }
    public DbSet<User> Users { get; set; }
    // ...

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // Map to existing dbo tables
        modelBuilder.Entity<Patient>().ToTable("Patients", "dbo");
        modelBuilder.Entity<Episode>().ToTable("Episodes", "dbo");
        // ... configurations via IEntityTypeConfiguration<T>
    }
}
```

---

## 6. Authentication Flow

### 6.1 Shared JWT Architecture

```
┌──────────────┐     POST /api/account/login     ┌──────────────────┐
│  Triage SPA  │ ────────────────────────────────→│  Progastro-API   │
│  (React)     │ ←──────────────────────────────  │  (.NET 8)        │
│              │     JWT { userId, roles[] }       │  Issues JWT      │
│              │                                   └──────────────────┘
│              │     GET /api/episodes              ┌──────────────────┐
│              │  + Authorization: Bearer <JWT>     │  Triage API      │
│              │ ────────────────────────────────→  │  (.NET 10)       │
│              │ ←──────────────────────────────    │  Validates JWT   │
└──────────────┘     { episodes: [...] }           │  (same key)      │
                                                   └──────────────────┘
```

### 6.2 Configuration
- **Same signing key**: both APIs read the same `Jwt:Key`, `Jwt:Issuer`, `Jwt:Audience` 
- **Same user roles**: `Administrator`, `Doctor`, `Employee`, `Nurse`, `ServiceTech`, `Anesthesiologist`
- **Triage API** validates tokens with `AddAuthentication().AddJwtBearer()` using identical token validation parameters
- **No new user management** — users managed in Progastro, tokens issued by Progastro-API

### 6.3 Frontend Auth
1. Login page POSTs credentials to Progastro-API `/api/account/login`
2. JWT stored in memory (React state) + optional `httpOnly` cookie for persistence
3. Axios interceptor attaches `Authorization: Bearer <token>` to all Triage API calls
4. Role-based UI: decode JWT claims → show/hide features based on user role
5. Token refresh: re-authenticate when token expires (or implement refresh token later)

### 6.4 Future Migration Path
When Progastro migrates to modern framework → introduce **Keycloak** as centralized OIDC provider. All apps redirect to Keycloak for login. Minimal changes to Triage API (swap JWT config to validate Keycloak-issued tokens).

---

## 7. Real-Time Architecture (SignalR)

### 7.1 Hub Design

```csharp
[Authorize]
public class TriageHub : Hub
{
    // Client joins episode-specific group
    public async Task JoinEpisode(long episodeId)
        => await Groups.AddToGroupAsync(Context.ConnectionId, $"episode-{episodeId}");

    public async Task LeaveEpisode(long episodeId)
        => await Groups.RemoveFromGroupAsync(Context.ConnectionId, $"episode-{episodeId}");

    // Client joins dashboard broadcast group
    public async Task JoinDashboard()
        => await Groups.AddToGroupAsync(Context.ConnectionId, "dashboard");
}
```

### 7.2 Event Flow

```
1. Nurse clicks "Advance Status" in UI
2. API: TransitionEpisodeStatusCommand executes
3. API: DB updated, EpisodeStatusChangedEvent raised (MediatR)
4. API: Event handler broadcasts via SignalR:
   - To group "episode-{id}": { event: "EpisodeStatusChanged", episodeId, newStatus, changedBy, timestamp }
   - To group "dashboard": { event: "DashboardUpdated", summaryCounts }
5. Frontend: useSignalR hook receives event
6. Frontend: queryClient.invalidateQueries({ queryKey: ['episode', id] })
7. Frontend: TanStack Query auto-refetches → UI updates in <1 second
```

### 7.3 React Hook Pattern

```typescript
// hooks/useSignalR.ts
function useSignalR() {
  const queryClient = useQueryClient();
  
  useEffect(() => {
    const connection = new HubConnectionBuilder()
      .withUrl("/hubs/triage", { accessTokenFactory: () => getToken() })
      .withAutomaticReconnect()
      .build();

    connection.on("EpisodeStatusChanged", (data) => {
      queryClient.invalidateQueries({ queryKey: ['episode', data.episodeId] });
      queryClient.invalidateQueries({ queryKey: ['episodes'] }); // list
    });

    connection.on("DashboardUpdated", () => {
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    });

    connection.start();
    return () => { connection.stop(); };
  }, []);
}
```

---

## 8. Frontend Architecture

### 8.1 Design System Translation

The UI mockups (UI_MOCKUP_SPECIFICATIONS.md) were designed for Bootstrap 4 / Vuexy v2.0. Translation to shadcn/ui + Tailwind CSS:

| Mockup Element | Bootstrap 4 / Vuexy | shadcn/ui + Tailwind |
|---------------|---------------------|----------------------|
| Cards | `.card .card-body` | `<Card>` component |
| Badges | `.badge .badge-light-*` | `<Badge variant="...">` with custom variants |
| Tables | DataTables.js | TanStack Table + shadcn `<Table>` |
| Forms | Bootstrap 4 form groups | React Hook Form + shadcn `<Input>`, `<Select>`, `<Checkbox>` |
| Buttons | `.btn .btn-primary` | `<Button variant="default">` |
| Tabs | Bootstrap 4 tabs | shadcn `<Tabs>` |
| Modals | Bootstrap 4 modal | shadcn `<Dialog>` |
| Dropdowns | Select2 | shadcn `<Combobox>` or `<Select>` |
| Icons | Feather Icons | Lucide Icons (shadcn default, Feather-compatible) |
| Font | Montserrat | Montserrat (via Google Fonts, same) |

### 8.2 Color Palette (Preserved from Progastro)

```typescript
// tailwind.config.ts — extend with Progastro colors
const colors = {
  primary:   { DEFAULT: '#7367f0', light: 'rgba(115,103,240,0.12)' },
  success:   { DEFAULT: '#28c76f', light: 'rgba(40,199,111,0.12)' },
  warning:   { DEFAULT: '#ff9f43', light: 'rgba(255,159,67,0.12)' },
  danger:    { DEFAULT: '#ea5455', light: 'rgba(234,84,85,0.12)' },
  info:      { DEFAULT: '#00cfe8', light: 'rgba(0,207,232,0.12)' },
  secondary: { DEFAULT: '#82868b' },
  body:      '#6e6b7b',
  heading:   '#5e5873',
  background:'#f8f8f8',
};
```

### 8.3 Routes

| Route | Component | Mockup Screen |
|-------|-----------|---------------|
| `/login` | `LoginPage` | — |
| `/dashboard/nurse` | `NurseDashboard` | SCREEN-003B |
| `/dashboard/anesthesia` | `AnesthesiaDashboard` | SCREEN-003C |
| `/episodes` | `EpisodeList` | SCREEN-001 |
| `/episodes/:id` | `EpisodeDetail` | SCREEN-002 |
| `/consultations` | `ConsultationList` | SCREEN-003 |
| `/consultations/:id` | `ConsultationEdit` | SCREEN-004 |
| `/episodes/:id/nurse-workflow` | `NurseWorkflow` | SCREEN-005 (6 tabs) |
| `/episodes/:id/anesthesia-workflow` | `AnesthesiaWorkflow` | SCREEN-006 (5 tabs) |
| `/episodes/:id/recovery` | `RecoveryForm` | Standalone |
| `/episodes/:id/discharge` | `DischargeForm` | Standalone |
| `/episodes/:id/followup` | `FollowupForm` | Tab in SCREEN-002 |
| `/episodes/:id/histology` | `HistologyForm` | Tab in SCREEN-002 |

### 8.4 State Management Pattern

```
┌─────────────────────────────────────────────────────────┐
│                    React Components                       │
│                                                           │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────────┐  │
│  │ TanStack     │  │ Zustand      │  │ useSignalR    │  │
│  │ Query        │  │ Stores       │  │ Hook          │  │
│  │              │  │              │  │               │  │
│  │ Server state │  │ UI state     │  │ Invalidates   │  │
│  │ (episodes,   │  │ (sidebar,    │  │ TanStack      │  │
│  │  dashboard,  │  │  modals,     │  │ Query cache   │  │
│  │  patients)   │  │  filters)    │  │ on events     │  │
│  └──────┬───────┘  └──────────────┘  └───────┬───────┘  │
│         │                                      │          │
│         └───── Axios (JWT) ──→ Triage API ←────┘          │
│                                     ↕ SignalR             │
└─────────────────────────────────────────────────────────┘
```

---

## 9. Episode Workflow State Machine

### 9.1 Status Enum (14 States)

```
ID  Status                   Phase           Badge
──  ──────────────────────   ──────────────  ──────────────
1   Agendado                 Pre-Exam        light-warning
2   Em Consulta Pré          Pre-Exam        light-info
3   Validado                 Pre-Exam        light-success
4   Avaliação Pre-Sedação    Exam Day        light-info
5   Pré-Procedimento         Exam Day        light-info
6   Em Procedimento          Exam Day        light-primary
7   Time Out                 Exam Day        light-info
8   Sign-out                 Exam Day        light-info
9   Recobro                  Post-Exam       light-warning
10  Alta                     Post-Exam       light-success
11  Em Follow-up             Post-Discharge  light-info
12  Aguarda Histologia       Post-Discharge  light-warning
13  Fechado                  Closed          light-secondary
14  Cancelado                Cancelled       light-danger
```

### 9.2 Valid Transitions

```
Agendado → Em Consulta Pré → Validado → Avaliação Pre-Sedação → Pré-Procedimento
→ Em Procedimento → Time Out → Sign-out → Recobro → Alta
→ [Em Follow-up (always)] + [Aguarda Histologia (if biopsies exist)]
→ Fechado (only when ALL sub-states complete)

Any state → Cancelado (with mandatory reason)
```

### 9.3 Business Rules
- **Aldrete Score ≥ 9** + discharge checklist complete → auto-authorize discharge
- **Independent validation**: Nursing (`Estado Enf`) and Anesthesia (`Estado Anest`) have separate validation workflows
- **WHO Surgical Safety Checklist** compliance: SIGN IN, TIME OUT, SIGN OUT must be completed
- **Post-discharge**: "Em Follow-up" always activates after Alta; "Aguarda Histologia" only if biopsies were taken
- **Fechado**: Episode closes only when ALL applicable sub-states are complete

### 9.4 Nurse Consultation Workflow (4 States)

```
Pendente → Em Curso → Completa → Validada
```

---

## 10. Performance Requirements

### 10.1 Backend
- `AsNoTracking()` on ALL read queries
- Compiled EF Core queries for hot paths (episode list, dashboard aggregations)
- Output caching on dashboard endpoint (1–5 second TTL)
- Response compression (Brotli/gzip)
- `IMemoryCache` for lookup data (status lists, exam types, staff lists)
- Async all the way — no `Task.Result` or `.Wait()`
- Batch operations for bulk status updates

### 10.2 Database
- Indexes on ALL FK columns (defined in FluentMigrator DDL)
- Index on `Episodes.EpisodeStatusId` for dashboard filtering
- Consider indexed views for dashboard aggregation queries
- `IF NOT EXISTS` guards on seed data inserts

### 10.3 Frontend
- Route-level code splitting (`React.lazy()` + `Suspense`)
- TanStack Query stale-while-revalidate (instant perceived performance)
- TanStack Virtual for large episode lists (virtualized scrolling)
- Optimistic updates on state transitions (UI updates before API confirms)
- SignalR for push updates (no polling)

### 10.4 SignalR
- In-process for single API instance (no Redis needed initially)
- Add Redis backplane only if scaling to multiple API instances
- Hub authorization via JWT (same token)

---

## 11. Implementation Phases

### Phase 0 — Project Scaffolding
1. Create `Progastro.Triage.sln` with all 4 backend projects
2. Configure DI, logging (Serilog), JWT auth, CORS, Swagger
3. Set up `TriageDbContext` with connection string to Progastro DB
4. Scaffold React + Vite + TS client app with shadcn/ui, Tailwind, routing
5. Configure SignalR hub endpoint
6. Verify: login with Progastro creds → JWT validated by Triage API

### Phase 1 — Core Infrastructure (FR-001, FR-002, FR-021, FR-022)
1. FluentMigrator: Create Episodes, EpisodeStatus, EpisodeStatusHistory, EpisodeAppointments, EpisodeExams, EpisodeStaff tables
2. Domain: Episode entity with state machine
3. API: EpisodesController (CRUD + status transition)
4. Frontend: Episode List screen, Episode Detail with timeline
5. SignalR: Episode status change broadcasts

### Phase 2 — Pre-Consultation (FR-004 to FR-010)
1. FluentMigrator: NurseTrialConsultation + related tables
2. Domain: NurseConsultation entity with 4-state workflow
3. API: ConsultationsController
4. Frontend: Consultation List, Consultation Edit (multi-tab form)

### Phase 3 — Exam Day Workflow (FR-011 to FR-017)
1. FluentMigrator: Checklists tables (SignIn, TimeOut, SignOut)
2. API: ChecklistsController
3. Frontend: Nurse Dashboard (live), Nurse Workflow (6 tabs), Anesthesia Dashboard, Anesthesia Workflow (5 tabs)
4. SignalR: Dashboard live updates

### Phase 4 — Recovery & Discharge (FR-018 to FR-020)
1. FluentMigrator: AldreteScore table
2. Domain: Aldrete scoring logic (≥ 9 auto-discharge)
3. API: RecoveryController
4. Frontend: Recovery form, Discharge form

### Phase 5 — Post-Discharge (FR-003, FR-023, FR-024)
1. FluentMigrator: EpisodeFollowup, HistologicClassification tables
2. API: FollowupsController
3. Frontend: Follow-up form, Histology results
4. Episode cancellation with reason

---

## 12. Verification Checklist

- [ ] **Migrations**: `.bat` runner creates all new tables alongside Progastro tables, FKs valid
- [ ] **Backend**: `dotnet build` passes, `dotnet test` passes
- [ ] **Swagger**: All endpoints documented at `/swagger`
- [ ] **Auth**: Login with existing Progastro user → JWT accepted → correct roles
- [ ] **Real-time**: Two browser tabs on same episode → status change → both update in <1s
- [ ] **Frontend**: `npm run build` produces optimized bundle, `npm run dev` hot-reloads
- [ ] **Dashboard**: Live indicator works, stats update on episode transitions
- [ ] **Performance**: Episode list loads in <200ms, dashboard in <300ms
- [ ] **Integration**: Link from Progastro.Web → Triage SPA works with SSO

---

## 13. Reference Documents

- `Requirements_and_proposal/FEATURE_REQUIREMENTS.md` — 24 functional requirements (FR-001 to FR-024)
- `Requirements_and_proposal/NURSE_TRIAGE_MODULE_KNOWLEDGE.md` — Domain knowledge base
- `Requirements_and_proposal/UI_MOCKUP_SPECIFICATIONS.md` — Screen specifications and design system
- `Requirements_and_proposal/mockups/*.html` — 12 interactive HTML mockup files
- `dotlogic ecras/DbSchemaMockup/episodes_sql.sql` — Episode tables DDL reference
- `dotlogic ecras/DbSchemaMockup/nursetriage_sql.sql` — Nurse triage tables DDL reference
- `Progastro.Migrations/` — FluentMigrator project (add new migrations here)
- `progastro/AGENT_RULES.md` — Coding conventions and governance rules
