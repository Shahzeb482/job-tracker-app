import { formatDateForFormInput } from "@/lib/utils/formatDate";

export const JOB_STATUS_OPTIONS = [
  { value: "APPLIED", label: "Applied" },
  { value: "INTERVIEW", label: "Interview" },
  { value: "REJECTED", label: "Rejected" },
  { value: "OFFER", label: "Offer" },
];

export const JOB_TYPE_OPTIONS = [
  { value: "FULL_TIME", label: "Full-time" },
  { value: "PART_TIME", label: "Part-time" },
  { value: "INTERNSHIP", label: "Internship" },
  { value: "REMOTE", label: "Remote" },
  { value: "ON_SITE", label: "On-site" },
  { value: "HYBRID", label: "Hybrid" },
];

const STATUS_VALUES = new Set(JOB_STATUS_OPTIONS.map((option) => option.value));
const JOB_TYPE_VALUES = new Set(JOB_TYPE_OPTIONS.map((option) => option.value));

const getTrimmedString = (value) => {
  if (typeof value !== "string") {
    return "";
  }

  return value.trim();
};

const isValidDateValue = (value) => {
  if (!value) {
    return false;
  }

  return !Number.isNaN(new Date(value).getTime());
};

const isValidUrl = (value) => {
  try {
    // eslint-disable-next-line no-new
    new URL(value);
    return true;
  } catch {
    return false;
  }
};

export function getTodayDateString() {
  const currentDate = new Date();
  const year = currentDate.getFullYear();
  const month = String(currentDate.getMonth() + 1).padStart(2, "0");
  const day = String(currentDate.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Map a Job record from the database to plain strings for the job form.
 * @param {object} jobRecord
 * @returns {Record<string, string>}
 */
export function jobRecordToFormValues(jobRecord) {
  return {
    companyName: jobRecord.companyName ?? "",
    role: jobRecord.role ?? "",
    status: jobRecord.status ?? "",
    salary: jobRecord.salary != null ? String(jobRecord.salary) : "",
    location: jobRecord.location ?? "",
    jobType: jobRecord.jobType ?? "",
    applicationLink: jobRecord.applicationLink ?? "",
    notes: jobRecord.notes ?? "",
    dateApplied: formatDateForFormInput(jobRecord.dateApplied),
  };
}

export function parseAndValidateJobData(inputData) {
  const errors = {};

  const companyName = getTrimmedString(inputData.companyName);
  const role = getTrimmedString(inputData.role);
  const status = getTrimmedString(inputData.status);
  const salaryInput = getTrimmedString(inputData.salary);
  const location = getTrimmedString(inputData.location);
  const jobType = getTrimmedString(inputData.jobType);
  const applicationLink = getTrimmedString(inputData.applicationLink);
  const notes = getTrimmedString(inputData.notes);
  const dateAppliedInput = getTrimmedString(inputData.dateApplied);

  if (!companyName) {
    errors.companyName = "Company name is required.";
  } else if (companyName.length > 200) {
    errors.companyName = "Company name must be at most 200 characters.";
  }

  if (!role) {
    errors.role = "Role is required.";
  } else if (role.length > 200) {
    errors.role = "Role must be at most 200 characters.";
  }

  if (!status) {
    errors.status = "Status is required.";
  } else if (!STATUS_VALUES.has(status)) {
    errors.status = "Please select a valid status.";
  }

  let salary = null;
  if (salaryInput) {
    const parsedSalary = Number(salaryInput);
    if (Number.isNaN(parsedSalary)) {
      errors.salary = "Salary must be a valid number.";
    } else {
      const rounded = Math.round(parsedSalary);
      if (rounded < 0 || rounded > 2_000_000_000) {
        errors.salary = "Salary must be between 0 and 2,000,000,000.";
      } else {
        salary = rounded;
      }
    }
  }

  if (applicationLink.length > 2000) {
    errors.applicationLink = "Application link must be at most 2000 characters.";
  } else if (applicationLink && !isValidUrl(applicationLink)) {
    errors.applicationLink = "Application link must be a valid URL.";
  }

  if (!dateAppliedInput) {
    errors.dateApplied = "Date applied is required.";
  } else if (!isValidDateValue(dateAppliedInput)) {
    errors.dateApplied = "Please enter a valid date.";
  }

  if (location.length > 500) {
    errors.location = "Location must be at most 500 characters.";
  }

  if (notes.length > 10000) {
    errors.notes = "Notes must be at most 10,000 characters.";
  }

  if (jobType && !JOB_TYPE_VALUES.has(jobType)) {
    errors.jobType = "Please select a valid job type.";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: {
      companyName,
      role,
      status,
      salary,
      location: location || null,
      jobType: jobType || null,
      applicationLink: applicationLink || null,
      notes: notes || null,
      dateApplied: new Date(dateAppliedInput),
    },
  };
}
