"use client";

import { useState } from "react";
import type { BlogPostRecord } from "@/lib/content";
import BlogRichTextEditor from "@/components/admin/BlogRichTextEditor";
import blogContent from "@/lib/blog-content.cjs";
import type { BlogPostFieldError } from "@/lib/blog-content.cjs";

const { prepareBlogPost } = blogContent;

const validationMessages: Record<BlogPostFieldError, string> = {
  title: "Title must be between 2 and 120 characters.",
  slug: "Enter a title that can form a URL slug, and keep the slug under 140 characters.",
  excerpt: "The summary must be between 5 and 320 characters.",
  body: "Article text must be between 20 and 50,000 characters.",
  coverImageUrl: "Use a local /img path or a Vercel Blob blog image URL, or leave this blank.",
  image: "Choose an image from the site library or upload a blog image.",
  status: "Choose either Draft or Published.",
};

interface BlogPostFormProps {
  action: (formData: FormData) => Promise<void>;
  imageAssets: string[];
  post?: BlogPostRecord;
  error?: string;
}

export default function BlogPostForm({ action, imageAssets, post, error }: BlogPostFormProps) {
  const [validationError, setValidationError] = useState<BlogPostFieldError | null>(null);

  return (
    <form
      action={action}
      onSubmit={(event) => {
        const formData = new FormData(event.currentTarget);
        const result = prepareBlogPost({
          title: formData.get("title"),
          slug: formData.get("slug"),
          excerpt: formData.get("excerpt"),
          body: formData.get("body"),
          coverImageUrl: formData.get("coverImageUrl"),
          status: formData.get("status"),
        }, imageAssets);
        if (!result.ok) {
          event.preventDefault();
          setValidationError(result.error);
          return;
        }
        setValidationError(null);
      }}
      className="card-surface max-w-3xl space-y-5 rounded-3xl p-6 sm:p-8"
    >
      {error === "slug" && (
        <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700" role="alert">
          That blog URL is already in use. Choose a different URL slug.
        </p>
      )}
      {validationError && (
        <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700" role="alert">
          {validationMessages[validationError]}
        </p>
      )}
      <div>
        <label htmlFor="title" className="mb-2 block text-sm font-medium">Title</label>
        <input id="title" name="title" required minLength={2} maxLength={120} defaultValue={post?.title} className="w-full rounded-xl border border-stone-900/15 bg-white px-4 py-3" />
      </div>
      <div>
        <label htmlFor="slug" className="mb-2 block text-sm font-medium">URL slug</label>
        <input id="slug" name="slug" maxLength={140} defaultValue={post?.slug} placeholder="Generated from title if blank" className="w-full rounded-xl border border-stone-900/15 bg-white px-4 py-3" />
      </div>
      <div>
        <label htmlFor="excerpt" className="mb-2 block text-sm font-medium">Short summary</label>
        <textarea id="excerpt" name="excerpt" required minLength={5} maxLength={320} rows={3} defaultValue={post?.excerpt} className="w-full rounded-xl border border-stone-900/15 bg-white px-4 py-3" />
      </div>
      <div>
        <label htmlFor="blog-body-editor" className="mb-2 block text-sm font-medium">Article</label>
        <BlogRichTextEditor initialValue={post?.body ?? ""} imageAssets={imageAssets} />
        <p className="mt-1 text-xs text-slate-500">Use the toolbar for formatting, syntax-highlighted code, links, and images from the site library or Vercel Blob. Article text uses the site font.</p>
      </div>
      <div>
        <label htmlFor="coverImageUrl" className="mb-2 block text-sm font-medium">Cover image path (optional)</label>
        <input id="coverImageUrl" name="coverImageUrl" title="Use a local /img path or a Vercel Blob blog image URL." defaultValue={post?.coverImageUrl ?? ""} placeholder="/img/article-cover.jpg or https://…public.blob.vercel-storage.com/blog-images/…" className="w-full rounded-xl border border-stone-900/15 bg-white px-4 py-3" />
        <p className="mt-1 text-xs text-slate-500">Use a local path under public/img or a Vercel Blob image URL. Other external URLs are not supported.</p>
      </div>
      <div>
        <label htmlFor="status" className="mb-2 block text-sm font-medium">Status</label>
        <select id="status" name="status" defaultValue={post?.status ?? "draft"} className="w-full rounded-xl border border-stone-900/15 bg-white px-4 py-3 sm:max-w-64">
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>
      </div>
      <button type="submit" className="button-primary">{post ? "Save post" : "Create post"}</button>
    </form>
  );
}
