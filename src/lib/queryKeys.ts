// Centralized query key factory for TanStack Query
export const queryKeys = {
    // Dashboard
    dashboard: ['dashboard'] as const,
    dashboardStats: () => [...queryKeys.dashboard, 'stats'] as const,

    // Episodes
    episodes: ['episodes'] as const,
    episodeList: (filters?: Record<string, unknown>) =>
        [...queryKeys.episodes, 'list', filters] as const,
    episodeDetail: (id: number | string) =>
        [...queryKeys.episodes, 'detail', id] as const,

    // Consultations
    consultations: ['consultations'] as const,
    consultationList: (filters?: Record<string, unknown>) =>
        [...queryKeys.consultations, 'list', filters] as const,
    consultationDetail: (id: number | string) =>
        [...queryKeys.consultations, 'detail', id] as const,

    // Workflow
    workflow: ['workflow'] as const,
    nurseWorkflow: (episodeId: number | string) =>
        [...queryKeys.workflow, 'nurse', episodeId] as const,
    anesthesiaWorkflow: (episodeId: number | string) =>
        [...queryKeys.workflow, 'anesthesia', episodeId] as const,
};
