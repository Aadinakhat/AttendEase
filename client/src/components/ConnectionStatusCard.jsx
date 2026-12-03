/**
 * Displays live connectivity between the React frontend and Express backend
 * using the GET /api/health endpoint.
 */
export default function ConnectionStatusCard({
  status,
  healthData,
  errorMessage,
  apiBaseUrl,
  onRetry,
}) {
  const isConnected = status === 'connected';
  const isError = status === 'error';
  const isChecking = status === 'checking';

  const badgeClasses = isConnected
    ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
    : isError
      ? 'border-rose-200 bg-rose-50 text-rose-700'
      : 'border-amber-200 bg-amber-50 text-amber-700';

  const badgeText = isConnected
    ? 'Connected'
    : isError
      ? 'Disconnected'
      : 'Connecting...';

  return (
    <section
      aria-label="Backend connection status"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-base font-semibold text-slate-900">
              Backend Connection Status
            </h2>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${badgeClasses}`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isConnected
                    ? 'bg-emerald-500'
                    : isError
                      ? 'bg-rose-500'
                      : 'bg-amber-500 animate-pulse'
                }`}
              />
              {badgeText}
            </span>
          </div>

          <p className="mt-1 text-sm text-slate-600">
            Health endpoint:{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-800">
              GET {apiBaseUrl}/api/health
            </code>
          </p>
        </div>

        <button
          type="button"
          onClick={onRetry}
          disabled={isChecking}
          className="inline-flex items-center justify-center rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isChecking ? 'Checking...' : 'Refresh Status'}
        </button>
      </div>

      {/* Details Box */}
      <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-sm">
        {isConnected && healthData && (
          <div className="grid gap-2 text-slate-700 sm:grid-cols-3">
            <div>
              <span className="block text-xs font-medium uppercase tracking-wide text-slate-400">
                Message
              </span>
              <span className="mt-0.5 block font-medium text-slate-800">
                {healthData.message}
              </span>
            </div>
            <div>
              <span className="block text-xs font-medium uppercase tracking-wide text-slate-400">
                Environment
              </span>
              <span className="mt-0.5 block font-medium text-slate-800">
                {healthData.environment}
              </span>
            </div>
            <div>
              <span className="block text-xs font-medium uppercase tracking-wide text-slate-400">
                Last Checked
              </span>
              <span className="mt-0.5 block font-medium text-slate-800">
                {new Date(healthData.timestamp).toLocaleTimeString()}
              </span>
            </div>
          </div>
        )}

        {isChecking && (
          <p className="text-slate-600">
            Contacting the Express backend server...
          </p>
        )}

        {isError && (
          <p className="text-rose-700">
            Could not reach the backend server ({errorMessage}). Make sure the
            Express server is running on{' '}
            <code className="rounded bg-rose-100 px-1 py-0.5 text-xs">
              {apiBaseUrl}
            </code>
            .
          </p>
        )}
      </div>
    </section>
  );
}
