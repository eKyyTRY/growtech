import { saveSettingsAction } from "@/app/admin/actions";
import { Flash } from "@/components/admin/Flash";
import { getSiteSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

type PageProps = { searchParams: Promise<{ saved?: string; error?: string }> };

export default async function AdminSettingsPage({ searchParams }: PageProps) {
  const [settings, params] = await Promise.all([getSiteSettings(), searchParams]);

  return (
    <div>
      <div>
        <h1 className="text-[26px] font-extrabold tracking-[-0.035em]">Pengaturan situs</h1>
        <p className="mt-1 text-[13.5px] text-muted">
          Kontak, WhatsApp, dan media sosial yang dipakai di seluruh halaman.
        </p>
      </div>

      <Flash saved={params.saved} error={params.error} />

      <form action={saveSettingsAction} className="card mt-6 p-6 md:p-8">
        <h2 className="text-[17px] font-bold tracking-[-0.02em]">Kontak utama</h2>
        <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
          Dipakai untuk tautan email, WhatsApp, dan notifikasi formulir.
        </p>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div>
            <label className="admin-label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              defaultValue={settings.email}
              className="admin-input"
            />
            <p className="admin-help">Tampil di footer, halaman kontak, dan tautan mailto.</p>
          </div>
          <div>
            <label className="admin-label" htmlFor="whatsapp">
              Nomor WhatsApp
            </label>
            <input
              id="whatsapp"
              name="whatsapp"
              required
              defaultValue={settings.whatsapp}
              inputMode="numeric"
              className="admin-input"
              placeholder="6281234567890"
            />
            <p className="admin-help">Format internasional tanpa + dan spasi, contoh 6281234567890.</p>
          </div>
        </div>

        <div className="mt-5">
          <label className="admin-label" htmlFor="consultation_url">
            URL jadwal konsultasi (opsional)
          </label>
          <input
            id="consultation_url"
            name="consultation_url"
            type="url"
            defaultValue={settings.consultationUrl}
            className="admin-input"
            placeholder="https://cal.com/..."
          />
          <p className="admin-help">Tampil sebagai tombol di halaman kontak dan detail paket bila diisi.</p>
        </div>

        <h2 className="mt-8 border-t border-line pt-6 text-[17px] font-bold tracking-[-0.02em]">
          Media sosial
        </h2>
        <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
          Kosongkan media sosial yang tidak dipakai. Ikon tetap tampil sesuai tautan di footer.
        </p>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {[
            ["instagram", "Instagram", "https://www.instagram.com/..."],
            ["tiktok", "TikTok", "https://www.tiktok.com/@..."],
            ["discord", "Discord", "https://discord.gg/..."],
            ["github", "GitHub", "https://github.com/..."],
          ].map(([name, label, placeholder]) => (
            <div key={name}>
              <label className="admin-label" htmlFor={name}>
                {label}
              </label>
              <input
                id={name}
                name={name}
                type="url"
                defaultValue={settings[name as keyof typeof settings]}
                className="admin-input"
                placeholder={placeholder}
              />
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap gap-2.5">
          <button type="submit" className="btn">
            Simpan pengaturan
          </button>
        </div>
      </form>
    </div>
  );
}
