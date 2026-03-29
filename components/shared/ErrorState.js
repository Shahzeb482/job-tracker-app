"use client";

import Button from "@/components/ui/Button";

export default function ErrorState(props) {
  const title = props.title ?? "Something went wrong";
  const description = props.description ?? "We could not load this page. Please try again.";
  const onRetry = props.onRetry;
  const retryLabel = props.retryLabel ?? "Try again";

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
        <span className="text-2xl font-bold" aria-hidden="true">
          !
        </span>
      </div>
      <h2 className="mt-4 text-lg font-semibold text-slate-900">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">{description}</p>
      {onRetry ? (
        <div className="mt-6">
          <Button type="button" onClick={onRetry}>
            {retryLabel}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
