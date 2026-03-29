"use client";

import { useEffect } from "react";
import PageContainer from "@/components/layout/PageContainer";
import ErrorState from "@/components/shared/ErrorState";

export default function JobsRouteError({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageContainer className="py-10 sm:py-12">
      <ErrorState
        title="Could not load jobs"
        description="We could not load your job list. Check your connection and try again."
        onRetry={reset}
      />
    </PageContainer>
  );
}
