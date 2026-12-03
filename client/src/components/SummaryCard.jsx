/**
 * Reusable summary card for top-level dashboard metrics.
 * On Day 1, values remain neutral placeholders without fake numbers.
 */
export default function SummaryCard({ title, value, helperText, icon }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
            {value}
          </p>
        </div>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          {icon}
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500">{helperText}</p>
    </div>
  );
}
