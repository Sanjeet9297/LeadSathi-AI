import { defineConfig } from "prisma/config";
import { existsSync } from "node:fs";

// Prisma CLI runs outside Next.js and needs to load the local environment.
if (existsSync(".env")) {
  process.loadEnvFile(".env");
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: { url: process.env.DATABASE_URL ?? "" },
});
