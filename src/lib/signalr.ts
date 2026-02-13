import * as signalR from '@microsoft/signalr';

// SignalR connection configuration
const SIGNALR_HUB_URL = import.meta.env.VITE_API_URL
    ? `${import.meta.env.VITE_API_URL}/hubs/triage`
    : 'http://localhost:5000/hubs/triage';

let connection: signalR.HubConnection | null = null;

export const createSignalRConnection = (getToken: () => string | null) => {
    if (connection) {
        return connection;
    }

    connection = new signalR.HubConnectionBuilder()
        .withUrl(SIGNALR_HUB_URL, {
            accessTokenFactory: () => getToken() || '',
            skipNegotiation: false,
            transport: signalR.HttpTransportType.WebSockets | signalR.HttpTransportType.ServerSentEvents,
        })
        .withAutomaticReconnect({
            nextRetryDelayInMilliseconds: (retryContext) => {
                // Exponential backoff: 0s, 2s, 10s, 30s, then 30s
                if (retryContext.previousRetryCount === 0) return 0;
                if (retryContext.previousRetryCount === 1) return 2000;
                if (retryContext.previousRetryCount === 2) return 10000;
                return 30000;
            },
        })
        .configureLogging(signalR.LogLevel.Information)
        .build();

    // Connection lifecycle events
    connection.onreconnecting((error) => {
        console.warn('SignalR reconnecting...', error);
    });

    connection.onreconnected((connectionId) => {
        console.log('SignalR reconnected:', connectionId);
    });

    connection.onclose((error) => {
        console.error('SignalR connection closed:', error);
        connection = null;
    });

    return connection;
};

export const getSignalRConnection = () => connection;

export const startSignalRConnection = async (conn: signalR.HubConnection) => {
    try {
        if (conn.state === signalR.HubConnectionState.Disconnected) {
            await conn.start();
            console.log('SignalR connected successfully');
        }
    } catch (error) {
        console.error('SignalR connection failed:', error);
        throw error;
    }
};

export const stopSignalRConnection = async () => {
    if (connection && connection.state !== signalR.HubConnectionState.Disconnected) {
        try {
            await connection.stop();
            console.log('SignalR disconnected');
        } catch (error) {
            console.error('Error stopping SignalR:', error);
        }
    }
    connection = null;
};

// Hub method helpers
export const joinDashboard = async (conn: signalR.HubConnection) => {
    try {
        await conn.invoke('JoinDashboard');
        console.log('Joined dashboard group');
    } catch (error) {
        console.error('Failed to join dashboard:', error);
    }
};

export const joinEpisode = async (conn: signalR.HubConnection, episodeId: number) => {
    try {
        await conn.invoke('JoinEpisode', episodeId);
        console.log(`Joined episode ${episodeId} group`);
    } catch (error) {
        console.error(`Failed to join episode ${episodeId}:`, error);
    }
};

export const leaveEpisode = async (conn: signalR.HubConnection, episodeId: number) => {
    try {
        await conn.invoke('LeaveEpisode', episodeId);
        console.log(`Left episode ${episodeId} group`);
    } catch (error) {
        console.error(`Failed to leave episode ${episodeId}:`, error);
    }
};
