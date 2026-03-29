/**
 * Runs prisma.job.findMany() once using the same driver stack as the app.
 * Load order: .env from project root, then Prisma + adapter.
 * Run: npm run db:test
 */
import fs from "node:fs";
import path from "node:path";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

function loadDatabaseUrl() {
  try {
    const envPath = path.join(process.cwd(), ".env");
    const text = fs.readFileSync(envPath, "utf8");
    for (const line of text.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const m = trimmed.match(/^DATABASE_URL\s*=\s*(.+)$/);
      if (!m) continue;
      let val = m[1].trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      return val;
    }
  } catch {
    // ignore
  }
  return process.env.DATABASE_URL || "";
}

const connectionString = loadDatabaseUrl().trim();
if (!connectionString) {
  console.error("DB connection test failed: DATABASE_URL is empty. Set it in .env");
  process.exit(1);
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
  log: ["error", "warn"],
});

try {
  const rows = await prisma.job.findMany({ take: 1 });
  console.log("DB connected: prisma.job.findMany OK (sample count capped, rows:", rows.length, ")");
  process.exit(0);
} catch (error) {
  console.error("DB connection failed:", error instanceof Error ? error.message : error);
  process.exit(1);
} finally {
  await prisma.$disconnect();
}
