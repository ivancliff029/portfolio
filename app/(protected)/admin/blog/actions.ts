"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDatabase } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/session";
import blogContent from "@/lib/blog-content.cjs";
import { getBlogImageAssets } from "@/lib/blog-images";

const { prepareBlogPost } = blogContent;

async function parsePost(formData: FormData) {
  const result = prepareBlogPost({
    title: formData.get("title"),
    slug: formData.get("slug"),
    excerpt: formData.get("excerpt"),
    body: formData.get("body"),
    coverImageUrl: formData.get("coverImageUrl"),
    status: formData.get("status"),
  }, await getBlogImageAssets());
  if (!result.ok) {
    throw new Error(`Blog post ${result.error} field is invalid.`);
  }
  return result.post;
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
  const post = await parsePost(formData);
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
  const post = await parsePost(formData);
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
