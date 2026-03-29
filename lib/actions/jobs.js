"use server";

import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { parseAndValidateJobData } from "@/lib/validations/jobValidation";
import { normalizeDatabaseError } from "@/lib/dbConnectionErrors";

const getFormValue = (formData, fieldName) => {
  const value = formData.get(fieldName);
  return typeof value === "string" ? value : "";
};

async function getSessionUserId() {
  const session = await auth();
  const id = session?.user?.id;
  return typeof id === "string" ? id : null;
}

export async function createJobAction(previousState, formData) {
  const userId = await getSessionUserId();
  if (!userId) {
    return {
      success: false,
      message: "You must be signed in to add a job.",
      errors: {},
      values: {},
    };
  }

  const formValues = {
    companyName: getFormValue(formData, "companyName"),
    role: getFormValue(formData, "role"),
    status: getFormValue(formData, "status"),
    salary: getFormValue(formData, "salary"),
    location: getFormValue(formData, "location"),
    jobType: getFormValue(formData, "jobType"),
    applicationLink: getFormValue(formData, "applicationLink"),
    notes: getFormValue(formData, "notes"),
    dateApplied: getFormValue(formData, "dateApplied"),
  };

  const validationResult = parseAndValidateJobData(formValues);

  if (!validationResult.success) {
    return {
      success: false,
      message: "Please fix the highlighted fields and try again.",
      errors: validationResult.errors,
      values: formValues,
    };
  }

  try {
    await prisma.job.create({
      data: {
        ...validationResult.data,
        userId,
      },
    });
  } catch (error) {
    console.error("[jobs] createJobAction prisma.job.create failed:", error);
    const normalized = normalizeDatabaseError(error);
    return {
      success: false,
      message: normalized.friendly,
      errors: {},
      values: formValues,
    };
  }

  redirect("/jobs?created=1");
}

export async function updateJobAction(jobId, previousState, formData) {
  const userId = await getSessionUserId();
  if (!userId) {
    return {
      success: false,
      message: "You must be signed in to update a job.",
      errors: {},
      values: {},
    };
  }

  const formValues = {
    companyName: getFormValue(formData, "companyName"),
    role: getFormValue(formData, "role"),
    status: getFormValue(formData, "status"),
    salary: getFormValue(formData, "salary"),
    location: getFormValue(formData, "location"),
    jobType: getFormValue(formData, "jobType"),
    applicationLink: getFormValue(formData, "applicationLink"),
    notes: getFormValue(formData, "notes"),
    dateApplied: getFormValue(formData, "dateApplied"),
  };

  if (!jobId || typeof jobId !== "string") {
    return {
      success: false,
      message: "Something went wrong. Please refresh the page and try again.",
      errors: {},
      values: formValues,
    };
  }

  const validationResult = parseAndValidateJobData(formValues);

  if (!validationResult.success) {
    return {
      success: false,
      message: "Please fix the highlighted fields and try again.",
      errors: validationResult.errors,
      values: formValues,
    };
  }

  try {
    const existing = await prisma.job.findFirst({
      where: { id: jobId, userId },
    });
    if (!existing) {
      return {
        success: false,
        message: "This job could not be found. It may have been deleted.",
        errors: {},
        values: formValues,
      };
    }

    await prisma.job.update({
      where: { id: jobId },
      data: validationResult.data,
    });
  } catch (error) {
    console.error("[jobs] updateJobAction prisma.job.update failed:", error);
    const normalized = normalizeDatabaseError(error);
    const isMissing =
      error && typeof error === "object" && error.code === "P2025";
    return {
      success: false,
      message: isMissing
        ? "This job could not be found. It may have been deleted."
        : normalized.friendly,
      errors: {},
      values: formValues,
    };
  }

  redirect(`/jobs/${jobId}?updated=1`);
}

export async function deleteJobAction(jobId) {
  const userId = await getSessionUserId();
  if (!userId) {
    return {
      success: false,
      message: "You must be signed in to delete a job.",
    };
  }

  if (!jobId || typeof jobId !== "string") {
    return {
      success: false,
      message: "Invalid job reference. Please go back to the job list and try again.",
    };
  }

  try {
    const existing = await prisma.job.findFirst({
      where: { id: jobId, userId },
    });
    if (!existing) {
      return {
        success: false,
        message: "This job was already removed.",
      };
    }

    await prisma.job.delete({
      where: { id: jobId },
    });
  } catch (error) {
    console.error("[jobs] deleteJobAction prisma.job.delete failed:", error);
    const normalized = normalizeDatabaseError(error);
    const isMissing =
      error && typeof error === "object" && error.code === "P2025";
    return {
      success: false,
      message: isMissing
        ? "This job was already removed."
        : normalized.friendly,
    };
  }

  redirect("/jobs?deleted=1");
}
