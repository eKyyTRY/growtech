import type { Metadata } from "next";
import Link from "next/link";
import { resetPasswordAction } from "@/app/admin/actions";
import { isResetTokenValid } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Reset Password Admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type PageProps = { searchParams: Promise<{ token?: string; error?: string }> };

export default async function ResetPasswordPage({ searchParams }: PageProps) {
  const { token = "", error } = await searchParams;
  const trimmedToken = token.trim();
  const valid = trimmedToken ? await isResetTokenValid(trimmedToken) : false;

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

        <div className="card p-6 md:p-8">
          <h1 className="text-[22px] font-extrabold tracking-[-0.03em]">Buat password baru</h1>

          {!valid ? (
            <>
              <p className="mt-2 text-[13px] leading-relaxed text-muted" role="alert">
                Tautan reset tidak valid, sudah dipakai, atau sudah kedaluwarsa. Minta tautan baru
                untuk melanjutkan.
              </p>
              <Link href="/admin/forgot-password" className="btn mt-6 w-full">
                Minta tautan baru
              </Link>
            </>
          ) : (
            <>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                Gunakan minimal 10 karakter. Setelah berhasil, semua sesi admin lama akan dikeluarkan.
              </p>

              {error && (
                <p className="admin-flash admin-flash-error mt-5" role="alert">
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

                <button type="submit" className="btn mt-6 w-full">
                  Simpan password baru
                </button>
              </form>
            </>
          )}

          <div className="mt-5 text-center">
            <Link
              href="/admin/login"
              className="inline-flex min-h-11 items-center text-[12px] font-semibold text-accent underline-offset-4 hover:underline"
            >
              Kembali ke halaman masuk
            </Link>
          </div>
        </div>

        <p className="mt-6 text-center text-[12px] text-faint">
          <Link href="/" className="inline-flex min-h-11 items-center underline-offset-4 hover:text-ink hover:underline">
            Kembali ke situs
          </Link>
        </p>
      </div>
    </main>
  );
}
