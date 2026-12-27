import { readdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";

try {
  const root = "prisma/migrations";
  const dirs = readdirSync(root, { withFileTypes: true }).filter((entry) => entry.isDirectory());
  if (dirs.length !== 1) throw new Error();
  const sql = readFileSync(`${root}/${dirs[0].name}/migration.sql`, "utf8");
  const statements = sql.replace(/^\s*--.*$/gm, "").split(";").map((s) => s.trim()).filter(Boolean);
  const expected = ["User", "Organization", "OrganizationMember", "Lead"].sort();
  const creates = statements.map((s) => s.match(/^CREATE TABLE `(\w+)`\s*\(/i)?.[1]).filter(Boolean).sort();
  const allowed = statements.every((s) =>
    /^CREATE TABLE `\w+`\s*\(/i.test(s) ||
    /^ALTER TABLE `\w+` ADD CONSTRAINT `\w+` FOREIGN KEY \(`\w+`\) REFERENCES `\w+`\(`\w+`\) ON DELETE RESTRICT ON UPDATE CASCADE$/i.test(s)
  );
  const destructive = statements.some((s) =>
    /\b(DROP|TRUNCATE|INSERT|UPDATE|DELETE|REPLACE|RENAME|GRANT|REVOKE)\b/i.test(
      s.replace(/ON DELETE RESTRICT ON UPDATE CASCADE/gi, "")
    )
  );
  const exactTables = JSON.stringify(creates) === JSON.stringify(expected);
  const ok = allowed && !destructive && exactTables && statements.length === 7;
  console.log(JSON.stringify({
    exactTables, allowedStatements: allowed, destructiveStatements: destructive,
    statementCount: statements.length, approved: ok,
    sha256: createHash("sha256").update(sql).digest("hex"),
  }));
  if (!ok) process.exitCode = 1;
} catch {
  console.log("Migration review failed.");
  process.exitCode = 1;
}
