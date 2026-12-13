import Link from "next/link";
import BlogPostForm from "@/components/admin/BlogPostForm";
import { createBlogPost } from "../actions";

interface CreateBlogPostPageProps {
  searchParams: Promise<{ error?: string }>;
}

export default async function CreateBlogPostPage({ searchParams }: CreateBlogPostPageProps) {
  const { error } = await searchParams;

  return (
    <section>
      <Link href="/admin/blog" className="text-sm font-medium text-slate-600 underline underline-offset-4">Back to blog</Link>
      <h1 className="mb-6 mt-4 text-3xl font-semibold text-slate-950">Write a blog post</h1>
      <BlogPostForm action={createBlogPost} error={error} />
    </section>
  );
}
