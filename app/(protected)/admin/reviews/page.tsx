import Link from "next/link";
import { deleteReview, moderateReview } from "./actions";
import { getReviews, type ReviewRecord } from "@/lib/content";

interface AdminReviewsPageProps {
  searchParams: Promise<{ status?: string }>;
}

function isReviewStatus(value: string): value is ReviewRecord["status"] {
  return value === "pending" || value === "approved" || value === "rejected";
}

export default async function AdminReviewsPage({ searchParams }: AdminReviewsPageProps) {
  const { status } = await searchParams;
  const selectedStatus = status && isReviewStatus(status) ? status : undefined;
  const reviews = await getReviews(selectedStatus);
  const filters = [
    { label: "All", value: "" },
    { label: "Pending", value: "pending" },
    { label: "Approved", value: "approved" },
    { label: "Rejected", value: "rejected" },
  ];

  return (
    <section>
      <p className="section-label">Admin</p>
      <h1 className="mt-3 text-3xl font-semibold text-slate-950">Review moderation</h1>
      <div className="mt-6 flex flex-wrap gap-3">
        {filters.map((filter) => (
          <Link
            key={filter.label}
            href={filter.value ? `/admin/reviews?status=${filter.value}` : "/admin/reviews"}
            className={`rounded-full px-4 py-2 text-sm font-medium ${selectedStatus === filter.value || (!selectedStatus && !filter.value) ? "bg-slate-950 text-white" : "border border-stone-900/10 bg-white text-slate-700"}`}
          >
            {filter.label}
          </Link>
        ))}
      </div>
      <div className="mt-8 space-y-5">
        {reviews.map((review) => (
          <article key={review.id} className="card-surface rounded-2xl p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-950">{review.title}</h2>
                <p className="mt-1 text-sm text-slate-600">{review.name} · {review.email} · {review.companyName}</p>
              </div>
              <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600">{review.status}</span>
            </div>
            <p className="mt-4 whitespace-pre-line leading-7 text-slate-700">{review.reviewMessage}</p>
            <p className="mt-3 text-sm text-slate-500">{review.rating}/5 stars · {new Date(review.createdAt).toLocaleString()}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {review.status !== "approved" && (
                <form action={moderateReview}>
                  <input type="hidden" name="id" value={review.id} />
                  <input type="hidden" name="status" value="approved" />
                  <button type="submit" className="button-primary">Approve</button>
                </form>
              )}
              {review.status !== "rejected" && (
                <form action={moderateReview}>
                  <input type="hidden" name="id" value={review.id} />
                  <input type="hidden" name="status" value="rejected" />
                  <button type="submit" className="button-secondary">Reject</button>
                </form>
              )}
              <form action={deleteReview}>
                <input type="hidden" name="id" value={review.id} />
                <button type="submit" className="rounded-full border border-rose-200 px-4 py-3 text-sm font-semibold text-rose-700 hover:bg-rose-50">Delete</button>
              </form>
            </div>
          </article>
        ))}
        {reviews.length === 0 && (
          <div className="card-surface rounded-2xl p-8 text-slate-600">No reviews match this filter.</div>
        )}
      </div>
    </section>
  );
}
