/**
 * Format a Date or ISO string for HTML date input (YYYY-MM-DD, local calendar).
 * @param {Date | string | null | undefined} dateValue
 * @returns {string}
 */
export function formatDateForFormInput(dateValue) {
  if (dateValue == null || dateValue === "") {
    return "";
  }
  const date = dateValue instanceof Date ? dateValue : new Date(dateValue);
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Format a Date or ISO string for display (date only).
 * @param {Date | string | null | undefined} dateValue
 * @returns {string}
 */
export function formatDate(dateValue) {
  if (dateValue == null || dateValue === "") {
    return "—";
  }
  const date = dateValue instanceof Date ? dateValue : new Date(dateValue);
  if (Number.isNaN(date.getTime())) {
    return "—";
  }
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/**
 * Format a Date or ISO string for display (date and time).
 * @param {Date | string | null | undefined} dateValue
 * @returns {string}
 */
export function formatDateTime(dateValue) {
  if (dateValue == null || dateValue === "") {
    return "—";
  }
  const date = dateValue instanceof Date ? dateValue : new Date(dateValue);
  if (Number.isNaN(date.getTime())) {
    return "—";
  }
  return date.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}
