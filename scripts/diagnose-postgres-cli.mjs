/**
 * Checks whether psql can be resolved (PATH, .env PSQL_EXE, Scoop, EDB install path).
 * Run: npm run db:diagnose
 */
import fs from "node:fs";
import path from "node:path";
import { findPsqlPath } from "./findPsqlPath.mjs";

const resolved = findPsqlPath();

console.log("--- PostgreSQL CLI diagnosis ---");
if (resolved) {
  console.log("psql found at:", resolved);
  console.log("Tip: run  npm run db:psql -- -U postgres -h localhost -p 5432");
} else {
  console.log("psql NOT found.");
  const pgRoot = path.join(process.env.ProgramFiles || "C:\\Program Files", "PostgreSQL");
  if (!fs.existsSync(pgRoot)) {
    console.log("Expected folder missing:", pgRoot);
  }
  console.log("Install PostgreSQL (include Command Line Tools) from https://www.postgresql.org/download/windows/");
  console.log("Then run:  powershell -ExecutionPolicy Bypass -File .\\scripts\\windows\\add-postgres-bin-to-path.ps1");
  console.log("");
  console.log("If psql.exe exists elsewhere, set PSQL_EXE in .env or Windows to the full path, then run this again.");
}
