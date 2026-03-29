export default function SectionHeading({ title, description = null, aside = null, className = "" }) {
  return (
    <div
      className={`flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4 ${className}`}
    >
      <div className="min-w-0 space-y-1">
        <h2 className="text-base font-semibold text-slate-900 sm:text-lg">{title}</h2>
        {description ? <p className="text-sm text-slate-600">{description}</p> : null}
      </div>
      {aside ? <div className="shrink-0">{aside}</div> : null}
    </div>
  );
}
