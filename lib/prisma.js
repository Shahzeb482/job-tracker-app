import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import { databaseUrlLooksIncomplete } from "@/lib/databaseUrl";

const globalForPrisma = globalThis;
const connectionString = (process.env.DATABASE_URL || "").trim();

if (!connectionString) {
  console.error(
    "[prisma] DATABASE_URL is missing. Add it to .env (see .env.example). Prisma CLI reads the same variable via prisma.config.ts."
  );
} else {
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
