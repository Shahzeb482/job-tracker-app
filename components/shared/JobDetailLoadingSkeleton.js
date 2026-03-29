import PageContainer from "@/components/layout/PageContainer";

export default function JobDetailLoadingSkeleton() {
  return (
    <PageContainer className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="h-4 w-28 animate-pulse rounded bg-slate-200" />
        <div className="h-10 w-28 animate-pulse rounded-lg bg-slate-200" />
      </div>
      <div className="space-y-3">
        <div className="h-8 w-64 animate-pulse rounded-lg bg-slate-200" />
        <div className="h-4 w-full max-w-lg animate-pulse rounded bg-slate-100" />
      </div>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 flex-1 space-y-2">
              <div className="h-4 w-32 animate-pulse rounded bg-slate-200" />
              <div className="h-7 w-48 animate-pulse rounded bg-slate-200" />
            </div>
            <div className="h-6 w-24 animate-pulse rounded-full bg-slate-200" />
          </div>
        </div>
        <div className="px-5 py-2 sm:px-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="border-b border-slate-100 py-4 last:border-0">
              <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-slate-200 pt-6">
        <div className="mb-3 h-4 w-40 animate-pulse rounded bg-slate-200" />
        <div className="h-10 w-full max-w-xs animate-pulse rounded-lg bg-slate-100" />
      </div>
    </PageContainer>
  );
}
