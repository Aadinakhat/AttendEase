/**
 * Reusable empty-state placeholder card for sections that will be built
 * in upcoming development days (subjects, attendance records, etc.).
 */
export default function EmptySectionCard({ id, title, badge, emptyTitle, description, icon }) {
  return (
    <section
      id={id}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
    >
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <h2 className="text-base font-semibold text-slate-900">{title}</h2>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
          {badge}
        </span>
      </div>

      <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
          {icon}
        </div>
        <h3 className="mt-4 text-sm font-semibold text-slate-900">{emptyTitle}</h3>
        <p className="mt-1.5 max-w-md text-sm text-slate-500">{description}</p>
      </div>
    </section>
  );
}
