import PageContainer from "@/components/layout/PageContainer";

export default function JobsListLoadingSkeleton() {
  return (
    <PageContainer className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="space-y-3">
          <div className="h-8 w-40 animate-pulse rounded-lg bg-slate-200 sm:h-9" />
          <div className="h-4 w-full max-w-xl animate-pulse rounded bg-slate-100" />
        </div>
        <div className="h-10 w-28 shrink-0 animate-pulse rounded-lg bg-slate-200" />
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
          <div className="min-w-0 flex-1 space-y-2">
            <div className="h-3 w-16 animate-pulse rounded bg-slate-200" />
            <div className="h-10 w-full animate-pulse rounded-lg bg-slate-100" />
          </div>
          <div className="h-10 w-full animate-pulse rounded-lg bg-slate-200 sm:w-24" />
        </div>
        <div className="mt-6 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-2">
          <div className="space-y-2">
            <div className="h-3 w-14 animate-pulse rounded bg-slate-200" />
            <div className="h-10 w-full animate-pulse rounded-lg bg-slate-100" />
          </div>
          <div className="space-y-2">
            <div className="h-3 w-12 animate-pulse rounded bg-slate-200" />
            <div className="h-10 w-full animate-pulse rounded-lg bg-slate-100" />
          </div>
        </div>
        <div className="mt-8 border-t border-slate-100 pt-6">
          <div className="mb-4 flex justify-between">
            <div className="h-5 w-40 animate-pulse rounded bg-slate-200" />
            <div className="h-4 w-16 animate-pulse rounded bg-slate-100" />
          </div>
          <ul className="grid gap-4 lg:grid-cols-2">
            {[1, 2, 3, 4].map((i) => (
              <li key={i}>
                <div className="animate-pulse rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="flex justify-between gap-3">
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="h-3 w-24 rounded bg-slate-200" />
                      <div className="h-5 w-3/4 rounded bg-slate-200" />
                    </div>
                    <div className="h-6 w-20 shrink-0 rounded-full bg-slate-100" />
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="h-10 rounded bg-slate-50" />
                    <div className="h-10 rounded bg-slate-50" />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </PageContainer>
  );
}
