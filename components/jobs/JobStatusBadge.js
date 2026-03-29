const statusLabelMap = {
  APPLIED: "Applied",
  INTERVIEW: "Interview",
  REJECTED: "Rejected",
  OFFER: "Offer",
};

const statusClassMap = {
  APPLIED: "bg-sky-100 text-sky-800 ring-1 ring-inset ring-sky-200",
  INTERVIEW: "bg-violet-100 text-violet-800 ring-1 ring-inset ring-violet-200",
  REJECTED: "bg-red-100 text-red-800 ring-1 ring-inset ring-red-200",
  OFFER: "bg-emerald-100 text-emerald-800 ring-1 ring-inset ring-emerald-200",
};

export default function JobStatusBadge({ status }) {
  const label = statusLabelMap[status] || status || "Unknown";
  const className = statusClassMap[status] || "bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-200";

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide ${className}`}
    >
      {label}
    </span>
  );
}
