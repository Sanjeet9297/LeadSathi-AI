import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { spawnSync } from "node:child_process";

const require = createRequire(import.meta.url);

async function main() {
  if (!existsSync(".env")) throw new Error("ENV_FILE_MISSING");
  process.loadEnvFile(".env");
  const url = new URL(process.env.DATABASE_URL ?? "");
  if (url.protocol !== "mysql:" || url.hostname !== "localhost" || url.port !== "3306"
    || url.pathname !== "/leadsathi" || url.search || url.hash) {
    throw new Error("TARGET_MISMATCH");
  }
  console.log("Local target verified.");

  // Prisma diff reads the configured datasource without modifying it.
  const diff = spawnSync(process.execPath, [
    "node_modules/prisma/build/index.js", "migrate", "diff",
    "--from-config-datasource", "--to-empty", "--exit-code",
  ], { encoding: "utf8", env: process.env, maxBuffer: 8 * 1024 * 1024 });
  if (diff.status !== 0 && diff.status !== 2) {
    const code = (diff.stderr ?? "").match(/\bP\d{4}\b/)?.[0] ?? "UNKNOWN";
    console.log(`Prisma connection or introspection failed (${code}).`);
    process.exitCode = 1;
    return;
  }
  console.log(`Prisma connection succeeded; schema empty: ${diff.status === 0}.`);

  // Count visible objects in MySQL's catalog, including objects Prisma may omit.
  const mysql = require("mysql2/promise");
  const connection = await mysql.createConnection(process.env.DATABASE_URL);
  try {
    const [rows] = await connection.query(`
      SELECT DATABASE() AS db,
        (SELECT COUNT(*) FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE()) AS tablesCount,
        (SELECT COUNT(*) FROM information_schema.ROUTINES WHERE ROUTINE_SCHEMA = DATABASE()) AS routinesCount,
        (SELECT COUNT(*) FROM information_schema.EVENTS WHERE EVENT_SCHEMA = DATABASE()) AS eventsCount,
        (SELECT COUNT(*) FROM information_schema.TRIGGERS WHERE TRIGGER_SCHEMA = DATABASE()) AS triggersCount
    `);
    const row = rows[0];
    const counts = [row.tablesCount, row.routinesCount, row.eventsCount, row.triggersCount].map(Number);
    const matches = row.db === "leadsathi";
    const empty = matches && diff.status === 0 && counts.every((count) => count === 0);
    console.log(JSON.stringify({
      databaseMatches: matches, visibleTablesAndViews: counts[0],
      visibleRoutines: counts[1], visibleEvents: counts[2], visibleTriggers: counts[3], empty,
    }));
    if (!empty) process.exitCode = 2;
  } finally {
    await connection.end();
  }
}

main().catch(() => {
  console.log("Verification failed. No connection details were printed.");
  process.exitCode = 1;
});
