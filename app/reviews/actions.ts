"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDatabase } from "@/lib/db";

function readField(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function submitReview(formData: FormData): Promise<void> {
  const title = readField(formData, "title");
  const reviewMessage = readField(formData, "reviewMessage");
  const name = readField(formData, "name");
  const email = readField(formData, "email").toLowerCase();
  const companyName = readField(formData, "companyName");
  const ratingValue = readField(formData, "rating");
  const rating = Number(ratingValue);

  if (
    readField(formData, "website") ||
    title.length < 3 ||
    title.length > 120 ||
    reviewMessage.length < 10 ||
    reviewMessage.length > 5000 ||
    name.length < 2 ||
    name.length > 80 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    companyName.length < 2 ||
    companyName.length > 120 ||
    !Number.isInteger(rating) ||
    rating < 1 ||
    rating > 5
  ) {
    redirect("/reviews?error=invalid");
  }

  const now = Date.now();
  await getDatabase().execute({
    sql: `
      INSERT INTO reviews (
        id, title, review_message, name, email, company_name, rating,
        status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?)
    `,
    args: [randomUUID(), title, reviewMessage, name, email, companyName, rating, now, now],
  });

  revalidatePath("/reviews");
  revalidatePath("/admin");
  revalidatePath("/admin/reviews");
  redirect("/reviews?submitted=1");
}
