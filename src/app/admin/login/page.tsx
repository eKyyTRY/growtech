import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { loginAction } from "@/app/admin/actions";
import { isAdmin } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Masuk Admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type PageProps = { searchParams: Promise<{ error?: string; saved?: string }> };

export default async function LoginPage({ searchParams }: PageProps) {
  if (await isAdmin()) redirect("/admin");
  const { error, saved } = await searchParams;

  return (
    <main className="grid min-h-screen place-items-center bg-page px-5 py-16">
      <div className="w-full max-w-[400px]">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex min-h-11 items-center text-[15px] font-extrabold tracking-[-0.03em]">
            GrowTech<span className="text-accent">.</span>
          </Link>
          <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.16em] text-faint">
            Panel Admin
          </p>
        </div>

        <form action={loginAction} className="card p-6 md:p-8">
          <h1 className="text-[22px] font-extrabold tracking-[-0.03em]">Masuk</h1>
          <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
            Masukkan password admin untuk mengakses panel.
          </p>

          {saved && (
            <p className="admin-flash admin-flash-ok mt-5" role="status">
              {saved}
            </p>
          )}
          {error && (
            <p className="admin-flash admin-flash-error mt-5" role="alert">
              {error}
            </p>
          )}

          <label className="admin-label mt-6" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            autoFocus
            className="admin-input"
            placeholder="••••••••"
          />

          <button type="submit" className="btn mt-6 w-full">
            Masuk ke panel
          </button>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
            <Link
              href="/admin/forgot-password"
              className="inline-flex min-h-11 items-center text-[12px] font-semibold text-accent underline-offset-4 hover:underline"
            >
              Lupa password?
            </Link>
            <span className="font-mono text-[12px] text-faint">Sesi 7 hari</span>
          </div>
        </form>

        <p className="mt-6 text-center text-[12px] text-faint">
          <Link href="/" className="inline-flex min-h-11 items-center underline-offset-4 hover:text-ink hover:underline">
            Kembali ke situs
          </Link>
        </p>
      </div>
    </main>
  );
}
