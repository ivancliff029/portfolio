"use server";

import { redirect } from "next/navigation";
import { endAdminSession, requireAdmin } from "@/lib/auth/session";

export async function signOut(): Promise<void> {
  await requireAdmin();
  await endAdminSession();
  redirect("/admin/login");
}
