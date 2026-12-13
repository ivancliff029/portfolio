import type { ReactNode } from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/session";
import { signOut } from "./actions";

export default async function ProtectedAdminLayout({ children }: { children: ReactNode }) {
  const admin = await requireAdmin();

  return (
    <div className="site-shell min-h-screen">
      <header className="border-b border-stone-900/10 bg-white/80 px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-slate-950">Portfolio admin</p>
            <p className="text-sm text-slate-600">{admin.email}</p>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/admin" className="text-sm font-semibold text-slate-700 underline underline-offset-4">
              Dashboard
            </Link>
            <form action={signOut}>
              <button type="submit" className="button-secondary">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
    </div>
  );
}
