import Link from "next/link";
import { whatsappLink } from "@/lib/site";
import { BackToTop } from "./BackToTop";
import { CtaBand } from "./CtaBand";
import { CopyEmail } from "./CopyEmail";
import { Icon } from "./Icon";
import { BrandLogo } from "./BrandLogo";

const footerColumns = [
  {
    title: "Layanan",
    links: [
      ["Pengembangan Website", "/layanan"],
      ["Aplikasi Mobile", "/aplikasi"],
      ["Cloud & Infrastruktur", "/layanan"],
      ["Video Company Profile", "/video"],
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

export function SiteFooter() {
  return (
    <footer className="mt-20">
      <CtaBand />

      <div className="mt-16 bg-footer text-footerfg">
        <div className="container-x pb-5 pt-9 md:pt-10">
          <div className="grid gap-9 lg:grid-cols-[1.55fr_repeat(3,1fr)] lg:gap-10">
            <div>
              <Link href="/" className="inline-flex min-h-11 items-center gap-2.5" aria-label="GrowTech Innovation | Beranda">
                <BrandLogo size={36} />
                <span className="text-[19px] font-extrabold tracking-[-0.045em]">GrowTech.</span>
              </Link>
              <p className="mt-4 max-w-[36ch] text-[14px] leading-[1.7] text-white/75">
                Studio digital untuk website, aplikasi mobile, dan infrastruktur cloud,
                dikerjakan oleh satu tim yang berpengalaman.
              </p>

              <dl className="mt-6 grid gap-2.5 text-[13.5px]">
                <div className="flex gap-3">
                  <dt className="min-w-[72px] font-mono text-[12px] uppercase tracking-[0.08em] text-white/75">Email</dt>
                  <dd className="font-medium text-white/80">
                    <CopyEmail />
                  </dd>
                </div>
                <div className="flex gap-3">
                  <dt className="min-w-[72px] font-mono text-[12px] uppercase tracking-[0.08em] text-white/75">WhatsApp</dt>
                  <dd className="font-medium text-white/80">
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
                    >
                      Chat via WhatsApp
                    </a>
                  </dd>
                </div>
                <div className="flex gap-3">
                  <dt className="min-w-[72px] font-mono text-[12px] uppercase tracking-[0.08em] text-white/75">Lokasi</dt>
                  <dd className="font-medium text-white/80">Indonesia</dd>
                </div>
              </dl>
            </div>

            {footerColumns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h5 className="mb-2.5 font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-white/75">
                  {column.title}
                </h5>
                <ul className="grid gap-1">
                  {column.links.map(([label, href]) => (
                    <li key={label}>
                      <Link
                        href={href}
                        className="group inline-flex min-h-11 items-center gap-1.5 text-[14px] text-white/75 transition-colors hover:text-white"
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

          <div className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-4 font-mono text-[12px] tracking-[0.04em] text-white/75 sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 GrowTech Innovation. Seluruh hak cipta dilindungi.</span>
            <div className="flex flex-wrap items-center gap-5">
              <Link href="/kebijakan-privasi" className="inline-flex min-h-11 items-center transition-colors hover:text-white/80">
                Privasi
              </Link>
              <Link href="/syarat-ketentuan" className="inline-flex min-h-11 items-center transition-colors hover:text-white/80">
                Ketentuan
              </Link>
              <Link
                href="/admin"
                className="inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-white/80"
              >
                <Icon name="lock" size={11} />
                Admin
              </Link>
              <BackToTop />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
