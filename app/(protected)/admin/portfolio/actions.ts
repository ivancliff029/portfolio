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

function parseProject(formData: FormData) {
  const title = readField(formData, "title");
  const slug = makeSlug(readField(formData, "slug") || title);
  const description = readField(formData, "description");
  const category = readField(formData, "category");
  const categoryId = makeSlug(category);
  const imageUrl = readField(formData, "imageUrl");
  const githubUrl = readField(formData, "githubUrl");
  const deploymentUrl = readField(formData, "deploymentUrl");
  const sortOrder = Number(readField(formData, "sortOrder") || "0");
  const tags = Array.from(new Set(
    readField(formData, "tags")
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean),
  ));

  if (
    title.length < 2 ||
    title.length > 120 ||
    !slug ||
    slug.length > 120 ||
    !description ||
    description.length > 2500 ||
    !category ||
    category.length > 80 ||
    !categoryId ||
    !/^\/img\/[A-Za-z0-9._/-]+$/.test(imageUrl) ||
    imageUrl.includes("..") ||
    !Number.isInteger(sortOrder) ||
    sortOrder < 0 ||
    sortOrder > 10000 ||
    tags.length > 20 ||
    tags.some((tag) => tag.length > 40)
  ) {
    throw new Error("Project fields are invalid.");
  }

  const validateLink = (value: string): string | null => {
    if (!value) {
      return null;
    }

    const url = new URL(value);
    if (url.protocol !== "https:") {
      throw new Error("Project links must use HTTPS.");
    }
    return url.toString();
  };

  return {
    title,
    slug,
    description,
    category,
    categoryId,
    imageUrl,
    githubUrl: validateLink(githubUrl),
    deploymentUrl: validateLink(deploymentUrl),
    sortOrder,
    tags,
    isPublished: formData.get("isPublished") === "on",
  };
}

async function slugIsTaken(slug: string, exceptId?: string): Promise<boolean> {
  const result = await getDatabase().execute({
    sql: `SELECT id FROM projects WHERE slug = ? ${exceptId ? "AND id != ?" : ""} LIMIT 1`,
    args: exceptId ? [slug, exceptId] : [slug],
  });
  return result.rows.length > 0;
}

export async function createProject(formData: FormData): Promise<void> {
  await requireAdmin();
  const project = parseProject(formData);
  if (await slugIsTaken(project.slug)) {
    redirect("/admin/portfolio/create?error=slug");
  }

  const id = randomUUID();
  const now = Date.now();
  const database = getDatabase();
  const transaction = await database.transaction("write");

  try {
    await transaction.execute({
      sql: "INSERT INTO project_categories (id, name, created_at) VALUES (?, ?, ?) ON CONFLICT(id) DO UPDATE SET name = excluded.name",
      args: [project.categoryId, project.category, now],
    });
    await transaction.execute({
      sql: `
        INSERT INTO projects (
          id, slug, title, description, category_id, image_url, github_url,
          deployment_url, sort_order, is_published, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
      args: [
        id,
        project.slug,
        project.title,
        project.description,
        project.categoryId,
        project.imageUrl,
        project.githubUrl,
        project.deploymentUrl,
        project.sortOrder,
        project.isPublished ? 1 : 0,
        now,
        now,
      ],
    });
    for (let sortOrder = 0; sortOrder < project.tags.length; sortOrder += 1) {
      const tag = project.tags[sortOrder];
      await transaction.execute({
        sql: "INSERT INTO project_tags (project_id, name, sort_order) VALUES (?, ?, ?)",
        args: [id, tag, sortOrder],
      });
    }
    await transaction.commit();
  } catch (error) {
    await transaction.rollback();
    throw error;
  }

  revalidatePath("/portfolio");
  revalidatePath("/admin");
  revalidatePath("/admin/portfolio");
  redirect("/admin/portfolio");
}

export async function updateProject(id: string, formData: FormData): Promise<void> {
  await requireAdmin();
  const project = parseProject(formData);
  if (await slugIsTaken(project.slug, id)) {
    redirect(`/admin/portfolio/update/${id}?error=slug`);
  }

  const now = Date.now();
  const database = getDatabase();
  const transaction = await database.transaction("write");

  try {
    await transaction.execute({
      sql: "INSERT INTO project_categories (id, name, created_at) VALUES (?, ?, ?) ON CONFLICT(id) DO UPDATE SET name = excluded.name",
      args: [project.categoryId, project.category, now],
    });
    const result = await transaction.execute({
      sql: `
        UPDATE projects SET slug = ?, title = ?, description = ?, category_id = ?,
          image_url = ?, github_url = ?, deployment_url = ?, sort_order = ?,
          is_published = ?, updated_at = ?
        WHERE id = ?
      `,
      args: [
        project.slug,
        project.title,
        project.description,
        project.categoryId,
        project.imageUrl,
        project.githubUrl,
        project.deploymentUrl,
        project.sortOrder,
        project.isPublished ? 1 : 0,
        now,
        id,
      ],
    });

    if (result.rowsAffected === 0) {
      throw new Error("Project no longer exists.");
    }

    await transaction.execute({ sql: "DELETE FROM project_tags WHERE project_id = ?", args: [id] });
    for (let sortOrder = 0; sortOrder < project.tags.length; sortOrder += 1) {
      const tag = project.tags[sortOrder];
      await transaction.execute({
        sql: "INSERT INTO project_tags (project_id, name, sort_order) VALUES (?, ?, ?)",
        args: [id, tag, sortOrder],
      });
    }
    await transaction.commit();
  } catch (error) {
    await transaction.rollback();
    throw error;
  }

  revalidatePath("/portfolio");
  revalidatePath("/admin");
  revalidatePath("/admin/portfolio");
  redirect("/admin/portfolio");
}

export async function deleteProject(id: string): Promise<void> {
  await requireAdmin();
  const database = getDatabase();
  const transaction = await database.transaction("write");

  try {
    await transaction.execute({ sql: "DELETE FROM project_tags WHERE project_id = ?", args: [id] });
    const result = await transaction.execute({ sql: "DELETE FROM projects WHERE id = ?", args: [id] });
    if (result.rowsAffected === 0) {
      throw new Error("Project no longer exists.");
    }
    await transaction.commit();
  } catch (error) {
    await transaction.rollback();
    throw error;
  }

  revalidatePath("/portfolio");
  revalidatePath("/admin");
  revalidatePath("/admin/portfolio");
  redirect("/admin/portfolio");
}
