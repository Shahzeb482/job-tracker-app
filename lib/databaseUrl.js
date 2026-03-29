/**
 * Helpers for DATABASE_URL — do not log full URLs (contain secrets).
 */

const TEMPLATE_MARKERS = [
  "YOUR_POSTGRES_PASSWORD",
  "YOUR_PASSWORD",
  "@HOST:",
  "://USER:",
  "://USER@",
  ":PASSWORD@",
  "/DATABASE",
];

export function parsePostgresConnectionTarget(connectionString) {
  if (!connectionString || typeof connectionString !== "string") {
    return null;
  }
  try {
    const url = new URL(connectionString);
    const database = url.pathname.replace(/^\//, "").split("?")[0] || null;
    return {
      host: url.hostname || "localhost",
      port: url.port ? Number(url.port) : 5432,
      database,
    };
  } catch {
    return null;
  }
}

/**
 * True if URL host is localhost / loopback (invalid for Vercel production DB).
 * @param {string | undefined} connectionString
 */
export function isLocalDatabaseUrl(connectionString) {
  if (!connectionString || typeof connectionString !== "string") {
    return false;
  }
  try {
    const host = new URL(connectionString).hostname.toLowerCase();
    return host === "localhost" || host === "127.0.0.1" || host === "::1";
  } catch {
    return false;
  }
}

export function databaseUrlLooksIncomplete(connectionString) {
  if (!connectionString || !String(connectionString).trim()) {
    return { incomplete: true, reason: "DATABASE_URL is missing or empty." };
  }
  const value = String(connectionString);
  const upper = value.toUpperCase();
  for (const marker of TEMPLATE_MARKERS) {
    if (upper.includes(marker.toUpperCase())) {
      return {
        incomplete: true,
        reason: `DATABASE_URL still contains a template (${marker}). Use your real PostgreSQL password.`,
      };
    }
  }
  return { incomplete: false };
}
