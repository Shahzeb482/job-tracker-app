"use client";

import { useEffect } from "react";
import PageContainer from "@/components/layout/PageContainer";
import ErrorState from "@/components/shared/ErrorState";

export default function RootError(props) {
  const error = props.error;
  const reset = props.reset;

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageContainer className="py-10 sm:py-12">
      <ErrorState
        title="Something went wrong"
        description="An unexpected error occurred. Try again or use the sidebar to navigate elsewhere."
        onRetry={reset}
      />
    </PageContainer>
  );
}
