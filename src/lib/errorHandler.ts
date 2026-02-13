import { showToast } from './toast';
import i18n from '../i18n/config';

export interface ApiError {
    message: string;
    status?: number;
    code?: string;
    details?: any;
}

export class AppError extends Error {
    status?: number;
    code?: string;
    details?: any;

    constructor(message: string, status?: number, code?: string, details?: any) {
        super(message);
        this.name = 'AppError';
        this.status = status;
        this.code = code;
        this.details = details;
    }
}

// Global error handler for uncaught errors
export const initializeGlobalErrorHandlers = () => {
    // Handle unhandled promise rejections
    window.addEventListener('unhandledrejection', (event) => {
        console.error('Unhandled promise rejection:', event.reason);
        handleError(event.reason);
        event.preventDefault();
    });

    // Handle global errors
    window.addEventListener('error', (event) => {
        console.error('Global error:', event.error);
        handleError(event.error);
        event.preventDefault();
    });
};

// Main error handler
export const handleError = (error: any, showNotification = true): void => {
    console.error('Error occurred:', error);

    let errorMessage = 'An unexpected error occurred';
    let errorType: 'error' | 'warning' = 'error';

    // Handle different error types
    if (error instanceof AppError) {
        errorMessage = error.message;

        // Determine error type based on status code
        if (error.status && error.status >= 400 && error.status < 500) {
            errorType = 'warning';
        }
    } else if (error?.response) {
        // Axios error
        const status = error.response.status;
        const data = error.response.data;

        switch (status) {
            case 400:
                errorMessage = data?.message || 'Invalid request. Please check your input.';
                errorType = 'warning';
                break;
            case 401:
                errorMessage = 'Unauthorized. Please login again.';
                errorType = 'warning';
                // Redirect to login
                setTimeout(() => {
                    localStorage.removeItem('token');
                    window.location.href = '/login';
                }, 2000);
                break;
            case 403:
                errorMessage = 'Access denied. You don\'t have permission to perform this action.';
                errorType = 'warning';
                break;
            case 404:
                errorMessage = 'Resource not found.';
                errorType = 'warning';
                break;
            case 422:
                errorMessage = data?.message || 'Validation error. Please check your input.';
                errorType = 'warning';
                break;
            case 500:
                errorMessage = 'Server error. Please try again later.';
                break;
            case 503:
                errorMessage = 'Service unavailable. Please try again later.';
                break;
            default:
                errorMessage = data?.message || `Error: ${status}`;
        }
    } else if (error?.message) {
        errorMessage = error.message;
    } else if (typeof error === 'string') {
        errorMessage = error;
    }

    // Translate error message if available
    const translatedMessage = i18n.exists(`errors.${errorMessage}`)
        ? i18n.t(`errors.${errorMessage}`)
        : errorMessage;

    // Show notification
    if (showNotification) {
        if (errorType === 'warning') {
            showToast.warning(translatedMessage);
        } else {
            showToast.error(translatedMessage);
        }
    }
};

// API error handler for React Query
export const handleApiError = (error: any): void => {
    handleError(error, true);
};

// Form validation error handler
export const handleValidationError = (errors: Record<string, string>): void => {
    const firstError = Object.values(errors)[0];
    if (firstError) {
        showToast.warning(firstError);
    }
};

// Network error handler
export const handleNetworkError = (): void => {
    showToast.error(
        i18n.t('errors.networkError') || 'Network error. Please check your internet connection.'
    );
};

// Success handler
export const handleSuccess = (message: string): void => {
    const translatedMessage = i18n.exists(`success.${message}`)
        ? i18n.t(`success.${message}`)
        : message;
    showToast.success(translatedMessage);
};
