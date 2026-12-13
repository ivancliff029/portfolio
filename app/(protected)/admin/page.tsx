import Link from "next/link";
import { getDashboardCounts } from "@/lib/content";

const cards = [
  { key: "projects", title: "Portfolio projects", href: "/admin/portfolio", action: "Manage projects" },
  { key: "blogPosts", title: "Blog posts", href: "/admin/blog", action: "Manage blog" },
  { key: "pendingReviews", title: "Reviews awaiting approval", href: "/admin/reviews", action: "Review submissions" },
] as const;

export default async function AdminDashboardPage() {
  const counts = await getDashboardCounts();

  return (
    <section>
      <p className="section-label">Dashboard</p>
      <h1 className="mt-3 text-3xl font-semibold text-slate-950">Manage your site</h1>
      <p className="mt-2 text-slate-600">Update portfolio work, publish blog posts, and moderate client reviews.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {cards.map((card) => (
          <article key={card.key} className="card-surface rounded-3xl p-6">
            <p className="text-sm font-medium text-slate-500">{card.title}</p>
            <p className="mt-3 text-4xl font-semibold text-slate-950">{counts[card.key]}</p>
            <Link href={card.href} className="mt-6 inline-flex text-sm font-semibold text-slate-800 underline underline-offset-4">
              {card.action}
            </Link>
          </article>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/admin/portfolio/create" className="button-primary">Add project</Link>
        <Link href="/admin/blog/create" className="button-secondary">Write a blog post</Link>
      </div>
    </section>
  );
}
