"use client";

import { useState, useTransition } from "react";
import Button from "@/components/ui/Button";
import { deleteJobAction } from "@/lib/actions/jobs";

export default function DeleteJobButton({ jobId, companyName }) {
  const [isConfirming, setIsConfirming] = useState(false);
  const [actionError, setActionError] = useState("");
  const [isPending, startTransition] = useTransition();

  const safeCompanyLabel =
    typeof companyName === "string" && companyName.trim() ? companyName.trim() : "this job";

  function handleDeleteClick() {
    setActionError("");
    setIsConfirming(true);
  }

  function handleCancelClick() {
    setIsConfirming(false);
    setActionError("");
  }

  function handleConfirmDelete() {
    setActionError("");
    startTransition(async () => {
      try {
        const result = await deleteJobAction(jobId);
        if (result && result.success === false) {
          setActionError(result.message || "Could not delete this job. Please try again.");
        }
      } catch (error) {
        const digest = error && typeof error === "object" ? error.digest : undefined;
        const isRedirect =
          typeof digest === "string" && digest.startsWith("NEXT_REDIRECT");
        if (!isRedirect) {
          setActionError("Could not delete this job. Please try again.");
        }
      }
    });
  }

  if (isConfirming) {
    return (
      <div className="flex flex-col gap-3 rounded-lg border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-red-900">Delete this application?</p>
          <p className="text-sm text-red-800">
            {safeCompanyLabel} will be removed permanently. This cannot be undone.
          </p>
          {actionError ? (
            <p className="text-sm text-red-700" role="alert">
              {actionError}
            </p>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="secondary" onClick={handleCancelClick} disabled={isPending}>
            Cancel
          </Button>
          <Button type="button" variant="danger" onClick={handleConfirmDelete} disabled={isPending}>
            {isPending ? "Deleting..." : "Delete permanently"}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={handleDeleteClick}
        className="inline-flex w-full items-center justify-center rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-medium text-red-700 shadow-sm transition hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 sm:w-auto"
      >
        Delete job
      </button>
      {actionError ? (
        <p className="text-sm text-red-600" role="alert">
          {actionError}
        </p>
      ) : null}
    </div>
  );
}
