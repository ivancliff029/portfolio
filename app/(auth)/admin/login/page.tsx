import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth/session";
import { signIn } from "./actions";

interface LoginPageProps {
  searchParams: Promise<{ error?: string }>;
}

export default async function AdminLoginPage({ searchParams }: LoginPageProps) {
  const existingSession = await getAdminSession();
  if (existingSession) {
    redirect("/admin");
  }

  const { error } = await searchParams;

  return (
    <main className="site-shell flex min-h-screen items-center justify-center px-4 py-12">
      <section className="card-surface w-full max-w-md rounded-3xl p-6 sm:p-8">
        <p className="section-label">Admin</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-950">Sign in</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Sign in to manage your portfolio.
        </p>

        {error && (
          <p
            className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
            role="alert"
          >
            {error === "rate-limited"
              ? "Too many sign-in attempts. Please wait and try again."
              : "Unable to sign in with those details."}
          </p>
        )}

        <form action={signIn} className="mt-6 space-y-5">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              maxLength={254}
              required
              className="w-full rounded-xl border border-stone-900/15 bg-white px-4 py-3 text-slate-950 outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              maxLength={128}
              required
              className="w-full rounded-xl border border-stone-900/15 bg-white px-4 py-3 text-slate-950 outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
            />
          </div>

          <button type="submit" className="button-primary w-full">
            Sign in
          </button>
        </form>
      </section>
    </main>
  );
}
