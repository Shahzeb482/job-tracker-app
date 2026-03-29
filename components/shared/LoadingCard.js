export default function LoadingCard({ className = "" }) {
  return (
    <div
      className={`animate-pulse rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 ${className}`}
    >
      <div className="h-5 w-40 rounded-md bg-slate-200" />
      <div className="mt-4 space-y-3">
        <div className="h-4 w-full rounded bg-slate-100" />
        <div className="h-4 w-5/6 rounded bg-slate-100" />
        <div className="h-4 w-2/3 rounded bg-slate-100" />
      </div>
    </div>
  );
}
