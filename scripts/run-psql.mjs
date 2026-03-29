/**
 * Runs psql using a discovered full path so PowerShell does not require PATH setup.
 * Usage: npm run db:psql -- -U postgres -h localhost -p 5432
 */
import { spawn } from "node:child_process";
import { findPsqlPath } from "./findPsqlPath.mjs";

const psqlPath = findPsqlPath();
if (!psqlPath) {
  console.error(
    "psql.exe not found. Run: npm run db:diagnose\n" +
      "Install PostgreSQL or add its bin folder to PATH (see scripts/windows/add-postgres-bin-to-path.ps1)."
  );
  process.exit(1);
}

const args = process.argv.slice(2);
const child = spawn(psqlPath, args, { stdio: "inherit", windowsHide: true });
child.on("exit", (code, signal) => {
  if (signal) process.exit(1);
  process.exit(code ?? 1);
});
