import { readdir, readFile } from "node:fs/promises";
import nextEnv from "@next/env";
import { createClient } from "@libsql/client";
import migrationCore from "./migration-core.cjs";

const { loadEnvConfig } = nextEnv;
const { applyMigrations } = migrationCore;
loadEnvConfig(process.cwd());

const url = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;

if (!url) {
  throw new Error("Set TURSO_DATABASE_URL before running database migrations.");
}
if (!url.startsWith("file:") && !authToken) {
  throw new Error("Set TURSO_AUTH_TOKEN for the Turso database.");
}

const database = createClient({ url, authToken });
const migrationsDirectory = new URL("../db/migrations/", import.meta.url);
const migrations = await Promise.all((await readdir(migrationsDirectory))
  .filter((file) => /^\d+_[a-z0-9_-]+\.sql$/i.test(file))
  .sort()
  .map(async (file) => ({
    version: file.slice(0, -4),
    sql: await readFile(new URL(file, migrationsDirectory), "utf8"),
  })));

try {
  const applied = await applyMigrations(database, migrations);
  for (const version of applied) {
    console.log(`Applied migration ${version}.`);
  }
  console.log("Database migrations are up to date.");
} finally {
  database.close();
}
