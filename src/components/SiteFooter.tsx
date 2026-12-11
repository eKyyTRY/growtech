import Link from "next/link";
import { BackToTop } from "./BackToTop";
import { CtaBand } from "./CtaBand";
import { CopyEmail } from "./CopyEmail";
import { Icon } from "./Icon";

const footerColumns = [
  {
    title: "Layanan",
    links: [
      ["Pengembangan Website", "/layanan"],
      ["Aplikasi Mobile", "/aplikasi"],
      ["Cloud & Infrastruktur", "/layanan"],
      ["Konsultasi Teknologi", "/layanan"],
    ],
  },
  {
    title: "Perusahaan",
    links: [
      ["Tentang Kami", "/tentang"],
      ["Proses Kerja", "/proses"],
      ["Blog & Insight", "/blog"],
      ["Kontak", "/kontak"],
    ],
  },
  {
    title: "Bantuan",
    links: [
      ["Paket & Harga", "/harga"],
      ["FAQ", "/faq"],
      ["Kebijakan Privasi", "/kebijakan-privasi"],
      ["Syarat & Ketentuan", "/syarat-ketentuan"],
    ],
  },
] as const;

const socials = [
  ["github", "GitHub"],
  ["instagram", "Instagram"],
  ["chat", "WhatsApp"],
  ["tiktok", "TikTok"],
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-20">
      <CtaBand />

      <div className="mt-16 bg-footer text-footerfg">
        <div className="container-x pb-10 pt-14 md:pt-16">
          <div className="grid gap-12 lg:grid-cols-[1.55fr_repeat(3,1fr)] lg:gap-10">
            <div>
              <Link href="/" className="inline-flex items-center gap-2.5" aria-label="GrowTech — Beranda">
                <span className="grid size-9 place-items-center rounded-[11px] bg-signal text-[#0a0c05]">
                  G
                </span>
                <span className="text-[19px] font-extrabold tracking-[-0.045em]">GrowTech.</span>
              </Link>
              <p className="mt-4 max-w-[36ch] text-[14px] leading-[1.7] text-white/55">
                Studio digital untuk website, aplikasi mobile, dan infrastruktur cloud —
                dikerjakan oleh satu tim yang berpengalaman.
              </p>

              <dl className="mt-6 grid gap-2.5 text-[13.5px]">
                <div className="flex gap-3">
                  <dt className="min-w-[72px] font-mono text-[10px] uppercase tracking-[0.08em] text-white/40">Email</dt>
                  <dd className="font-medium text-white/80">
                    <CopyEmail />
                  </dd>
                </div>
                <div className="flex gap-3">
                  <dt className="min-w-[72px] font-mono text-[10px] uppercase tracking-[0.08em] text-white/40">WhatsApp</dt>
                  <dd className="font-medium text-white/80">+62 8xx-xxxx-xxxx</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="min-w-[72px] font-mono text-[10px] uppercase tracking-[0.08em] text-white/40">Lokasi</dt>
                  <dd className="font-medium text-white/80">Indonesia</dd>
                </div>
              </dl>

              <div className="mt-6 flex gap-2">
                {socials.map(([icon, label]) => (
                  <Link
                    key={label}
                    href="/kontak"
                    aria-label={label}
                    className="grid size-9 place-items-center rounded-full border border-white/12 bg-white/5 text-white/60 transition hover:-translate-y-0.5 hover:border-transparent hover:bg-signal hover:text-[#0a0c05]"
                  >
                    <Icon name={icon} size={15} />
                  </Link>
                ))}
              </div>
            </div>

            {footerColumns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h5 className="mb-4 font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-white/35">
                  {column.title}
                </h5>
                <ul className="grid gap-2.5">
                  {column.links.map(([label, href]) => (
                    <li key={label}>
                      <Link
                        href={href}
                        className="group inline-flex items-center gap-1.5 text-[14px] text-white/60 transition-colors hover:text-white"
                      >
                        <span className="h-px w-0 bg-white/60 transition-all duration-300 group-hover:w-3" />
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 font-mono text-[10px] tracking-[0.04em] text-white/40 sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 GrowTech Innovation. Seluruh hak cipta dilindungi.</span>
            <div className="flex flex-wrap items-center gap-5">
              <Link href="/kebijakan-privasi" className="transition-colors hover:text-white/80">
                Privasi
              </Link>
              <Link href="/syarat-ketentuan" className="transition-colors hover:text-white/80">
                Ketentuan
              </Link>
              <BackToTop />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
