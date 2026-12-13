import Link from "next/link";
import { notFound } from "next/navigation";
import BlogPostForm from "@/components/admin/BlogPostForm";
import { getBlogPostById } from "@/lib/content";
import { getBlogImageAssets } from "@/lib/blog-images";
import { updateBlogPost } from "../../actions";

interface EditBlogPostPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}

export default async function EditBlogPostPage({ params, searchParams }: EditBlogPostPageProps) {
  const [{ id }, { error }, imageAssets] = await Promise.all([
    params,
    searchParams,
    getBlogImageAssets(),
  ]);
  const post = await getBlogPostById(id);
  if (!post) {
    notFound();
  }

  return (
    <section>
      <Link href="/admin/blog" className="text-sm font-medium text-slate-600 underline underline-offset-4">Back to blog</Link>
      <h1 className="mb-6 mt-4 text-3xl font-semibold text-slate-950">Edit blog post</h1>
      <BlogPostForm action={updateBlogPost.bind(null, post.id)} post={post} error={error} imageAssets={imageAssets} />
    </section>
  );
}
