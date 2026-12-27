import { existsSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

async function main() {
  if (!existsSync(".env")) throw new Error();
  process.loadEnvFile(".env");
  const url = new URL(process.env.DATABASE_URL ?? "");
  if (url.protocol !== "mysql:" || url.hostname !== "localhost" || url.port !== "3306"
    || url.pathname !== "/leadsathi" || url.search || url.hash) throw new Error();
  const mysql = require("mysql2/promise");
  const connection = await mysql.createConnection(process.env.DATABASE_URL);
  try {
    const [rows] = await connection.query(
      "SELECT TABLE_NAME FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE()",
    );
    const expected = ["User", "Organization", "OrganizationMember", "Lead", "_prisma_migrations"];
    const names = rows.map((row) => row.TABLE_NAME);
    const result = {
      present: expected.filter((name) => names.includes(name)),
      missing: expected.filter((name) => !names.includes(name)),
      otherObjectCount: names.filter((name) => !expected.includes(name)).length,
    };
    if (names.includes("_prisma_migrations")) {
      const [migrations] = await connection.query(
        "SELECT finished_at, rolled_back_at, logs FROM _prisma_migrations",
      );
      result.migrations = migrations.map((row) => ({
        finished: row.finished_at !== null,
        rolledBack: row.rolled_back_at !== null,
        databaseErrorCode: (row.logs ?? "").match(/Database error code:\s*(\d+)/)?.[1] ?? null,
        prismaErrorCode: (row.logs ?? "").match(/P\d{4}/)?.[0] ?? null,
      }));
    }
    console.log(JSON.stringify(result));
  } finally {
    await connection.end();
  }
}

main().catch(() => {
  console.log("Read-only inspection failed. No connection details were printed.");
  process.exitCode = 1;
});
