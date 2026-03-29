import JobStatusBadge from "./JobStatusBadge";
import Card from "@/components/ui/Card";
import { formatDate, formatDateTime } from "@/lib/utils/formatDate";

const jobTypeLabelMap = {
  FULL_TIME: "Full-time",
  PART_TIME: "Part-time",
  INTERNSHIP: "Internship",
  REMOTE: "Remote",
  ON_SITE: "On-site",
  HYBRID: "Hybrid",
};

function DetailRow({ label, children }) {
  return (
    <div className="border-b border-slate-100 py-3 last:border-b-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:py-4">
      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-1">
        {label}
      </dt>
      <dd className="mt-1 text-sm text-slate-900 sm:col-span-2 sm:mt-0">{children}</dd>
    </div>
  );
}

export default function JobDetailsCard({ job }) {
  const salaryDisplay =
    job.salary != null ? `$${Number(job.salary).toLocaleString()}` : "Not specified";
  const locationDisplay = job.location?.trim() ? job.location : "Not specified";
  const jobTypeDisplay = job.jobType
    ? jobTypeLabelMap[job.jobType] || job.jobType
    : "Not specified";
  const applicationUrl = job.applicationLink?.trim() || "";
  const notesDisplay = job.notes?.trim() ? job.notes : "No notes added yet.";

  return (
    <Card className="overflow-hidden p-0">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-sm font-medium text-slate-600">{job.companyName}</p>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              {job.role}
            </h2>
          </div>
          <JobStatusBadge status={job.status} />
        </div>
      </div>

      <dl className="px-5 sm:px-6">
        <DetailRow label="Salary">{salaryDisplay}</DetailRow>
        <DetailRow label="Location">{locationDisplay}</DetailRow>
        <DetailRow label="Job type">{jobTypeDisplay}</DetailRow>
        <DetailRow label="Date applied">{formatDate(job.dateApplied)}</DetailRow>
        <DetailRow label="Application link">
          {applicationUrl ? (
            <a
              href={applicationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-blue-600 underline decoration-blue-300 underline-offset-2 transition hover:text-blue-800"
            >
              Open posting
            </a>
          ) : (
            <span className="text-slate-500">Not specified</span>
          )}
        </DetailRow>
        <DetailRow label="Notes">
          <span className="whitespace-pre-wrap break-words">{notesDisplay}</span>
        </DetailRow>
        <DetailRow label="Created">{formatDateTime(job.createdAt)}</DetailRow>
        <DetailRow label="Last updated">{formatDateTime(job.updatedAt)}</DetailRow>
      </dl>
    </Card>
  );
}
