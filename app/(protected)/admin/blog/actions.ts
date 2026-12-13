"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDatabase } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/session";

function readField(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function makeSlug(value: string): string {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function parsePost(formData: FormData) {
  const title = readField(formData, "title");
  const slug = makeSlug(readField(formData, "slug") || title);
  const excerpt = readField(formData, "excerpt");
  const body = readField(formData, "body");
  const coverImageUrl = readField(formData, "coverImageUrl") || null;
  const statusValue = readField(formData, "status");

  if (
    title.length < 2 ||
    title.length > 120 ||
    !slug ||
    slug.length > 140 ||
    excerpt.length < 5 ||
    excerpt.length > 320 ||
    body.length < 20 ||
    body.length > 50000 ||
    (coverImageUrl !== null &&
      (!/^\/img\/[A-Za-z0-9._/-]+$/.test(coverImageUrl) || coverImageUrl.includes(".."))) ||
    (statusValue !== "draft" && statusValue !== "published")
  ) {
    throw new Error("Blog post fields are invalid.");
  }

  return { title, slug, excerpt, body, coverImageUrl, status: statusValue };
}

async function slugIsTaken(slug: string, exceptId?: string): Promise<boolean> {
  const result = await getDatabase().execute({
    sql: `SELECT id FROM blog_posts WHERE slug = ? ${exceptId ? "AND id != ?" : ""} LIMIT 1`,
    args: exceptId ? [slug, exceptId] : [slug],
  });
  return result.rows.length > 0;
}

export async function createBlogPost(formData: FormData): Promise<void> {
  await requireAdmin();
  const post = parsePost(formData);
  if (await slugIsTaken(post.slug)) {
    redirect("/admin/blog/create?error=slug");
  }

  const now = Date.now();
  await getDatabase().execute({
    sql: `
      INSERT INTO blog_posts (
        id, slug, title, excerpt, body, cover_image_url, status,
        published_at, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `,
    args: [
      randomUUID(),
      post.slug,
      post.title,
      post.excerpt,
      post.body,
      post.coverImageUrl,
      post.status,
      post.status === "published" ? now : null,
      now,
      now,
    ],
  });

  revalidatePath("/blogs");
  revalidatePath("/admin");
  revalidatePath("/admin/blog");
  redirect("/admin/blog");
}

export async function updateBlogPost(id: string, formData: FormData): Promise<void> {
  await requireAdmin();
  const post = parsePost(formData);
  if (await slugIsTaken(post.slug, id)) {
    redirect(`/admin/blog/update/${id}?error=slug`);
  }

  const database = getDatabase();
  const existing = await database.execute({
    sql: "SELECT slug, published_at FROM blog_posts WHERE id = ? LIMIT 1",
    args: [id],
  });
  const current = existing.rows[0];
  if (!current) {
    throw new Error("Blog post no longer exists.");
  }

  const now = Date.now();
  const publishedAt =
    post.status === "draft"
      ? null
      : current.published_at === null
        ? now
        : Number(current.published_at);

  await database.execute({
    sql: `
      UPDATE blog_posts SET slug = ?, title = ?, excerpt = ?, body = ?,
        cover_image_url = ?, status = ?, published_at = ?, updated_at = ?
      WHERE id = ?
    `,
    args: [
      post.slug,
      post.title,
      post.excerpt,
      post.body,
      post.coverImageUrl,
      post.status,
      publishedAt,
      now,
      id,
    ],
  });

  revalidatePath("/blogs");
  revalidatePath(`/blogs/${String(current.slug)}`);
  revalidatePath(`/blogs/${post.slug}`);
  revalidatePath("/admin");
  revalidatePath("/admin/blog");
  redirect("/admin/blog");
}

export async function deleteBlogPost(id: string): Promise<void> {
  await requireAdmin();
  const database = getDatabase();
  const existing = await database.execute({
    sql: "SELECT slug FROM blog_posts WHERE id = ? LIMIT 1",
    args: [id],
  });
  if (!existing.rows[0]) {
    throw new Error("Blog post no longer exists.");
  }

  await database.execute({ sql: "DELETE FROM blog_posts WHERE id = ?", args: [id] });
  revalidatePath("/blogs");
  revalidatePath(`/blogs/${String(existing.rows[0].slug)}`);
  revalidatePath("/admin");
  revalidatePath("/admin/blog");
  redirect("/admin/blog");
}
