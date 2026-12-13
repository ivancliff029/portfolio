export interface BlogContentMark {
  type: string;
  attrs?: Record<string, unknown>;
}

export interface BlogContentNode {
  type: string;
  text?: string;
  attrs?: Record<string, unknown>;
  marks?: BlogContentMark[];
  content?: BlogContentNode[];
}

export type BlogPostFieldError = "title" | "slug" | "excerpt" | "body" | "coverImageUrl" | "image" | "status";

export interface BlogPostFields {
  title: unknown;
  slug: unknown;
  excerpt: unknown;
  body: unknown;
  coverImageUrl: unknown;
  status: unknown;
}

export type PreparedBlogPost =
  | {
      ok: true;
      post: {
        title: string;
        slug: string;
        excerpt: string;
        body: string;
        coverImageUrl: string | null;
        status: "draft" | "published";
      };
    }
  | { ok: false; error: BlogPostFieldError };

export function parseBlogDocument(body: string): BlogContentNode | null;
export function getBlogPlainText(body: string): string;
export function isAllowedBlogBlobPath(value: unknown): value is string;
export function isAllowedBlogBlobUrl(value: unknown): value is string;
export function isSafeBlogImageUrl(value: unknown): value is string;
export function prepareBlogPost(fields: BlogPostFields, availableImages?: string[]): PreparedBlogPost;
