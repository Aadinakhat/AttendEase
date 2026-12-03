import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import { fetchHealthStatus } from './services/api.js';

/**
 * Root application component.
 * Checks backend connectivity on initial mount and provides a retry handler.
 */
export default function App() {
  const [connectionState, setConnectionState] = useState('checking');
  const [healthData, setHealthData] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleRetryConnection = useCallback(async () => {
    setConnectionState('checking');
    setErrorMessage('');

    try {
      const data = await fetchHealthStatus();
      setHealthData(data);
      setConnectionState('connected');
    } catch (error) {
      setHealthData(null);
      setErrorMessage(error.message || 'Unable to reach backend server');
      setConnectionState('error');
    }
  }, []);

  useEffect(() => {
    let isCancelled = false;

    async function verifyInitialConnection() {
      try {
        const data = await fetchHealthStatus();
        if (!isCancelled) {
          setHealthData(data);
          setConnectionState('connected');
        }
      } catch (error) {
        if (!isCancelled) {
          setHealthData(null);
          setErrorMessage(error.message || 'Unable to reach backend server');
          setConnectionState('error');
        }
      }
    }

    verifyInitialConnection();

    return () => {
      isCancelled = true;
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar connectionState={connectionState} />

      <DashboardPage
        connectionState={connectionState}
        healthData={healthData}
        errorMessage={errorMessage}
        onRetry={handleRetryConnection}
      />

      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
        AttendEase · Personal College Attendance Management System
      </footer>
    </div>
  );
}
