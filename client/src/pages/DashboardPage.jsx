import ConnectionStatusCard from '../components/ConnectionStatusCard.jsx';
import EmptySectionCard from '../components/EmptySectionCard.jsx';
import SummaryCard from '../components/SummaryCard.jsx';
import { API_BASE_URL } from '../services/api.js';

/**
 * Day 1 Dashboard placeholder page.
 * Displays the welcome header, empty summary placeholders,
 * live backend connectivity card, and empty subject/attendance sections.
 */
export default function DashboardPage({
  connectionState,
  healthData,
  errorMessage,
  onRetry,
}) {
  return (
    <main id="dashboard" className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      {/* Welcome Heading */}
      <section className="mb-6 sm:mb-8">
        <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
          Day 1 · Project Foundation
        </span>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Welcome to AttendEase
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-slate-600 sm:text-base">
          Your personal college attendance workspace. The React frontend and
          Express backend foundation are ready for upcoming modules.
        </p>
      </section>

      {/* Dashboard Overview Cards (no fake data) */}
      <section aria-label="Dashboard overview" className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <SummaryCard
          title="Subjects"
          value="--"
          helperText="Subject management will be added in a later step."
          icon={
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          }
        />

        <SummaryCard
          title="Attendance Overview"
          value="--"
          helperText="Attendance tracking and percentages are not active yet."
          icon={
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />

        <SummaryCard
          title="Weekly Timetable"
          value="Not set"
          helperText="Database and timetable setup will be configured later."
          icon={
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          }
        />
      </section>

      {/* Live Backend Status */}
      <div className="mb-6">
        <ConnectionStatusCard
          status={connectionState}
          healthData={healthData}
          errorMessage={errorMessage}
          apiBaseUrl={API_BASE_URL}
          onRetry={onRetry}
        />
      </div>

      {/* Empty Subject & Attendance Sections */}
      <div className="grid gap-6 lg:grid-cols-2">
        <EmptySectionCard
          id="subjects"
          title="Subjects"
          badge="Empty"
          emptyTitle="No subjects added yet"
          description="Once the database and subject APIs are configured, your college courses and minimum attendance targets will appear here."
          icon={
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
          }
        />

        <EmptySectionCard
          id="attendance"
          title="Attendance Records"
          badge="Empty"
          emptyTitle="No attendance records yet"
          description="Your daily class logs (present, absent, or cancelled) will be listed here once manual attendance tracking is implemented."
          icon={
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          }
        />
      </div>
    </main>
  );
}
