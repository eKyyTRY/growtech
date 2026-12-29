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
      <div className="card p-7 md:p-9">
        <div className="mx-auto grid size-12 place-items-center rounded-2xl border border-line bg-soft text-ink">
          <Icon name="lock" size={22} />
        </div>

        <h1 className="mt-5 text-center text-[24px] font-extrabold tracking-[-0.035em] text-ink">
          Buat password baru
        </h1>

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
                className="admin-input"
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
                className="admin-input"
                placeholder="Ulangi password baru"
              />

              <button type="submit" className="btn mt-6 h-12 w-full">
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
