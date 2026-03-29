import PageContainer from "@/components/layout/PageContainer";

export default function JobFormLoadingSkeleton() {
  return (
    <PageContainer className="space-y-8">
      <div className="space-y-3">
        <div className="h-8 w-48 animate-pulse rounded-lg bg-slate-200 sm:h-9" />
        <div className="h-4 w-full max-w-lg animate-pulse rounded bg-slate-100" />
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="h-5 w-40 animate-pulse rounded bg-slate-200" />
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="space-y-2">
              <div className="h-4 w-24 animate-pulse rounded bg-slate-100" />
              <div className="h-10 w-full animate-pulse rounded-lg bg-slate-100" />
            </div>
          ))}
        </div>
        <div className="mt-5 space-y-2">
          <div className="h-4 w-16 animate-pulse rounded bg-slate-100" />
          <div className="h-24 w-full animate-pulse rounded-lg bg-slate-100" />
        </div>
        <div className="mt-6 h-10 w-32 animate-pulse rounded-lg bg-slate-200" />
      </div>
    </PageContainer>
  );
}
