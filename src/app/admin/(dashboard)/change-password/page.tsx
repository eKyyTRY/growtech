import type { Metadata } from "next";
import { changeEmailAction, changePasswordAction } from "@/app/admin/actions";
import { Flash } from "@/components/admin/Flash";
import { getAdminEmail } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Akun & Keamanan Admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type PageProps = { searchParams: Promise<{ saved?: string; error?: string }> };

const securityNotes = [
  "Password disimpan sebagai hash Argon2id dengan salt acak, bukan teks asli.",
  "Cookie sesi memakai HttpOnly, SameSite=Lax, Secure di produksi, dan tanda tangan HMAC-SHA256.",
  "Perubahan password menaikkan versi sesi sehingga cookie sesi lama dan perangkat lain langsung tidak berlaku.",
  "Tautan reset berlaku 15 menit, sekali pakai, dan disimpan sebagai hash token di database.",
  "Login, reset, dan perubahan password dibatasi jumlah percobaannya per alamat IP.",
];

export default async function ChangePasswordPage({ searchParams }: PageProps) {
  const [params, email] = await Promise.all([searchParams, getAdminEmail()]);
  const { saved, error } = params;

  return (
    <div>
      <div>
        <h1 className="text-[26px] font-extrabold tracking-[-0.035em]">Akun &amp; keamanan</h1>
        <p className="mt-1 text-[13.5px] text-muted">
          Kelola email login, password admin, dan sesi yang masih aktif.
        </p>
      </div>

      <Flash saved={saved} error={error} />

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        <div className="grid content-start gap-6">
          <form action={changeEmailAction} className="card p-6">
            <h2 className="text-[17px] font-bold tracking-[-0.02em]">Email admin</h2>
            <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
              Email ini dipakai untuk login ke panel admin dan menerima tautan reset password.
            </p>
            <label className="admin-label mt-5" htmlFor="email">
              Email login
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              required
              maxLength={160}
              defaultValue={email}
              className="admin-input"
            />
            <button type="submit" className="btn mt-5">
              Simpan email
            </button>
          </form>

          <form action={changePasswordAction} className="card p-6">
            <h2 className="text-[17px] font-bold tracking-[-0.02em]">Password admin</h2>
            <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
              Minimal 10 karakter dan berbeda dari password saat ini.
            </p>

            <label className="admin-label mt-5" htmlFor="current_password">
              Password saat ini
            </label>
            <input
              id="current_password"
              name="current_password"
              type="password"
              autoComplete="current-password"
              required
              className="admin-input"
            />

            <label className="admin-label mt-4" htmlFor="new_password">
              Password baru
            </label>
            <input
              id="new_password"
              name="new_password"
              type="password"
              autoComplete="new-password"
              required
              minLength={10}
              maxLength={128}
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

            <button type="submit" className="btn mt-6">
              Simpan password
            </button>
          </form>
        </div>

        <aside className="card h-fit p-6">
          <h2 className="text-[17px] font-bold tracking-[-0.02em]">Keamanan yang aktif</h2>
          <ul className="mt-4 grid gap-3 text-[12.5px] leading-relaxed text-muted">
            {securityNotes.map((note) => (
              <li key={note} className="flex gap-2.5">
                <span aria-hidden="true" className="mt-2 size-1.5 flex-none rounded-full bg-accent" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
