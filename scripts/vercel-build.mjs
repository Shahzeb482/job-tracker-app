#!/usr/bin/env node
/**
 * Vercel build entry: run migrations only when DATABASE_URL is available.
 * First-time imports often omit env vars until after the project exists — without this,
 * `prisma migrate deploy` fails and blocks the entire deploy before Next.js builds.
 */
import "dotenv/config";
import { execSync } from "node:child_process";

const dbUrl = process.env.DATABASE_URL?.trim();

if (dbUrl) {
  try {
    execSync("npx prisma migrate deploy", {
      stdio: "inherit",
      env: process.env,
    });
  } catch {
    console.error(
      "\n[build] prisma migrate deploy failed. Check DATABASE_URL (SSL, host, credentials). " +
        "Neon/Supabase: use the direct or non-pooled URL for migrations if the pooler rejects DDL.\n"
    );
    process.exit(1);
  }
} else {
  console.warn(
    "\n[build] DATABASE_URL is not set — skipping prisma migrate deploy. " +
      "Add DATABASE_URL under Vercel → Settings → Environment Variables, then redeploy so migrations apply.\n"
  );
}

execSync("node ./node_modules/next/dist/bin/next build --webpack", {
  stdio: "inherit",
  env: process.env,
});
