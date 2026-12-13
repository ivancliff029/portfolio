import type { Client } from "@libsql/client";

export function applyMigrations(
  database: Client,
  migrations: Array<{ version: string; sql: string }>,
): Promise<string[]>;
