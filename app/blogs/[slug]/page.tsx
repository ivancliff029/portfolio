import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getPublishedBlogPostBySlug } from "@/lib/content";

export const dynamic = "force-dynamic";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPublishedBlogPostBySlug(slug);
  if (!post) {
    notFound();
  }

  return (
    <div className="site-shell min-h-screen">
      <Navbar />
      <main className="px-4 pb-16 pt-24 sm:px-6 sm:pt-28 lg:px-8 lg:pt-32">
        <article className="section-wrap max-w-4xl">
          <Link href="/blogs" className="text-sm font-medium text-slate-600 underline underline-offset-4">All articles</Link>
          <header className="mt-8">
            <p className="section-label">
              {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : "Article"}
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">{post.title}</h1>
            <p className="mt-5 text-lg leading-8 text-slate-600">{post.excerpt}</p>
          </header>
          {post.coverImageUrl && (
            <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-3xl bg-stone-100">
              <Image src={post.coverImageUrl} alt="" fill sizes="(max-width: 1024px) 100vw, 896px" className="object-cover" priority />
            </div>
          )}
          <div className="mt-10 space-y-6 text-base leading-8 text-slate-700 sm:text-lg">
            {post.body.split(/\n{2,}/).filter(Boolean).map((paragraph, index) => (
              <p key={`${post.id}-${index}`} className="whitespace-pre-line">{paragraph}</p>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
