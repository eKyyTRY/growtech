import type { Metadata } from "next";
import Link from "next/link";
import { logoutAction } from "@/app/admin/actions";
import { AdminNav } from "@/components/admin/AdminNav";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Panel Admin",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();

  return (
    <div className="admin-shell min-h-screen bg-page">
      <header className="sticky top-0 z-40 border-b border-line bg-surface">
        <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-2 px-4 sm:gap-4 sm:px-5">
          <Link href="/admin" className="inline-flex min-h-11 items-center text-[14px] font-extrabold tracking-[-0.03em]">
            GrowTech<span className="text-accent">.</span>{" "}
            <span className="hidden font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-faint sm:inline">
              Admin
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <Link href="/" className="admin-btn">
              Lihat situs
            </Link>
            <form action={logoutAction}>
              <button type="submit" className="admin-btn admin-btn-ghost">
                Keluar
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 px-4 py-6 sm:gap-8 sm:px-5 sm:py-8 lg:flex-row">
        <aside className="shrink-0 lg:w-[200px]">
          <AdminNav />
        </aside>
        <main className="min-w-0 flex-1 pb-16">{children}</main>
      </div>
    </div>
  );
}
