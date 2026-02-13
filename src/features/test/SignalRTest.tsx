import { useState, useEffect } from 'react';
import { Activity, Wifi, WifiOff, Send, RefreshCw } from 'lucide-react';
import { useSignalR } from '../../hooks/useSignalR';
import { getSignalRConnection } from '../../lib/signalr';

export default function SignalRTest() {
    const { connection } = useSignalR();
    const [messages, setMessages] = useState<string[]>([]);
    const [testMessage, setTestMessage] = useState('');
    const [connectionState, setConnectionState] = useState('Disconnected');

    useEffect(() => {
        if (connection) {
            setConnectionState(connection.state);

            // Listen for test messages
            connection.on('TestMessage', (message: string) => {
                const timestamp = new Date().toLocaleTimeString();
                setMessages(prev => [...prev, `[${timestamp}] Received: ${message}`]);
            });

            // Listen for all events for debugging
            connection.on('EpisodeStatusChanged', (data) => {
                const timestamp = new Date().toLocaleTimeString();
                setMessages(prev => [...prev, `[${timestamp}] EpisodeStatusChanged: ${JSON.stringify(data)}`]);
            });

            connection.on('DashboardUpdated', (data) => {
                const timestamp = new Date().toLocaleTimeString();
                setMessages(prev => [...prev, `[${timestamp}] DashboardUpdated: ${JSON.stringify(data)}`]);
            });

            connection.on('Notification', (message: string) => {
                const timestamp = new Date().toLocaleTimeString();
                setMessages(prev => [...prev, `[${timestamp}] Notification: ${message}`]);
            });

            // Update connection state on changes
            connection.onreconnecting(() => setConnectionState('Reconnecting'));
            connection.onreconnected(() => setConnectionState('Connected'));
            connection.onclose(() => setConnectionState('Disconnected'));
        }
    }, [connection]);

    const sendTestMessage = async () => {
        if (connection && testMessage) {
            try {
                await connection.invoke('SendTestMessage', testMessage);
                const timestamp = new Date().toLocaleTimeString();
                setMessages(prev => [...prev, `[${timestamp}] Sent: ${testMessage}`]);
                setTestMessage('');
            } catch (error) {
                const timestamp = new Date().toLocaleTimeString();
                setMessages(prev => [...prev, `[${timestamp}] Error: ${error}`]);
            }
        }
    };

    const joinDashboard = async () => {
        if (connection) {
            try {
                await connection.invoke('JoinDashboard');
                const timestamp = new Date().toLocaleTimeString();
                setMessages(prev => [...prev, `[${timestamp}] Joined dashboard group`]);
            } catch (error) {
                const timestamp = new Date().toLocaleTimeString();
                setMessages(prev => [...prev, `[${timestamp}] Error joining dashboard: ${error}`]);
            }
        }
    };

    const joinEpisode = async (episodeId: number) => {
        if (connection) {
            try {
                await connection.invoke('JoinEpisode', episodeId);
                const timestamp = new Date().toLocaleTimeString();
                setMessages(prev => [...prev, `[${timestamp}] Joined episode ${episodeId} group`]);
            } catch (error) {
                const timestamp = new Date().toLocaleTimeString();
                setMessages(prev => [...prev, `[${timestamp}] Error joining episode: ${error}`]);
            }
        }
    };

    const clearMessages = () => setMessages([]);

    const isConnected = connectionState === 'Connected';

    return (
        <div className="min-h-screen bg-background p-6">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="bg-gradient-to-r from-primary to-primary/70 text-white px-6 py-5 mb-6 rounded-lg">
                    <h1 className="text-2xl font-semibold flex items-center">
                        <Activity className="mr-3" size={24} />
                        SignalR Connection Test
                    </h1>
                </div>

                {/* Connection Status */}
                <div className="bg-card rounded-lg shadow-lg border border-border p-6 mb-6">
                    <h2 className="text-lg font-semibold text-heading mb-4">Connection Status</h2>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            {isConnected ? (
                                <>
                                    <Wifi size={24} className="text-success animate-pulse" />
                                    <span className="text-success font-semibold">Connected</span>
                                </>
                            ) : (
                                <>
                                    <WifiOff size={24} className="text-danger" />
                                    <span className="text-danger font-semibold">{connectionState}</span>
                                </>
                            )}
                        </div>
                        <div className="text-sm text-secondary">
                            Hub URL: {import.meta.env.VITE_API_URL || 'http://localhost:5000'}/hubs/triage
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-card rounded-lg shadow-lg border border-border p-6 mb-6">
                    <h2 className="text-lg font-semibold text-heading mb-4">Quick Actions</h2>
                    <div className="flex flex-wrap gap-3">
                        <button
                            onClick={joinDashboard}
                            disabled={!isConnected}
                            className="px-4 py-2 bg-info text-white rounded-md hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Join Dashboard Group
                        </button>
                        <button
                            onClick={() => joinEpisode(1)}
                            disabled={!isConnected}
                            className="px-4 py-2 bg-primary text-white rounded-md hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Join Episode 1
                        </button>
                        <button
                            onClick={() => joinEpisode(123)}
                            disabled={!isConnected}
                            className="px-4 py-2 bg-primary text-white rounded-md hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Join Episode 123
                        </button>
                    </div>
                </div>

                {/* Send Test Message */}
                <div className="bg-card rounded-lg shadow-lg border border-border p-6 mb-6">
                    <h2 className="text-lg font-semibold text-heading mb-4">Send Test Message</h2>
                    <div className="flex gap-3">
                        <input
                            type="text"
                            value={testMessage}
                            onChange={(e) => setTestMessage(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && sendTestMessage()}
                            placeholder="Type a test message..."
                            className="flex-1 px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                            disabled={!isConnected}
                        />
                        <button
                            onClick={sendTestMessage}
                            disabled={!isConnected || !testMessage}
                            className="px-6 py-2 bg-success text-white rounded-md hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            <Send size={16} />
                            Send
                        </button>
                    </div>
                    <p className="text-sm text-secondary mt-2">
                        Note: Backend must implement 'SendTestMessage' hub method
                    </p>
                </div>

                {/* Message Log */}
                <div className="bg-card rounded-lg shadow-lg border border-border p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-semibold text-heading">Message Log</h2>
                        <button
                            onClick={clearMessages}
                            className="px-4 py-2 border border-secondary text-secondary rounded-md hover:bg-secondary/10 transition flex items-center gap-2"
                        >
                            <RefreshCw size={16} />
                            Clear
                        </button>
                    </div>
                    <div className="bg-background rounded-md p-4 max-h-96 overflow-y-auto font-mono text-sm">
                        {messages.length === 0 ? (
                            <p className="text-secondary">No messages yet. Waiting for events...</p>
                        ) : (
                            messages.map((msg, index) => (
                                <div key={index} className="mb-2 text-body">
                                    {msg}
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Instructions */}
                <div className="bg-info/10 border border-info rounded-lg p-6 mt-6">
                    <h3 className="text-lg font-semibold text-info mb-3">Testing Instructions</h3>
                    <ol className="list-decimal list-inside space-y-2 text-body">
                        <li>Check if connection status shows "Connected" (green)</li>
                        <li>Click "Join Dashboard Group" to subscribe to dashboard events</li>
                        <li>Open browser DevTools → Network → WS tab to see WebSocket messages</li>
                        <li>Open another browser tab/window with this same page</li>
                        <li>Send a test message from one tab and see it appear in both</li>
                        <li>Check console logs for SignalR connection events</li>
                    </ol>
                </div>
            </div>
        </div>
    );
}
