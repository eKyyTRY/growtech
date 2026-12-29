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
      <div className="card p-7 md:p-9">
        <div className="mx-auto grid size-12 place-items-center rounded-2xl border border-line bg-soft text-ink">
          <Icon name="mail" size={22} />
        </div>

        <div className="mt-5 text-center">
          <h1 className="text-[24px] font-extrabold tracking-[-0.035em] text-ink">
            Lupa password
          </h1>
          <p className="mt-2 text-[13px] leading-relaxed text-muted">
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
            className="admin-input"
            placeholder="nama@gmail.com"
          />
          <p className="admin-help">
            Tanpa layanan email, tautan dicatat di log server saat mode pengembangan.
          </p>

          <button type="submit" className="btn mt-6 h-12 w-full">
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
