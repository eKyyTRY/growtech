import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { forgotPasswordAction } from "@/app/admin/actions";
import { AuthShell } from "@/components/auth/AuthShell";
import { Icon } from "@/components/Icon";
import { isAdmin } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Lupa Password",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type PageProps = { searchParams: Promise<{ error?: string; saved?: string }> };

export default async function ForgotPasswordPage({ searchParams }: PageProps) {
  if (await isAdmin()) redirect("/admin");
  const { error, saved } = await searchParams;

  return (
    <AuthShell>
      <div className="rounded-[26px] border border-line bg-card p-6 shadow-[0_34px_80px_-58px_rgba(0,0,0,0.5)] sm:p-8">
        <div className="mx-auto grid size-11 place-items-center rounded-2xl bg-accent text-accent-fg">
          <Icon name="mail" size={20} />
        </div>

        <div className="mt-5 text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-faint">
            Pemulihan Akun
          </p>
          <h1 className="mt-0.5 text-[23px] font-extrabold leading-tight tracking-[-0.035em] text-ink">
            Lupa password
          </h1>
          <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
            Masukkan email Anda. Jika terdaftar, kami membuat tautan reset yang berlaku 15 menit.
          </p>
        </div>

        {saved && (
          <p className="admin-flash admin-flash-ok mt-6" role="status">
            {saved}
          </p>
        )}
        {error && (
          <p className="admin-flash admin-flash-error mt-6" role="alert">
            {error}
          </p>
        )}

        <form action={forgotPasswordAction} className="mt-7">
          <label className="admin-label" htmlFor="email">
            Email <span className="text-accent" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            autoFocus
            maxLength={160}
            className="auth-field"
            placeholder="nama@email.com"
          />
          <p className="admin-help">
            Tanpa layanan email, tautan dicatat di log server saat mode pengembangan.
          </p>

          <button type="submit" className="btn btn-lg mt-5 w-full">
            Kirim tautan reset
          </button>
        </form>

        <div className="mt-5 text-center">
          <Link
            href="/login"
            className="inline-flex min-h-11 items-center text-[12px] font-semibold text-accent underline-offset-4 hover:underline"
          >
            Kembali ke halaman masuk
          </Link>
        </div>
      </div>
    </AuthShell>
  );
}
