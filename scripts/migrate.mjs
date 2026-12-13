import { readFile } from "node:fs/promises";
import nextEnv from "@next/env";
import { createClient } from "@libsql/client";

const { loadEnvConfig } = nextEnv;
loadEnvConfig(process.cwd());

const url = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;

if (!url) {
  throw new Error("Set TURSO_DATABASE_URL before running database migrations.");
}
if (!url.startsWith("file:") && !authToken) {
  throw new Error("Set TURSO_AUTH_TOKEN for the Turso database.");
}

const migrationUrl = new URL("../db/migrations/0001_admin_auth.sql", import.meta.url);
const migration = await readFile(migrationUrl, "utf8");
const database = createClient({ url, authToken });

try {
  for (const statement of migration.split(";").map((part) => part.trim()).filter(Boolean)) {
    await database.execute(statement);
  }
  console.log("Admin authentication schema is up to date.");
} finally {
  database.close();
}
