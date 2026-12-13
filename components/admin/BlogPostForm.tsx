import type { BlogPostRecord } from "@/lib/content";

interface BlogPostFormProps {
  action: (formData: FormData) => Promise<void>;
  post?: BlogPostRecord;
  error?: string;
}

export default function BlogPostForm({ action, post, error }: BlogPostFormProps) {
  return (
    <form action={action} className="card-surface max-w-3xl space-y-5 rounded-3xl p-6 sm:p-8">
      {error === "slug" && (
        <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700" role="alert">
          That blog URL is already in use. Choose a different URL slug.
        </p>
      )}
      <div>
        <label htmlFor="title" className="mb-2 block text-sm font-medium">Title</label>
        <input id="title" name="title" required maxLength={120} defaultValue={post?.title} className="w-full rounded-xl border border-stone-900/15 bg-white px-4 py-3" />
      </div>
      <div>
        <label htmlFor="slug" className="mb-2 block text-sm font-medium">URL slug</label>
        <input id="slug" name="slug" maxLength={140} defaultValue={post?.slug} placeholder="Generated from title if blank" className="w-full rounded-xl border border-stone-900/15 bg-white px-4 py-3" />
      </div>
      <div>
        <label htmlFor="excerpt" className="mb-2 block text-sm font-medium">Short summary</label>
        <textarea id="excerpt" name="excerpt" required maxLength={320} rows={3} defaultValue={post?.excerpt} className="w-full rounded-xl border border-stone-900/15 bg-white px-4 py-3" />
      </div>
      <div>
        <label htmlFor="body" className="mb-2 block text-sm font-medium">Article</label>
        <textarea id="body" name="body" required maxLength={50000} rows={16} defaultValue={post?.body} className="w-full rounded-xl border border-stone-900/15 bg-white px-4 py-3" />
        <p className="mt-1 text-xs text-slate-500">Plain text; blank lines create paragraphs.</p>
      </div>
      <div>
        <label htmlFor="coverImageUrl" className="mb-2 block text-sm font-medium">Cover image path (optional)</label>
        <input id="coverImageUrl" name="coverImageUrl" defaultValue={post?.coverImageUrl ?? ""} placeholder="/img/article-cover.jpg" className="w-full rounded-xl border border-stone-900/15 bg-white px-4 py-3" />
        <p className="mt-1 text-xs text-slate-500">Use an image already stored under public/img.</p>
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
