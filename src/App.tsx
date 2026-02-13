import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { ToastContainer } from 'react-toastify';
import { useEffect } from 'react';
import { queryClient } from './lib/queryClient';
import { initializeGlobalErrorHandlers } from './lib/errorHandler';
import ErrorBoundary from './components/shared/ErrorBoundary';
import LoginPage from './features/auth/LoginPage';
import AppLayout from './components/layout/AppLayout';
import HomeDashboard from './features/dashboard/HomeDashboard';
import NurseDashboard from './features/dashboard/NurseDashboard';
import AnesthesiaDashboard from './features/dashboard/AnesthesiaDashboard';
import EpisodeList from './features/episodes/EpisodeList';
import ConsultationList from './features/consultations/ConsultationList';
import NurseWorkflow from './features/workflow/NurseWorkflow';
import AnesthesiaWorkflow from './features/workflow/AnesthesiaWorkflow';
import SignalRTest from './features/test/SignalRTest';
import LanguageSwitcher from './components/shared/LanguageSwitcher';

function App() {
  // Initialize global error handlers on mount
  useEffect(() => {
    initializeGlobalErrorHandlers();
  }, []);

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/test/signalr" element={<SignalRTest />} />
            <Route element={<AppLayout />}>
              <Route path="/dashboard/home" element={<HomeDashboard />} />
              <Route path="/dashboard/nurse" element={<NurseDashboard />} />
              <Route path="/dashboard/anesthesia" element={<AnesthesiaDashboard />} />
              <Route path="/episodes" element={<EpisodeList />} />
              <Route path="/consultations" element={<ConsultationList />} />
              <Route path="/workflow/nurse" element={<NurseWorkflow />} />
              <Route path="/workflow/anesthesia" element={<AnesthesiaWorkflow />} />
            </Route>
            <Route path="/" element={<Navigate to="/login" replace />} />
          </Routes>
          {/* Floating Language Switcher - Available on all pages */}
          <LanguageSwitcher />
          {/* Toast Notifications */}
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss={false}
            draggable
            pauseOnHover
            theme="light"
          />
        </BrowserRouter>
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
