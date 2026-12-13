import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getReviews } from "@/lib/content";
import { submitReview } from "./actions";

export const dynamic = "force-dynamic";

const engineeringFirms = [
  {
    name: "Cedos Engineering",
    url: "https://cedosengineering.com/",
    description: "Mechanical and structural engineering solutions",
  },
  {
    name: "LEI Engineering",
    url: "https://www.leiengineering.com/",
    description: "Civil and environmental engineering services",
  },
];

interface ReviewsPageProps {
  searchParams: Promise<{ submitted?: string; error?: string }>;
}

export default async function ReviewsPage({ searchParams }: ReviewsPageProps) {
  const [{ submitted, error }, reviews] = await Promise.all([
    searchParams,
    getReviews("approved"),
  ]);

  return (
    <div className="site-shell min-h-screen" id="top">
      <Navbar />
      <main className="px-4 pb-12 pt-24 sm:px-6 sm:pt-28 lg:px-8 lg:pt-32">
        <div className="section-wrap">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="section-label">Reviews</p>
              <h1 className="mt-4 section-title">Client feedback and project references.</h1>
            </div>
            <p className="section-copy max-w-2xl">
              Some reviews come from direct product work, while others reflect collaborations with engineering and business teams.
            </p>
          </div>

          <section className="mt-12 grid gap-4 md:grid-cols-2">
            {engineeringFirms.map((firm) => (
              <a key={firm.name} href={firm.url} target="_blank" rel="noopener noreferrer" className="card-surface rounded-[1.75rem] p-5 transition hover:-translate-y-1">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Featured firm</p>
                <h2 className="mt-3 text-xl font-semibold text-slate-950">{firm.name}</h2>
                <p className="mt-2 text-sm leading-7 text-slate-600">{firm.description}</p>
              </a>
            ))}
          </section>

          <section className="mt-14">
            <h2 className="mb-6 text-2xl font-semibold text-slate-950">Latest reviews</h2>
            {reviews.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {reviews.map((review) => (
                  <article key={review.id} className="card-surface rounded-[1.75rem] p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-950">{review.title}</h3>
                        <p className="mt-2 text-sm text-slate-500">{review.name}</p>
                      </div>
                      <span className="text-amber-500" aria-label={`${review.rating} out of 5 stars`}>
                        {"★".repeat(review.rating)}
                      </span>
                    </div>
                    <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base">{review.reviewMessage}</p>
                    <div className="mt-5 border-t border-stone-900/10 pt-4 text-sm text-slate-500">
                      <p>Company: <span className="font-medium text-slate-700">{review.companyName}</span></p>
                      <p className="mt-2">Posted on {new Date(review.createdAt).toLocaleDateString()}</p>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="card-surface rounded-[2rem] p-10 text-center">
                <p className="text-slate-600">No approved reviews yet.</p>
                <p className="mt-2 text-sm text-slate-500">Be the first to share your experience.</p>
              </div>
            )}
          </section>

          <section className="mt-16 grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
            <div>
              <p className="section-label">Add a review</p>
              <h2 className="mt-4 text-3xl font-semibold text-slate-950">Share how the work felt from your side.</h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Reviews are checked before they appear publicly.
              </p>
            </div>
            <div className="card-surface rounded-[2rem] p-6 sm:p-8">
              {submitted === "1" && (
                <p className="mb-6 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700" role="status">
                  Thank you. Your review is awaiting approval.
                </p>
              )}
              {error === "invalid" && (
                <p className="mb-6 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700" role="alert">
                  Please check the review details and try again.
                </p>
              )}
              <form action={submitReview} className="space-y-5">
                <div>
                  <label htmlFor="title" className="mb-2 block text-sm font-medium text-slate-700">Review title</label>
                  <input id="title" name="title" required minLength={3} maxLength={120} className="w-full rounded-2xl border border-stone-900/10 bg-white px-4 py-3 text-slate-900" />
                </div>
                <div>
                  <label htmlFor="reviewMessage" className="mb-2 block text-sm font-medium text-slate-700">Your review</label>
                  <textarea id="reviewMessage" name="reviewMessage" required minLength={10} maxLength={5000} rows={5} className="w-full rounded-2xl border border-stone-900/10 bg-white px-4 py-3 text-slate-900" />
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">Your name</label>
                    <input id="name" name="name" required minLength={2} maxLength={80} autoComplete="name" className="w-full rounded-2xl border border-stone-900/10 bg-white px-4 py-3 text-slate-900" />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">Email address</label>
                    <input id="email" name="email" type="email" required maxLength={254} autoComplete="email" className="w-full rounded-2xl border border-stone-900/10 bg-white px-4 py-3 text-slate-900" />
                  </div>
                </div>
                <div>
                  <label htmlFor="companyName" className="mb-2 block text-sm font-medium text-slate-700">Company</label>
                  <input id="companyName" name="companyName" required minLength={2} maxLength={120} className="w-full rounded-2xl border border-stone-900/10 bg-white px-4 py-3 text-slate-900" />
                </div>
                <fieldset>
                  <legend className="mb-2 block text-sm font-medium text-slate-700">Your rating</legend>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <label key={rating} className="cursor-pointer rounded-lg p-1 text-2xl text-amber-500 has-[:focus-visible]:outline has-[:focus-visible]:outline-2">
                        <input className="sr-only" type="radio" name="rating" value={rating} required />
                        <span aria-hidden="true">★</span>
                        <span className="sr-only">{rating} star{rating === 1 ? "" : "s"}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                  <label htmlFor="website">Leave this field empty</label>
                  <input id="website" name="website" tabIndex={-1} autoComplete="off" />
                </div>
                <button type="submit" className="button-primary w-full">Submit review</button>
              </form>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
