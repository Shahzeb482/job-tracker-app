export default function EmptyState({ title, description, children = null, className = "" }) {
  return (
    <div
      className={`rounded-xl border border-dashed border-slate-300 bg-slate-50/90 px-5 py-10 text-center sm:px-8 sm:py-12 ${className}`}
    >
      <h2 className="text-base font-semibold text-slate-900 sm:text-lg">{title}</h2>
      {description ? (
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">{description}</p>
      ) : null}
      {children ? (
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">{children}</div>
      ) : null}
    </div>
  );
}
