import type { Client } from "@libsql/client";

export function recordLoginAttempt(
  database: Client,
  secret: string,
  email: string,
  ipAddress: string,
): Promise<boolean>;

export function clearEmailLoginAttempts(
  database: Client,
  secret: string,
  email: string,
  ipAddress: string,
): Promise<void>;
