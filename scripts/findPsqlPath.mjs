import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

/** Merges PSQL_EXE / POSTGRES_PSQL_PATH from project .env if not already set (no extra npm deps). */
export function loadPsqlKeysFromDotEnv() {
  try {
    const envPath = path.join(process.cwd(), ".env");
    const text = fs.readFileSync(envPath, "utf8");
    for (const line of text.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      if (key !== "PSQL_EXE" && key !== "POSTGRES_PSQL_PATH") continue;
      if (process.env[key]) continue;
      let val = trimmed.slice(eq + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      process.env[key] = val;
    }
  } catch {
    // no .env or unreadable — ignore
  }
}

/**
 * Resolves psql.exe on Windows: optional env override, PATH, Scoop shim, then EDB install folders.
 * Set PSQL_EXE (or POSTGRES_PSQL_PATH) to a full path if psql is not on PATH — e.g.
 * C:\Program Files\PostgreSQL\16\bin\psql.exe
 * @returns {string | null} Full path to psql.exe, or null.
 */
export function findPsqlPath() {
  loadPsqlKeysFromDotEnv();

  for (const envKey of ["PSQL_EXE", "POSTGRES_PSQL_PATH"]) {
    const fromEnv = process.env[envKey];
    if (fromEnv && fs.existsSync(fromEnv)) {
      return path.resolve(fromEnv);
    }
  }

  const userProfile = process.env.USERPROFILE;
  if (userProfile) {
    const scoopShim = path.join(userProfile, "scoop", "shims", "psql.exe");
    if (fs.existsSync(scoopShim)) {
      return scoopShim;
    }
  }

  try {
    const output = execFileSync("where.exe", ["psql"], {
      encoding: "utf8",
      windowsHide: true,
    }).trim();
    const firstLine = output.split(/\r?\n/)[0];
    if (firstLine && fs.existsSync(firstLine)) {
      return firstLine;
    }
  } catch {
    // where.exe failed — psql not on PATH
  }

  const roots = [
    path.join(process.env.ProgramFiles || "C:\\Program Files", "PostgreSQL"),
    path.join(process.env["ProgramFiles(x86)"] || "C:\\Program Files (x86)", "PostgreSQL"),
  ];

  const candidates = [];
  for (const root of roots) {
    if (!fs.existsSync(root)) continue;
    for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const candidate = path.join(root, entry.name, "bin", "psql.exe");
      if (fs.existsSync(candidate)) {
        candidates.push(candidate);
      }
    }
  }

  if (candidates.length === 0) return null;
  candidates.sort();
  return candidates[candidates.length - 1];
}
