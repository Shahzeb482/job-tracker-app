import PageContainer from "@/components/layout/PageContainer";
import JobForm from "@/components/jobs/JobForm";
import PageHeader from "@/components/shared/PageHeader";
import { createJobAction } from "@/lib/actions/jobs";
import { getTodayDateString } from "@/lib/validations/jobValidation";

export default function AddJobPage() {
  return (
    <PageContainer className="space-y-8">
      <PageHeader
        title="Add job"
        description="Add a new job application and keep your search organized in one place."
      />
      <JobForm
        action={createJobAction}
        mode="create"
        initialValues={{ dateApplied: getTodayDateString() }}
      />
    </PageContainer>
  );
}
