import Link from "next/link";
import { notFound } from "next/navigation";
import PageContainer from "@/components/layout/PageContainer";
import JobForm from "@/components/jobs/JobForm";
import DeleteJobButton from "@/components/jobs/DeleteJobButton";
import DatabaseErrorPanel from "@/components/feedback/DatabaseErrorPanel";
import PageHeader from "@/components/shared/PageHeader";
import { prisma } from "@/lib/prisma";
import { updateJobAction } from "@/lib/actions/jobs";
import { jobRecordToFormValues } from "@/lib/validations/jobValidation";
import { normalizeDatabaseError } from "@/lib/dbConnectionErrors";
import { requireUser } from "@/lib/auth";

export default async function EditJobPage({ params }) {
  const user = await requireUser();
  const resolvedParams = await params;
  const jobId = resolvedParams?.id;

  let job = null;
  let loadError = null;

  try {
    job = await prisma.job.findFirst({
      where: { id: jobId, userId: user.id },
    });
  } catch (error) {
    console.error("[jobs/[id]/edit] prisma.job.findFirst failed:", error);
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
          title="Edit job"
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

  const updateJobForThisRecord = updateJobAction.bind(null, job.id);
  const formInitialValues = jobRecordToFormValues(job);

  return (
    <PageContainer className="space-y-8">
      <p className="text-sm">
        <Link
          href={`/jobs/${job.id}`}
          className="font-medium text-blue-600 transition hover:text-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-md"
        >
          ← Back to job details
        </Link>
      </p>

      <PageHeader
        title="Edit job"
        description={`Update the saved details for ${job.companyName}. Changes are stored in your database right away after you save.`}
      />

      <JobForm
        action={updateJobForThisRecord}
        mode="edit"
        initialValues={formInitialValues}
        jobId={job.id}
      />

      <section className="space-y-3 border-t border-slate-200 pt-8">
        <h2 className="text-base font-semibold text-slate-900">Danger zone</h2>
        <p className="text-sm text-slate-600">
          Removing this application cannot be undone. You can also delete from the job details page.
        </p>
        <DeleteJobButton jobId={job.id} companyName={job.companyName} />
      </section>
    </PageContainer>
  );
}
