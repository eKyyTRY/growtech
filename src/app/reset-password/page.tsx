import type { Metadata } from "next";
import Link from "next/link";
import { resetPasswordAction } from "@/app/admin/actions";
import { AuthShell } from "@/components/auth/AuthShell";
import { Icon } from "@/components/Icon";
import { isResetTokenValid } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Reset Password",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type PageProps = { searchParams: Promise<{ token?: string; error?: string }> };

export default async function ResetPasswordPage({ searchParams }: PageProps) {
  const { token = "", error } = await searchParams;
  const trimmedToken = token.trim();
  const valid = trimmedToken ? await isResetTokenValid(trimmedToken) : false;

  return (
    <AuthShell>
      <div className="rounded-[26px] border border-line bg-card p-6 shadow-[0_34px_80px_-58px_rgba(0,0,0,0.5)] sm:p-8">
        <div className="mx-auto grid size-11 place-items-center rounded-2xl bg-accent text-accent-fg">
          <Icon name="lock" size={20} />
        </div>

        <div className="mt-5 text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-faint">
            Pemulihan Akun
          </p>
          <h1 className="mt-0.5 text-[23px] font-extrabold leading-tight tracking-[-0.035em] text-ink">
            Buat password baru
          </h1>
        </div>

        {!valid ? (
          <>
            <p className="mt-2 text-center text-[13px] leading-relaxed text-muted" role="alert">
              Tautan reset tidak valid, sudah dipakai, atau sudah kedaluwarsa. Minta tautan baru
              untuk melanjutkan.
            </p>
            <Link href="/forgot-password" className="btn mt-6 h-12 w-full">
              Minta tautan baru
            </Link>
          </>
        ) : (
          <>
            <p className="mt-2 text-center text-[13px] leading-relaxed text-muted">
              Gunakan minimal 10 karakter. Setelah berhasil, semua sesi lama akan dikeluarkan.
            </p>

            {error && (
              <p className="admin-flash admin-flash-error mt-6" role="alert">
                {error}
              </p>
            )}

            <form action={resetPasswordAction} className="mt-6">
              <input type="hidden" name="token" value={trimmedToken} />
              <label className="admin-label" htmlFor="password">
                Password baru
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                minLength={10}
                maxLength={128}
                autoFocus
                className="auth-field"
                placeholder="Minimal 10 karakter"
              />

              <label className="admin-label mt-4" htmlFor="confirm_password">
                Konfirmasi password baru
              </label>
              <input
                id="confirm_password"
                name="confirm_password"
                type="password"
                autoComplete="new-password"
                required
                minLength={10}
                maxLength={128}
                className="auth-field"
                placeholder="Ulangi password baru"
              />

              <button type="submit" className="btn btn-lg mt-5 w-full">
                Simpan password baru
              </button>
            </form>
          </>
        )}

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
