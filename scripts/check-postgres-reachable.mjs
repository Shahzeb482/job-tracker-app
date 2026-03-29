/**
 * TCP check: can we reach the host:port from DATABASE_URL?
 * Does not validate username/password (use prisma migrate for that).
 * Run: npm run db:check
 */
import net from "node:net";
import fs from "node:fs";
import path from "node:path";

function loadDatabaseUrlFromEnvFile() {
  try {
    const envPath = path.join(process.cwd(), ".env");
    const text = fs.readFileSync(envPath, "utf8");
    for (const line of text.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const match = trimmed.match(/^DATABASE_URL\s*=\s*(.+)$/);
      if (!match) continue;
      let val = match[1].trim();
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

function parseTarget(connectionString) {
  try {
    const url = new URL(connectionString);
    return {
      host: url.hostname || "localhost",
      port: url.port ? Number(url.port) : 5432,
    };
  } catch {
    return { host: "localhost", port: 5432 };
  }
}

function testPort(host, port, timeoutMs) {
  return new Promise((resolve) => {
    const socket = net.connect({ host, port }, () => {
      socket.end();
      resolve({ ok: true });
    });
    socket.setTimeout(timeoutMs);
    socket.on("timeout", () => {
      socket.destroy();
      resolve({ ok: false, reason: "timeout" });
    });
    socket.on("error", (err) => {
      resolve({ ok: false, reason: err.code || err.message || "error" });
    });
  });
}

const connectionString = loadDatabaseUrlFromEnvFile();
const { host, port } = parseTarget(connectionString);

console.log("--- PostgreSQL reachability (TCP) ---");
console.log(`Target: ${host}:${port} (from DATABASE_URL host/port only)`);

if (!connectionString.trim()) {
  console.error("DATABASE_URL is empty. Set it in .env");
  process.exit(1);
}

const result = await testPort(host, port, 4000);

if (result.ok) {
  console.log("OK: something is accepting TCP connections on this address.");
  console.log("Next: npx prisma migrate dev  (validates auth + database name)");
  process.exit(0);
}

console.error("FAILED:", result.reason);
if (result.reason === "ECONNREFUSED") {
  console.error(
    "Nothing is listening (common: PostgreSQL service stopped). On Windows: Win+R → services.msc → start postgresql-x64-*"
  );
}
process.exit(1);
