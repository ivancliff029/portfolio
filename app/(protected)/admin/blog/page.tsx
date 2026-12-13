import Link from "next/link";
import { getBlogPosts } from "@/lib/content";
import { deleteBlogPost } from "./actions";

export default async function AdminBlogPage() {
  const posts = await getBlogPosts(true);

  return (
    <section>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="section-label">Admin</p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-950">Blog posts</h1>
        </div>
        <Link href="/admin/blog/create" className="button-primary">Write a post</Link>
      </div>
      <div className="mt-8 space-y-4">
        {posts.map((post) => (
          <article key={post.id} className="card-surface flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
            <div className="min-w-0">
              <h2 className="font-semibold text-slate-950">{post.title}</h2>
              <p className="mt-1 text-sm text-slate-600">
                {post.status === "published" ? "Published" : "Draft"} · Updated {new Date(post.updatedAt).toLocaleDateString()}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link href={`/admin/blog/update/${post.id}`} className="button-secondary">Edit</Link>
              {post.status === "published" && (
                <Link href={`/blogs/${post.slug}`} target="_blank" className="text-sm font-medium underline underline-offset-4">View</Link>
              )}
              <form action={deleteBlogPost.bind(null, post.id)}>
                <button type="submit" className="rounded-full border border-rose-200 px-4 py-3 text-sm font-semibold text-rose-700 hover:bg-rose-50">Delete</button>
              </form>
            </div>
          </article>
        ))}
        {posts.length === 0 && (
          <div className="card-surface rounded-2xl p-8 text-slate-600">No blog posts yet. Create a draft or publish your first post.</div>
        )}
      </div>
    </section>
  );
}
