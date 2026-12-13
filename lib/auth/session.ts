import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getDatabase } from "@/lib/db";

const SESSION_COOKIE = "portfolio_admin_session";
const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7;

export interface AdminUser {
  id: string;
  email: string;
}

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function createAdminSession(userId: string): Promise<void> {
  const token = randomBytes(32).toString("base64url");
  const tokenHash = hashToken(token);
  const now = Date.now();
  const expiresAt = now + SESSION_DURATION_SECONDS * 1000;
  const database = getDatabase();

  await database.execute({
    sql: "DELETE FROM admin_sessions WHERE expires_at <= ?",
    args: [now],
  });
  await database.execute({
    sql: "INSERT INTO admin_sessions (token_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)",
    args: [tokenHash, userId, now, expiresAt],
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: SESSION_DURATION_SECONDS,
    expires: new Date(expiresAt),
  });
}

export async function getAdminSession(): Promise<AdminUser | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) {
    return null;
  }

  const result = await getDatabase().execute({
    sql: `
      SELECT admin_users.id, admin_users.email
      FROM admin_sessions
      INNER JOIN admin_users ON admin_users.id = admin_sessions.user_id
      WHERE admin_sessions.token_hash = ? AND admin_sessions.expires_at > ?
      LIMIT 1
    `,
    args: [hashToken(token), Date.now()],
  });

  const row = result.rows[0];
  if (!row || typeof row.id !== "string" || typeof row.email !== "string") {
    return null;
  }

  return { id: row.id, email: row.email };
}

export async function requireAdmin(): Promise<AdminUser> {
  const user = await getAdminSession();
  if (!user) {
    redirect("/admin/login");
  }

  return user;
}

export async function endAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (token) {
    await getDatabase().execute({
      sql: "DELETE FROM admin_sessions WHERE token_hash = ?",
      args: [hashToken(token)],
    });
  }

  cookieStore.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: 0,
    expires: new Date(0),
  });
}
