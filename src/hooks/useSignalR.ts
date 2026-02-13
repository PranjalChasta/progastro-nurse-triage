import { useEffect, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import * as signalR from '@microsoft/signalr';
import {
    createSignalRConnection,
    startSignalRConnection,
    stopSignalRConnection,
    joinDashboard
} from '../lib/signalr';
import { queryKeys } from '../lib/queryKeys';

// SignalR event types
interface EpisodeStatusChangedEvent {
    episodeId: number;
    newStatus: string;
    newStatusId: number;
    changedBy: string;
    timestamp: string;
}

interface DashboardUpdatedEvent {
    totalToday: number;
    awaitingSignIn: number;
    inProcedure: number;
    recovery: number;
    discharged: number;
    activeAlerts: number;
}

interface ConsultationStatusChangedEvent {
    consultationId: number;
    newStatus: string;
    changedBy: string;
    timestamp: string;
}

export const useSignalR = () => {
    const queryClient = useQueryClient();
    const connectionRef = useRef<signalR.HubConnection | null>(null);

    useEffect(() => {
        // Get token from localStorage or your auth store
        const getToken = () => {
            return localStorage.getItem('token');
        };

        // Create and start connection
        const initializeConnection = async () => {
            try {
                const connection = createSignalRConnection(getToken);
                connectionRef.current = connection;

                // Register event handlers BEFORE starting connection

                // Episode status changed
                connection.on('EpisodeStatusChanged', (data: EpisodeStatusChangedEvent) => {
                    console.log('Episode status changed:', data);

                    // Invalidate specific episode
                    queryClient.invalidateQueries({
                        queryKey: queryKeys.episodeDetail(data.episodeId)
                    });

                    // Invalidate episode list
                    queryClient.invalidateQueries({
                        queryKey: queryKeys.episodes
                    });

                    // Invalidate dashboard stats
                    queryClient.invalidateQueries({
                        queryKey: queryKeys.dashboardStats()
                    });
                });

                // Dashboard updated
                connection.on('DashboardUpdated', (data: DashboardUpdatedEvent) => {
                    console.log('Dashboard updated:', data);

                    // Update dashboard stats in cache
                    queryClient.setQueryData(queryKeys.dashboardStats(), data);

                    // Or invalidate to refetch
                    queryClient.invalidateQueries({
                        queryKey: queryKeys.dashboard
                    });
                });

                // Consultation status changed
                connection.on('ConsultationStatusChanged', (data: ConsultationStatusChangedEvent) => {
                    console.log('Consultation status changed:', data);

                    // Invalidate specific consultation
                    queryClient.invalidateQueries({
                        queryKey: queryKeys.consultationDetail(data.consultationId)
                    });

                    // Invalidate consultation list
                    queryClient.invalidateQueries({
                        queryKey: queryKeys.consultations
                    });
                });

                // Workflow updated
                connection.on('WorkflowUpdated', (data: { episodeId: number; workflowType: string }) => {
                    console.log('Workflow updated:', data);

                    queryClient.invalidateQueries({
                        queryKey: queryKeys.workflow
                    });

                    queryClient.invalidateQueries({
                        queryKey: queryKeys.episodeDetail(data.episodeId)
                    });
                });

                // Generic notification
                connection.on('Notification', (message: string) => {
                    console.log('Notification:', message);
                    // You can show a toast notification here
                });

                // Start connection
                await startSignalRConnection(connection);

                // WAIT for connection to be established before joining groups
                if (connection.state === signalR.HubConnectionState.Connected) {
                    // Join dashboard group for live updates
                    await joinDashboard(connection);
                }

            } catch (error) {
                console.error('Failed to initialize SignalR:', error);
                console.log('This is normal if backend is not running. SignalR will auto-reconnect when backend starts.');
            }
        };

        initializeConnection();

        // Cleanup on unmount
        return () => {
            stopSignalRConnection();
        };
    }, [queryClient]);

    return {
        connection: connectionRef.current,
    };
};
