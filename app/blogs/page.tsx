import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getBlogPosts } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function BlogsPage() {
  const posts = await getBlogPosts();

  return (
    <div className="site-shell min-h-screen">
      <Navbar />
      <main className="px-4 pb-16 pt-24 sm:px-6 sm:pt-28 lg:px-8 lg:pt-32">
        <div className="section-wrap">
          <p className="section-label">Blog</p>
          <h1 className="mt-4 section-title">Notes on building useful digital products.</h1>
          {posts.length > 0 ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <article key={post.id} className="card-surface overflow-hidden rounded-[1.75rem]">
                  {post.coverImageUrl && (
                    <div className="relative h-52 bg-stone-100">
                      <Image src={post.coverImageUrl} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                    </div>
                  )}
                  <div className="p-6">
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                      {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : ""}
                    </p>
                    <h2 className="mt-3 text-xl font-semibold text-slate-950">{post.title}</h2>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{post.excerpt}</p>
                    <Link href={`/blogs/${post.slug}`} className="mt-5 inline-flex text-sm font-semibold underline underline-offset-4">
                      Read article
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="mt-8 text-slate-600">No articles have been published yet.</p>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
