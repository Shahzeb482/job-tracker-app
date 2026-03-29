import Link from "next/link";
import AppLink from "@/components/ui/AppLink";
import EmptyState from "@/components/shared/EmptyState";
import JobStatusBadge from "@/components/jobs/JobStatusBadge";
import { formatDate } from "@/lib/utils/formatDate";

export default function RecentJobs({ jobs }) {
  if (!jobs.length) {
    return (
      <EmptyState
        title="No recent applications"
        description="Add a job to see it here. Your five most recently saved applications appear on the dashboard."
      >
        <AppLink href="/jobs/new">Add your first job</AppLink>
      </EmptyState>
    );
  }

  return (
    <ul className="divide-y divide-slate-100">
      {jobs.map((job) => (
        <li key={job.id} className="min-w-0">
          <Link
            href={`/jobs/${job.id}`}
            className="flex flex-col gap-3 py-4 transition first:pt-0 last:pb-0 hover:bg-slate-50/80 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:rounded-lg sm:px-3 sm:py-3"
          >
            <div className="min-w-0 space-y-1">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                {job.companyName}
              </p>
              <p className="break-words font-semibold text-slate-900">{job.role}</p>
              <p className="text-sm text-slate-600">
                Applied <span className="font-medium text-slate-800">{formatDate(job.dateApplied)}</span>
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <JobStatusBadge status={job.status} />
              <span className="text-xs font-medium text-blue-600">View →</span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
