export default function DatabaseErrorPanel({ friendlyMessage, errorMessage, errorCode }) {
  const isDevelopment = process.env.NODE_ENV === "development";

  return (
    <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-amber-950">
      <p className="font-semibold">We can&apos;t reach the database right now</p>
      <p className="mt-2 text-amber-900">{friendlyMessage}</p>
      <p className="mt-2 text-xs text-amber-800">
        After fixing, run{" "}
        <code className="rounded bg-amber-100 px-1 font-mono">npm run db:check</code> then refresh
        this page.
      </p>
      {isDevelopment ? (
        <div className="mt-3 rounded border border-amber-300 bg-white p-3 font-mono text-xs text-slate-800">
          {errorCode ? <p className="mb-1 text-slate-600">Code: {errorCode}</p> : null}
          <p className="whitespace-pre-wrap break-all">{errorMessage}</p>
        </div>
      ) : (
        <p className="mt-2 text-amber-900">If this persists, check server logs.</p>
      )}
    </div>
  );
}
