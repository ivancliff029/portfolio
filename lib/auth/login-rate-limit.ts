import "server-only";
import { getDatabase } from "@/lib/db";
import rateLimit from "./login-rate-limit-core.cjs";

function getRateLimitSecret(): string {
  const secret = process.env.AUTH_RATE_LIMIT_SECRET;
  if (!secret || Buffer.byteLength(secret, "utf8") < 32) {
    throw new Error("AUTH_RATE_LIMIT_SECRET must contain at least 32 bytes.");
  }

  return secret;
}

export function recordLoginAttempt(email: string, ipAddress: string): Promise<boolean> {
  return rateLimit.recordLoginAttempt(getDatabase(), getRateLimitSecret(), email, ipAddress);
}

export function clearEmailLoginAttempts(email: string, ipAddress: string): Promise<void> {
  return rateLimit.clearEmailLoginAttempts(getDatabase(), getRateLimitSecret(), email, ipAddress);
}
