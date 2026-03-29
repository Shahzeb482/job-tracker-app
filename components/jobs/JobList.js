import AppLink from "@/components/ui/AppLink";
import EmptyState from "@/components/shared/EmptyState";
import JobCard from "./JobCard";

export default function JobList({ jobs, emptyVariant = "default" }) {
  if (!jobs.length) {
    if (emptyVariant === "filtered") {
      return (
        <EmptyState
          title="No jobs match your filters"
          description="Try different keywords, pick another status, or clear filters to see everything in your tracker again."
        >
          <AppLink href="/jobs" variant="secondary">
            Clear filters
          </AppLink>
        </EmptyState>
      );
    }

    return (
      <EmptyState
        title="No applications yet"
        description="When you add a job, it will show up here. Start by recording your first application."
      >
        <AppLink href="/jobs/new">Add your first job</AppLink>
      </EmptyState>
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-1 lg:grid-cols-2">
      {jobs.map((job) => (
        <li key={job.id} className="min-w-0">
          <JobCard job={job} />
        </li>
      ))}
    </ul>
  );
}
