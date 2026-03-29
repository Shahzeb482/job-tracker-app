import Link from "next/link";
import PageContainer from "@/components/layout/PageContainer";
import Card from "@/components/ui/Card";
import StatsCard from "@/components/dashboard/StatsCard";
import RecentJobs from "@/components/dashboard/RecentJobs";
import DatabaseErrorPanel from "@/components/feedback/DatabaseErrorPanel";
import PageHeader from "@/components/shared/PageHeader";
import SectionHeading from "@/components/shared/SectionHeading";
import { prisma } from "@/lib/prisma";
import { normalizeDatabaseError } from "@/lib/dbConnectionErrors";
import { requireUser } from "@/lib/auth";

export default async function Home() {
  const user = await requireUser();
  let totalJobs = 0;
  let appliedCount = 0;
  let interviewCount = 0;
  let rejectedCount = 0;
  let offerCount = 0;
  let recentJobs = [];
  let loadError = null;

  try {
    const scope = { userId: user.id };
    const results = await Promise.all([
      prisma.job.count({ where: scope }),
      prisma.job.count({ where: { ...scope, status: "APPLIED" } }),
      prisma.job.count({ where: { ...scope, status: "INTERVIEW" } }),
      prisma.job.count({ where: { ...scope, status: "REJECTED" } }),
      prisma.job.count({ where: { ...scope, status: "OFFER" } }),
      prisma.job.findMany({
        where: scope,
        take: 5,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          companyName: true,
          role: true,
          status: true,
          dateApplied: true,
        },
      }),
    ]);

    totalJobs = results[0];
    appliedCount = results[1];
    interviewCount = results[2];
    rejectedCount = results[3];
    offerCount = results[4];
    recentJobs = results[5];
  } catch (error) {
    console.error("[home] dashboard queries failed:", error);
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
          title="Dashboard"
          description="Monitor your job search progress and keep your application pipeline organized."
        />
        <DatabaseErrorPanel
          friendlyMessage={loadError.friendly}
          errorMessage={loadError.message}
          errorCode={loadError.code}
        />
      </PageContainer>
    );
  }

  return (
    <PageContainer className="space-y-8">
      <PageHeader
        title="Dashboard"
        description="Monitor your job search progress and keep your application pipeline organized."
      />

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <StatsCard label="Total jobs" value={totalJobs} description="Everything in your tracker" />
        <StatsCard label="Applied" value={appliedCount} description="Waiting to hear back" />
        <StatsCard label="Interview" value={interviewCount} description="Active conversations" />
        <StatsCard label="Rejected" value={rejectedCount} description="Closed out for now" />
        <StatsCard label="Offer" value={offerCount} description="Wins on the board" />
      </section>

      <section>
        <Card className="space-y-5">
          <SectionHeading
            title="Recent applications"
            description="Your five most recently added applications (by saved date). Open any row for full details."
            aside={
              <Link
                href="/jobs"
                className="text-sm font-medium text-blue-600 transition hover:text-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-md"
              >
                View all jobs →
              </Link>
            }
          />
          <RecentJobs jobs={recentJobs} />
        </Card>
      </section>
    </PageContainer>
  );
}
