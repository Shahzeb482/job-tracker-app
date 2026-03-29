import PageContainer from "@/components/layout/PageContainer";
import Card from "@/components/ui/Card";
import AppLink from "@/components/ui/AppLink";
import JobList from "@/components/jobs/JobList";
import JobsFilterBar from "@/components/jobs/JobsFilterBar";
import DatabaseErrorPanel from "@/components/feedback/DatabaseErrorPanel";
import PageHeader from "@/components/shared/PageHeader";
import FlashBanner from "@/components/shared/FlashBanner";
import { prisma } from "@/lib/prisma";
import { normalizeDatabaseError } from "@/lib/dbConnectionErrors";
import { parseJobListParams, buildJobListPrismaQuery } from "@/lib/utils/jobListQuery";
import { requireUser } from "@/lib/auth";

export default async function JobsPage({ searchParams }) {
  const user = await requireUser();
  const resolvedSearchParams = await searchParams;
  const created = resolvedSearchParams?.created === "1";
  const deleted = resolvedSearchParams?.deleted === "1";

  const parsed = parseJobListParams(resolvedSearchParams);
  const { where, orderBy } = buildJobListPrismaQuery(parsed, user.id);

  let jobs = [];
  let loadError = null;

  try {
    jobs = await prisma.job.findMany({
      where,
      orderBy,
    });
  } catch (error) {
    console.error("[jobs] prisma.job.findMany failed:", error);
    const normalized = normalizeDatabaseError(error);
    loadError = {
      friendly: normalized.friendly,
      message: normalized.technical,
      code: normalized.prismaCode || normalized.codes[0] || "",
    };
  }

  if (loadError) {
    return (
      <PageContainer className="space-y-8">
        <PageHeader
          title="All jobs"
          description="Every application you save appears here, newest first. Open a card to see full details."
        />
        <DatabaseErrorPanel
          friendlyMessage={loadError.friendly}
          errorMessage={loadError.message}
          errorCode={loadError.code}
        />
      </PageContainer>
    );
  }

  const filterBarKey = `${parsed.search}|${parsed.status}|${parsed.sort}`;
  const hasNarrowingFilters = parsed.search.length > 0 || parsed.status !== "ALL";
  const listEmptyVariant = hasNarrowingFilters && jobs.length === 0 ? "filtered" : "default";

  return (
    <PageContainer className="space-y-8">
      <PageHeader
        title="All jobs"
        description="Search by company or role, filter by pipeline stage, and sort the list. URLs are shareable—bookmark a filtered view anytime."
        actions={
          <AppLink href="/jobs/new" variant="secondary">
            Add job
          </AppLink>
        }
      />

      {created ? <FlashBanner>Job application added successfully.</FlashBanner> : null}

      {deleted ? <FlashBanner>Job removed successfully.</FlashBanner> : null}

      <Card className="space-y-6">
        <JobsFilterBar
          key={filterBarKey}
          initialSearch={parsed.search}
          initialStatus={parsed.status}
          initialSort={parsed.sort}
        />

        <div className="border-t border-slate-100 pt-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-slate-900 sm:text-lg">Your applications</h2>
            <p className="text-sm text-slate-500">
              {jobs.length === 0
                ? hasNarrowingFilters
                  ? "0 matches"
                  : "No jobs yet"
                : `${jobs.length} ${jobs.length === 1 ? "job" : "jobs"}`}
            </p>
          </div>
          <JobList jobs={jobs} emptyVariant={listEmptyVariant} />
        </div>
      </Card>
    </PageContainer>
  );
}
