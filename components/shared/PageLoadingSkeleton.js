import PageContainer from "@/components/layout/PageContainer";
import LoadingCard from "@/components/shared/LoadingCard";

export default function PageLoadingSkeleton({ statCount = 5, showCard = true }) {
  return (
    <PageContainer className="space-y-8">
      <div className="space-y-3">
        <div className="h-8 w-48 animate-pulse rounded-lg bg-slate-200 sm:h-9 sm:w-56" />
        <div className="h-4 w-full max-w-xl animate-pulse rounded bg-slate-100" />
        <div className="h-4 w-full max-w-lg animate-pulse rounded bg-slate-100" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {Array.from({ length: statCount }).map((_, i) => (
          <div
            key={i}
            className="animate-pulse rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="h-4 w-24 rounded bg-slate-200" />
            <div className="mt-3 h-9 w-16 rounded-md bg-slate-200" />
            <div className="mt-3 h-3 w-full rounded bg-slate-100" />
          </div>
        ))}
      </div>

      {showCard ? <LoadingCard /> : null}
    </PageContainer>
  );
}
