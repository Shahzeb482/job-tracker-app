import Link from "next/link";
import { notFound } from "next/navigation";
import PageContainer from "@/components/layout/PageContainer";
import AppLink from "@/components/ui/AppLink";
import JobDetailsCard from "@/components/jobs/JobDetailsCard";
import DeleteJobButton from "@/components/jobs/DeleteJobButton";
import DatabaseErrorPanel from "@/components/feedback/DatabaseErrorPanel";
import PageHeader from "@/components/shared/PageHeader";
import FlashBanner from "@/components/shared/FlashBanner";
import { prisma } from "@/lib/prisma";
import { normalizeDatabaseError } from "@/lib/dbConnectionErrors";
import { requireUser } from "@/lib/auth";

export default async function JobDetailPage({ params, searchParams }) {
  const user = await requireUser();
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  const jobId = resolvedParams?.id;
  const showUpdatedBanner = resolvedSearchParams?.updated === "1";

  let job = null;
  let loadError = null;

  try {
    job = await prisma.job.findFirst({
      where: { id: jobId, userId: user.id },
    });
  } catch (error) {
    console.error("[jobs/[id]] prisma.job.findFirst failed:", error);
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
          title="Job details"
          description="We could not load this record. Fix the connection and try again."
        />
        <DatabaseErrorPanel
          friendlyMessage={loadError.friendly}
          errorMessage={loadError.message}
          errorCode={loadError.code}
        />
        <p className="text-sm">
          <Link href="/jobs" className="font-medium text-blue-600 hover:text-blue-800">
            ← Back to all jobs
          </Link>
        </p>
      </PageContainer>
    );
  }

  if (!job) {
    notFound();
  }

  return (
    <PageContainer className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm">
          <Link
            href="/jobs"
            className="font-medium text-blue-600 transition hover:text-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-md"
          >
            ← All jobs
          </Link>
        </p>
        <AppLink href={`/jobs/${job.id}/edit`} className="w-full sm:w-auto">
          Edit job
        </AppLink>
      </div>

      <PageHeader
        title="Application details"
        description="Everything you saved for this role in one place. Use the application link to revisit the posting in a new tab."
      />

      {showUpdatedBanner ? <FlashBanner>Job updated successfully.</FlashBanner> : null}

      <JobDetailsCard job={job} />

      <div className="border-t border-slate-200 pt-8">
        <h2 className="mb-3 text-base font-semibold text-slate-900">Manage application</h2>
        <DeleteJobButton jobId={job.id} companyName={job.companyName} />
      </div>
    </PageContainer>
  );
}
