import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import {
  databaseUrlLooksIncomplete,
  isLocalDatabaseUrl,
} from "@/lib/databaseUrl";

const globalForPrisma = globalThis;
/** Always from environment — never hardcode a database host. */
const connectionString = (process.env.DATABASE_URL || "").trim();

if (!connectionString) {
  console.error(
    "[prisma] DATABASE_URL is missing. Set it in the environment (Vercel → Settings → Environment Variables for production). See .env.example."
  );
  if (process.env.NODE_ENV === "production") {
    console.error(
      "[prisma] Production: database features will fail until DATABASE_URL points to your hosted PostgreSQL (not localhost)."
    );
  }
} else {
  if (process.env.VERCEL === "1" && isLocalDatabaseUrl(connectionString)) {
    console.error(
      "[prisma] DATABASE_URL points to localhost on Vercel. Set DATABASE_URL to your hosted Postgres URL in Vercel → Environment Variables."
    );
  }
  const check = databaseUrlLooksIncomplete(connectionString);
  if (check.incomplete) {
    console.warn("[prisma]", check.reason);
  }
}

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    adapter: new PrismaPg({ connectionString }),
    log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  });

globalForPrisma.prisma = prisma;
