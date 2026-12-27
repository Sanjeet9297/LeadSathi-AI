import { z } from "zod";

const databaseEnvironment = z.object({
  DATABASE_URL: z.string().url().refine((value) => value.startsWith("mysql://"), "Expected a MySQL URL"),
});

// Parse on demand so the disconnected preview can build without a database.
export function readDatabaseEnvironment(environment: NodeJS.ProcessEnv) {
  return databaseEnvironment.parse(environment);
}
