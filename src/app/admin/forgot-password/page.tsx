import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { forgotPasswordAction } from "@/app/admin/actions";
import { isAdmin } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Lupa Password Admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type PageProps = { searchParams: Promise<{ error?: string; saved?: string }> };

export default async function ForgotPasswordPage({ searchParams }: PageProps) {
  if (await isAdmin()) redirect("/admin");
  const { error, saved } = await searchParams;

  return (
    <main className="grid min-h-screen place-items-center bg-page px-5 py-16">
      <div className="w-full max-w-[420px]">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex min-h-11 items-center text-[15px] font-extrabold tracking-[-0.03em]">
            GrowTech<span className="text-accent">.</span>
          </Link>
          <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.16em] text-faint">
            Panel Admin
          </p>
        </div>

        <form action={forgotPasswordAction} className="card p-6 md:p-8">
          <h1 className="text-[22px] font-extrabold tracking-[-0.03em]">Lupa password</h1>
          <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
            Masukkan email admin. Jika terdaftar, kami membuat tautan reset yang berlaku 15 menit.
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

          <label className="admin-label mt-6" htmlFor="email">
            Email admin
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            autoFocus
            maxLength={160}
            className="admin-input"
            placeholder="halo@growtech.id"
          />
          <p className="admin-help">
            Email pengiriman diatur lewat variabel lingkungan ADMIN_EMAIL. Tanpa layanan email,
            tautan dicatat di log server saat mode pengembangan.
          </p>

          <button type="submit" className="btn mt-6 w-full">
            Kirim tautan reset
          </button>

          <div className="mt-5 text-center">
            <Link
              href="/admin/login"
              className="inline-flex min-h-11 items-center text-[12px] font-semibold text-accent underline-offset-4 hover:underline"
            >
              Kembali ke halaman masuk
            </Link>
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
