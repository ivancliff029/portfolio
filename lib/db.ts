import "server-only";
import { createClient, type Client } from "@libsql/client";

let client: Client | undefined;

export function getDatabase(): Client {
  if (client) {
    return client;
  }

  const url = process.env.TURSO_DATABASE_URL;
  const authToken = process.env.TURSO_AUTH_TOKEN;

  if (!url) {
    throw new Error("TURSO_DATABASE_URL is required for admin authentication.");
  }

  if (!url.startsWith("file:") && !authToken) {
    throw new Error("TURSO_AUTH_TOKEN is required for the Turso database.");
  }

  client = createClient({ url, authToken });
  return client;
}
