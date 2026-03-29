import Link from "next/link";
import PageContainer from "@/components/layout/PageContainer";

export default function JobNotFound() {
  return (
    <PageContainer className="space-y-6 py-12">
      <h1 className="text-xl font-semibold text-slate-900">Job not found</h1>
      <p className="text-slate-600">This application may have been removed or the link is incorrect.</p>
      <Link href="/jobs" className="font-medium text-blue-600 hover:text-blue-800">
        ← Back to all jobs
      </Link>
    </PageContainer>
  );
}
