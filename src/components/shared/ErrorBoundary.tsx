import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { AlertTriangle } from 'lucide-react';

interface Props {
    children: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
    errorInfo: ErrorInfo | null;
}

class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false,
        error: null,
        errorInfo: null
    };

    public static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error, errorInfo: null };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('ErrorBoundary caught an error:', error, errorInfo);
        this.setState({
            error,
            errorInfo
        });
    }

    private handleReload = () => {
        window.location.reload();
    };

    private handleGoHome = () => {
        window.location.href = '/dashboard/home';
    };

    public render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-background flex items-center justify-center p-6">
                    <div className="max-w-2xl w-full bg-white rounded-lg shadow-xl border border-border p-8">
                        <div className="flex items-center justify-center mb-6">
                            <div className="w-20 h-20 rounded-full bg-danger/10 flex items-center justify-center">
                                <AlertTriangle size={48} className="text-danger" />
                            </div>
                        </div>

                        <h1 className="text-3xl font-bold text-heading text-center mb-4">
                            Oops! Something went wrong
                        </h1>

                        <p className="text-body text-center mb-6">
                            We're sorry, but something unexpected happened. Please try reloading the page or contact support if the problem persists.
                        </p>

                        {import.meta.env.DEV && this.state.error && (
                            <div className="bg-danger/5 border border-danger/20 rounded-lg p-4 mb-6">
                                <h3 className="font-semibold text-danger mb-2">Error Details (Development Only):</h3>
                                <pre className="text-xs text-danger overflow-auto max-h-40">
                                    {this.state.error.toString()}
                                    {this.state.errorInfo && this.state.errorInfo.componentStack}
                                </pre>
                            </div>
                        )}

                        <div className="flex gap-4 justify-center">
                            <button
                                onClick={this.handleReload}
                                className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-semibold"
                            >
                                Reload Page
                            </button>
                            <button
                                onClick={this.handleGoHome}
                                className="px-6 py-3 bg-secondary text-white rounded-lg hover:bg-secondary/90 transition font-semibold"
                            >
                                Go to Home
                            </button>
                        </div>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
