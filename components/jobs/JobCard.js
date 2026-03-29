import Link from "next/link";
import JobStatusBadge from "./JobStatusBadge";
import { formatDate } from "@/lib/utils/formatDate";

export default function JobCard({ job }) {
  const locationDisplay = job.location?.trim() ? job.location : "Not specified";

  return (
    <Link
      href={`/jobs/${job.id}`}
      className="block rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-blue-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-1">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            {job.companyName}
          </p>
          <h3 className="break-words text-lg font-semibold text-slate-900">{job.role}</h3>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <JobStatusBadge status={job.status} />
          <span className="text-xs font-medium text-blue-600">View details →</span>
        </div>
      </div>
      <dl className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
        <div>
          <dt className="font-medium text-slate-500">Location</dt>
          <dd className="mt-0.5 text-slate-800">{locationDisplay}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-500">Date applied</dt>
          <dd className="mt-0.5 text-slate-800">{formatDate(job.dateApplied)}</dd>
        </div>
      </dl>
    </Link>
  );
}
