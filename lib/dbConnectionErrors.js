/**
 * Map Prisma / pg / Node errors to safe UI copy; keep details for server logs.
 */

function collectErrorCodes(error, depth = 0) {
  if (!error || depth > 5) return [];
  const codes = [];
  if (typeof error === "object" && error.code) {
    codes.push(String(error.code));
  }
  if (error instanceof Error && error.cause) {
    codes.push(...collectErrorCodes(error.cause, depth + 1));
  }
  return codes;
}

function errorMessageChain(error, depth = 0) {
  if (!error || depth > 5) return "";
  const self = error instanceof Error ? error.message : String(error);
  if (error instanceof Error && error.cause) {
    return `${self} ${errorMessageChain(error.cause, depth + 1)}`;
  }
  return self;
}

export function normalizeDatabaseError(error) {
  const message = errorMessageChain(error);
  const codes = collectErrorCodes(error);
  const combined = `${codes.join(" ")} ${message}`.toUpperCase();

  let friendly =
    "The database did not respond. Check that PostgreSQL is running and DATABASE_URL is correct, then try again.";

  if (combined.includes("ECONNREFUSED") || combined.includes("CONNECT ECONNREFUSED")) {
    friendly =
      "Could not connect to PostgreSQL (connection refused). On Windows, open Services (Win+R, type services.msc), find postgresql-x64-…, and click Start. Ensure DATABASE_URL uses the same host and port (usually localhost:5432).";
  }

  if (combined.includes("ENOTFOUND") || combined.includes("GETADDRINFO")) {
    friendly =
      "Could not resolve the database host from DATABASE_URL. Check the hostname in your connection string.";
  }

  if (combined.includes("ETIMEDOUT") || combined.includes("TIMEOUT")) {
    friendly =
      "The database connection timed out. Check your network, firewall, and that PostgreSQL is listening on the expected address.";
  }

  if (combined.includes("28P01") || combined.includes("PASSWORD AUTHENTICATION FAILED")) {
    friendly =
      "PostgreSQL rejected the username or password. Update DATABASE_URL with the correct user and password.";
  }

  if (combined.includes("3D000")) {
    friendly =
      "The database name in DATABASE_URL does not exist. Create it (e.g. job_tracker), then run npx prisma migrate dev.";
  }

  const prismaCode =
    error && typeof error === "object" && "code" in error && error.code
      ? String(error.code)
      : codes[0] || "";

  return {
    friendly,
    technical: message,
    prismaCode,
    codes,
  };
}
