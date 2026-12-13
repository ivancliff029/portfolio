"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDatabase } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/session";

export async function moderateReview(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = formData.get("id");
  const status = formData.get("status");

  if (
    typeof id !== "string" ||
    !id ||
    (status !== "approved" && status !== "rejected")
  ) {
    throw new Error("Review moderation request is invalid.");
  }

  const result = await getDatabase().execute({
    sql: "UPDATE reviews SET status = ?, updated_at = ? WHERE id = ?",
    args: [status, Date.now(), id],
  });
  if (result.rowsAffected === 0) {
    throw new Error("Review no longer exists.");
  }

  revalidatePath("/reviews");
  revalidatePath("/admin");
  revalidatePath("/admin/reviews");
  redirect("/admin/reviews");
}

export async function deleteReview(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = formData.get("id");
  if (typeof id !== "string" || !id) {
    throw new Error("Review deletion request is invalid.");
  }

  const result = await getDatabase().execute({
    sql: "DELETE FROM reviews WHERE id = ?",
    args: [id],
  });
  if (result.rowsAffected === 0) {
    throw new Error("Review no longer exists.");
  }

  revalidatePath("/reviews");
  revalidatePath("/admin");
  revalidatePath("/admin/reviews");
  redirect("/admin/reviews");
}
