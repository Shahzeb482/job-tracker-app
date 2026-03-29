#!/usr/bin/env node
/**
 * Vercel build: optional prisma migrate deploy (only when DATABASE_URL is set and valid for cloud),
 * then always `next build`. Never runs `prisma migrate dev`.
 */
import "dotenv/config";
import { execSync } from "node:child_process";

function isLocalDatabaseUrl(connectionString) {
  if (!connectionString?.trim()) return false;
  try {
    const host = new URL(connectionString).hostname.toLowerCase();
    return host === "localhost" || host === "127.0.0.1" || host === "::1";
  } catch {
    return false;
  }
}

const dbUrl = process.env.DATABASE_URL?.trim();
const onVercel = process.env.VERCEL === "1";

if (dbUrl && onVercel && isLocalDatabaseUrl(dbUrl)) {
  console.error(
    "\n[build] DATABASE_URL must not point to localhost on Vercel.\n" +
      "Set DATABASE_URL in Vercel → Environment Variables to your hosted PostgreSQL URL (e.g. Neon, Supabase).\n"
  );
  process.exit(1);
}

if (dbUrl) {
  try {
    execSync("npx prisma migrate deploy", {
      stdio: "inherit",
      env: process.env,
    });
  } catch {
    console.error(
      "\n[build] prisma migrate deploy failed. Check DATABASE_URL (SSL, credentials, network). " +
        "For poolers, try a direct/non-pooled URL for migrations if your provider recommends it.\n"
    );
    process.exit(1);
  }
} else {
  console.warn(
    "\n[build] DATABASE_URL is not set — skipping prisma migrate deploy.\n" +
      "Add DATABASE_URL in Vercel → Environment Variables, then redeploy so migrations apply.\n"
  );
}

execSync("node ./node_modules/next/dist/bin/next build --webpack", {
  stdio: "inherit",
  env: process.env,
});
