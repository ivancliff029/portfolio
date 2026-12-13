"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getDatabase } from "@/lib/db";
import { verifyPassword } from "@/lib/auth/password.cjs";
import { clearEmailLoginAttempts, recordLoginAttempt } from "@/lib/auth/login-rate-limit";
import { createAdminSession } from "@/lib/auth/session";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function signIn(formData: FormData): Promise<void> {
  const emailValue = formData.get("email");
  const passwordValue = formData.get("password");

  if (
    typeof emailValue !== "string" ||
    typeof passwordValue !== "string" ||
    emailValue.length > 254 ||
    passwordValue.length === 0 ||
    Buffer.byteLength(passwordValue, "utf8") > 128
  ) {
    redirect("/admin/login?error=invalid");
  }

  const email = emailValue.trim().toLowerCase();
  if (!EMAIL_PATTERN.test(email)) {
    redirect("/admin/login?error=invalid");
  }

  const requestHeaders = await headers();
  const forwardedFor = requestHeaders.get("x-forwarded-for");
  const ipAddress =
    requestHeaders.get("x-real-ip")?.trim() ||
    forwardedFor?.split(",")[0]?.trim() ||
    "unknown";

  if (!(await recordLoginAttempt(email, ipAddress))) {
    redirect("/admin/login?error=rate-limited");
  }

  const result = await getDatabase().execute({
    sql: "SELECT id, password_hash FROM admin_users WHERE email = ? LIMIT 1",
    args: [email],
  });
  const row = result.rows[0];
  const userId = row && typeof row.id === "string" ? row.id : null;
  const storedPasswordHash =
    row && typeof row.password_hash === "string" ? row.password_hash : null;
  const passwordMatches = await verifyPassword(passwordValue, storedPasswordHash);

  if (!userId || !passwordMatches) {
    redirect("/admin/login?error=invalid");
  }

  await clearEmailLoginAttempts(email, ipAddress);
  await createAdminSession(userId);
  redirect("/admin");
}
