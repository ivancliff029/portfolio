import "server-only";
import { getDatabase } from "@/lib/db";

export interface ProjectRecord {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  githubUrl: string | null;
  deploymentUrl: string | null;
  tags: string[];
  sortOrder: number;
  isPublished: boolean;
}

export interface BlogPostRecord {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  coverImageUrl: string | null;
  status: "draft" | "published";
  publishedAt: number | null;
  updatedAt: number;
}

export interface ReviewRecord {
  id: string;
  title: string;
  reviewMessage: string;
  name: string;
  email: string;
  companyName: string;
  rating: number;
  status: "pending" | "approved" | "rejected";
  createdAt: number;
}

function nullableString(value: unknown): string | null {
  return typeof value === "string" && value.length > 0 ? value : null;
}

export async function getProjects(includeUnpublished = false): Promise<ProjectRecord[]> {
  const projectResult = await getDatabase().execute({
    sql: `
      SELECT projects.id, projects.slug, projects.title, projects.description,
        project_categories.name AS category, projects.image_url, projects.github_url,
        projects.deployment_url, projects.sort_order, projects.is_published
      FROM projects
      INNER JOIN project_categories ON project_categories.id = projects.category_id
      ${includeUnpublished ? "" : "WHERE projects.is_published = 1"}
      ORDER BY projects.sort_order, projects.created_at
    `,
  });

  if (projectResult.rows.length === 0) {
    return [];
  }

  const projectIds = projectResult.rows.map((row) => String(row.id));
  const placeholders = projectIds.map(() => "?").join(", ");
  const tagResult = await getDatabase().execute({
    sql: `
      SELECT project_id, name
      FROM project_tags
      WHERE project_id IN (${placeholders})
      ORDER BY sort_order, name
    `,
    args: projectIds,
  });
  const tagsByProject = new Map<string, string[]>();

  for (const tag of tagResult.rows) {
    const projectId = String(tag.project_id);
    const tags = tagsByProject.get(projectId) ?? [];
    tags.push(String(tag.name));
    tagsByProject.set(projectId, tags);
  }

  return projectResult.rows.map((row) => {
    const id = String(row.id);
    return {
      id,
      slug: String(row.slug),
      title: String(row.title),
      description: String(row.description),
      category: String(row.category),
      imageUrl: String(row.image_url),
      githubUrl: nullableString(row.github_url),
      deploymentUrl: nullableString(row.deployment_url),
      tags: tagsByProject.get(id) ?? [],
      sortOrder: Number(row.sort_order),
      isPublished: Number(row.is_published) === 1,
    };
  });
}

export async function getProjectById(id: string): Promise<ProjectRecord | null> {
  const projects = await getProjects(true);
  return projects.find((project) => project.id === id) ?? null;
}

function mapBlogPost(row: Record<string, unknown>): BlogPostRecord {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    excerpt: String(row.excerpt),
    body: String(row.body),
    coverImageUrl: nullableString(row.cover_image_url),
    status: row.status === "published" ? "published" : "draft",
    publishedAt: row.published_at === null ? null : Number(row.published_at),
    updatedAt: Number(row.updated_at),
  };
}

export async function getBlogPosts(includeDrafts = false): Promise<BlogPostRecord[]> {
  const result = await getDatabase().execute({
    sql: `
      SELECT id, slug, title, excerpt, body, cover_image_url, status, published_at, updated_at
      FROM blog_posts
      ${includeDrafts ? "" : "WHERE status = 'published' AND published_at <= ?"}
      ORDER BY published_at DESC, updated_at DESC
    `,
    args: includeDrafts ? [] : [Date.now()],
  });

  return result.rows.map(mapBlogPost);
}

export async function getBlogPostById(id: string): Promise<BlogPostRecord | null> {
  const result = await getDatabase().execute({
    sql: `
      SELECT id, slug, title, excerpt, body, cover_image_url, status, published_at, updated_at
      FROM blog_posts WHERE id = ? LIMIT 1
    `,
    args: [id],
  });
  const row = result.rows[0];
  return row ? mapBlogPost(row) : null;
}

export async function getPublishedBlogPostBySlug(slug: string): Promise<BlogPostRecord | null> {
  const result = await getDatabase().execute({
    sql: `
      SELECT id, slug, title, excerpt, body, cover_image_url, status, published_at, updated_at
      FROM blog_posts
      WHERE slug = ? AND status = 'published' AND published_at <= ?
      LIMIT 1
    `,
    args: [slug, Date.now()],
  });
  const row = result.rows[0];
  return row ? mapBlogPost(row) : null;
}

function mapReview(row: Record<string, unknown>): ReviewRecord {
  return {
    id: String(row.id),
    title: String(row.title),
    reviewMessage: String(row.review_message),
    name: String(row.name),
    email: String(row.email),
    companyName: String(row.company_name),
    rating: Number(row.rating),
    status:
      row.status === "approved" || row.status === "rejected"
        ? row.status
        : "pending",
    createdAt: Number(row.created_at),
  };
}

export async function getReviews(status?: ReviewRecord["status"]): Promise<ReviewRecord[]> {
  const result = await getDatabase().execute({
    sql: `
      SELECT id, title, review_message, name, email, company_name, rating, status, created_at
      FROM reviews
      ${status ? "WHERE status = ?" : ""}
      ORDER BY created_at DESC
    `,
    args: status ? [status] : [],
  });

  return result.rows.map(mapReview);
}

export async function getDashboardCounts(): Promise<{
  projects: number;
  blogPosts: number;
  pendingReviews: number;
}> {
  const result = await getDatabase().execute(`
    SELECT
      (SELECT COUNT(*) FROM projects) AS projects,
      (SELECT COUNT(*) FROM blog_posts) AS blog_posts,
      (SELECT COUNT(*) FROM reviews WHERE status = 'pending') AS pending_reviews
  `);
  const row = result.rows[0];

  return {
    projects: Number(row.projects),
    blogPosts: Number(row.blog_posts),
    pendingReviews: Number(row.pending_reviews),
  };
}
