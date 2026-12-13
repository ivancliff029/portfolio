import { readFile } from "node:fs/promises";
import nextEnv from "@next/env";
import { createClient } from "@libsql/client";
import projectSeed from "./seed-projects-core.cjs";

const { loadEnvConfig } = nextEnv;
const { seedProjects } = projectSeed;
loadEnvConfig(process.cwd());

const url = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;

if (!url) {
  throw new Error("Set TURSO_DATABASE_URL before importing portfolio projects.");
}
if (!url.startsWith("file:") && !authToken) {
  throw new Error("Set TURSO_AUTH_TOKEN for the Turso database.");
}

const seedUrl = new URL("../db/seeds/projects.json", import.meta.url);
const projects = JSON.parse(await readFile(seedUrl, "utf8"));
const database = createClient({ url, authToken });

try {
  const count = await seedProjects(database, projects);
  console.log(`Portfolio import complete. Database currently contains ${count} projects.`);
} finally {
  database.close();
}
