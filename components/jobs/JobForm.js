"use client";

import { useMemo, useActionState } from "react";
import { useFormStatus } from "react-dom";
import Card from "@/components/ui/Card";
import FlashBanner from "@/components/shared/FlashBanner";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import {
  JOB_STATUS_OPTIONS,
  JOB_TYPE_OPTIONS,
  getTodayDateString,
} from "@/lib/validations/jobValidation";

const initialFormState = {
  success: false,
  message: "",
  errors: {},
  values: {},
};

function FieldError({ message }) {
  if (!message) {
    return null;
  }

  return <p className="text-sm text-red-600">{message}</p>;
}

function SubmitButton({ labelWhileIdle }) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Saving..." : labelWhileIdle}
    </Button>
  );
}

export default function JobForm({
  action,
  mode = "create",
  initialValues = {},
  jobId = null,
}) {
  const [formState, formAction] = useActionState(action, initialFormState);

  const mergedValues = useMemo(() => {
    const returnedValues = formState.values;
    if (returnedValues && Object.keys(returnedValues).length > 0) {
      return returnedValues;
    }
    return {
      companyName: "",
      role: "",
      status: "",
      salary: "",
      location: "",
      jobType: "",
      applicationLink: "",
      notes: "",
      dateApplied: getTodayDateString(),
      ...initialValues,
    };
  }, [formState.values, initialValues]);

  const formRemountKey = useMemo(() => {
    if (formState.values && Object.keys(formState.values).length > 0) {
      return `submitted-${JSON.stringify(formState.values)}-${formState.message || ""}`;
    }
    return `fresh-${jobId ?? "create"}-${mode}-${mergedValues.dateApplied || ""}`;
  }, [formState.values, formState.message, jobId, mode, mergedValues.dateApplied]);

  const submitLabel = mode === "edit" ? "Update Job" : "Add Job";
  const cardTitle = mode === "edit" ? "Edit job details" : "Job Details";

  return (
    <Card className="space-y-6">
      <h2 className="text-base font-semibold text-slate-900 sm:text-lg">{cardTitle}</h2>

      {formState.message ? <FlashBanner variant="error">{formState.message}</FlashBanner> : null}

      <form key={formRemountKey} action={formAction} className="space-y-5">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="companyName" className="text-sm font-medium text-slate-700">
              Company Name *
            </label>
            <Input
              id="companyName"
              name="companyName"
              placeholder="e.g. Google"
              required
              defaultValue={mergedValues.companyName ?? ""}
              aria-invalid={Boolean(formState.errors.companyName)}
            />
            <FieldError message={formState.errors.companyName} />
          </div>

          <div className="space-y-2">
            <label htmlFor="role" className="text-sm font-medium text-slate-700">
              Role *
            </label>
            <Input
              id="role"
              name="role"
              placeholder="e.g. Frontend Developer"
              required
              defaultValue={mergedValues.role ?? ""}
              aria-invalid={Boolean(formState.errors.role)}
            />
            <FieldError message={formState.errors.role} />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="status" className="text-sm font-medium text-slate-700">
              Status *
            </label>
            <Select
              id="status"
              name="status"
              required
              defaultValue={mergedValues.status ?? ""}
              aria-invalid={Boolean(formState.errors.status)}
            >
              <option value="">Select status</option>
              {JOB_STATUS_OPTIONS.map((statusOption) => (
                <option key={statusOption.value} value={statusOption.value}>
                  {statusOption.label}
                </option>
              ))}
            </Select>
            <FieldError message={formState.errors.status} />
          </div>

          <div className="space-y-2">
            <label htmlFor="salary" className="text-sm font-medium text-slate-700">
              Salary
            </label>
            <Input
              id="salary"
              name="salary"
              type="number"
              placeholder="e.g. 75000"
              defaultValue={mergedValues.salary ?? ""}
              aria-invalid={Boolean(formState.errors.salary)}
            />
            <FieldError message={formState.errors.salary} />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="location" className="text-sm font-medium text-slate-700">
              Location
            </label>
            <Input
              id="location"
              name="location"
              placeholder="e.g. Remote or New York"
              defaultValue={mergedValues.location ?? ""}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="jobType" className="text-sm font-medium text-slate-700">
              Job Type
            </label>
            <Select
              id="jobType"
              name="jobType"
              defaultValue={mergedValues.jobType ?? ""}
              aria-invalid={Boolean(formState.errors.jobType)}
            >
              <option value="">Select job type</option>
              {JOB_TYPE_OPTIONS.map((jobTypeOption) => (
                <option key={jobTypeOption.value} value={jobTypeOption.value}>
                  {jobTypeOption.label}
                </option>
              ))}
            </Select>
            <FieldError message={formState.errors.jobType} />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="applicationLink" className="text-sm font-medium text-slate-700">
              Application Link
            </label>
            <Input
              id="applicationLink"
              name="applicationLink"
              type="url"
              placeholder="https://example.com/jobs/123"
              defaultValue={mergedValues.applicationLink ?? ""}
              aria-invalid={Boolean(formState.errors.applicationLink)}
            />
            <FieldError message={formState.errors.applicationLink} />
          </div>

          <div className="space-y-2">
            <label htmlFor="dateApplied" className="text-sm font-medium text-slate-700">
              Date Applied *
            </label>
            <Input
              id="dateApplied"
              name="dateApplied"
              type="date"
              required
              defaultValue={mergedValues.dateApplied ?? getTodayDateString()}
              aria-invalid={Boolean(formState.errors.dateApplied)}
            />
            <FieldError message={formState.errors.dateApplied} />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="notes" className="text-sm font-medium text-slate-700">
            Notes
          </label>
          <Textarea
            id="notes"
            name="notes"
            placeholder="Add any useful details about this opportunity..."
            defaultValue={mergedValues.notes ?? ""}
          />
        </div>

        <div className="pt-1">
          <SubmitButton labelWhileIdle={submitLabel} />
        </div>
      </form>
    </Card>
  );
}
