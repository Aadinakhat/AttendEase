import { useState } from 'react';

const NAV_ITEMS = [
  { label: 'Dashboard', href: '#dashboard', active: true },
  { label: 'Subjects', href: '#subjects', active: false },
  { label: 'Attendance', href: '#attendance', active: false },
];

/**
 * Responsive top navigation bar with the AttendEase brand mark
 * and a collapsible menu for mobile devices.
 */
export default function Navbar({ connectionState }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const dotColor =
    connectionState === 'connected'
      ? 'bg-emerald-500'
      : connectionState === 'error'
        ? 'bg-rose-500'
        : 'bg-amber-400 animate-pulse';

  const statusLabel =
    connectionState === 'connected'
      ? 'API Online'
      : connectionState === 'error'
        ? 'API Offline'
        : 'Checking API';

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo & Name */}
        <a href="#dashboard" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white shadow-sm">
            AE
          </span>
          <div>
            <span className="block text-base font-semibold tracking-tight text-slate-900">
              AttendEase
            </span>
            <span className="block text-xs text-slate-500">
              Personal Attendance Tracker
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                item.active
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Side: Live API Pill + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 sm:flex">
            <span className={`h-2 w-2 rounded-full ${dotColor}`} />
            <span>{statusLabel}</span>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 md:hidden"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav className="border-t border-slate-200 bg-white px-4 py-3 md:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-medium ${
                  item.active
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-2 border-t border-slate-100 pt-2.5 text-xs font-medium text-slate-600">
              <span className={`h-2 w-2 rounded-full ${dotColor}`} />
              <span>Backend Status: {statusLabel}</span>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
