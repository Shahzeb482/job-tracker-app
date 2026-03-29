/** @typedef {"ALL" | "APPLIED" | "INTERVIEW" | "REJECTED" | "OFFER"} JobFilterStatus */
/** @typedef {"newest" | "oldest" | "company-az"} JobSortOption */

const VALID_STATUSES = new Set(["ALL", "APPLIED", "INTERVIEW", "REJECTED", "OFFER"]);
const VALID_SORTS = new Set(["newest", "oldest", "company-az"]);

const PRISMA_STATUSES = new Set(["APPLIED", "INTERVIEW", "REJECTED", "OFFER"]);

/**
 * Normalize raw search params from the Jobs page into safe values.
 * @param {Record<string, string | string[] | undefined> | null | undefined} raw
 * @returns {{ search: string, status: JobFilterStatus, sort: JobSortOption }}
 */
export function parseJobListParams(raw) {
  const pickFirst = (value) => {
    if (value == null) return "";
    return Array.isArray(value) ? String(value[0] ?? "") : String(value);
  };

  const searchRaw = pickFirst(raw?.search).trim();
  const statusRaw = pickFirst(raw?.status).toUpperCase();
  const sortRaw = pickFirst(raw?.sort).toLowerCase();

  const status = VALID_STATUSES.has(statusRaw) ? statusRaw : "ALL";
  const sort = VALID_SORTS.has(sortRaw) ? sortRaw : "newest";

  return {
    search: searchRaw,
    status,
    sort,
  };
}

/**
 * Build Prisma `where` and `orderBy` for the jobs list.
 * @param {{ search: string, status: JobFilterStatus, sort: JobSortOption }} parsed
 * @param {string} userId — only this user's jobs
 * @returns {{ where: object, orderBy: object }}
 */
export function buildJobListPrismaQuery(parsed, userId) {
  const { search, status, sort } = parsed;

  const conditions = [{ userId }];

  if (search) {
    conditions.push({
      OR: [
        { companyName: { contains: search, mode: "insensitive" } },
        { role: { contains: search, mode: "insensitive" } },
      ],
    });
  }

  if (status !== "ALL" && PRISMA_STATUSES.has(status)) {
    conditions.push({ status });
  }

  const where = { AND: conditions };

  /** @type {object} */
  let orderBy;
  switch (sort) {
    case "oldest":
      orderBy = { createdAt: "asc" };
      break;
    case "company-az":
      orderBy = { companyName: "asc" };
      break;
    case "newest":
    default:
      orderBy = { createdAt: "desc" };
      break;
  }

  return { where, orderBy };
}
