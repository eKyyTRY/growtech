import Link from "next/link";
import { SITE, whatsappLink } from "@/lib/site";
import { BackToTop } from "./BackToTop";
import { CtaBand } from "./CtaBand";
import { CopyEmail } from "./CopyEmail";
import { Icon } from "./Icon";
import { BrandLogo } from "./BrandLogo";

const footerColumns = [
  {
    title: "Layanan",
    links: [
      ["Pengembangan Website", "/layanan/pengembangan-website"],
      ["Aplikasi Mobile", "/layanan/aplikasi-mobile"],
      ["Cloud & Infrastruktur", "/layanan/cloud-infrastruktur"],
      ["Video Company Profile", "/layanan/video-company-profile"],
      ["Konsultasi Teknologi", "/layanan/konsultasi-teknologi"],
    ],
  },
  {
    title: "Perusahaan",
    links: [
      ["Tentang Kami", "/tentang"],
      ["Testimoni & Klien", "/testimoni"],
      ["Proses Kerja", "/proses"],
      ["Portofolio", "/proyek"],
      ["Blog & Insight", "/blog"],
      ["Karir", "/karir"],
      ["Partner", "/partner"],
      ["Kontak", "/kontak"],
    ],
  },
  {
    title: "Bantuan",
    links: [
      ["Paket & Harga", "/harga"],
      ["Maintenance", "/maintenance"],
      ["Panduan Klien", "/panduan"],
      ["FAQ", "/faq"],
      ["Kebijakan Privasi", "/kebijakan-privasi"],
      ["Syarat & Ketentuan", "/syarat-ketentuan"],
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="relative z-10 mt-6 sm:mt-10">
      <CtaBand />

      <div className="mt-5 bg-footer text-footerfg sm:mt-8">
        <div className="container-x pb-4 pt-5 sm:pt-8">
          <div className="grid gap-3 sm:gap-8 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
            <div>
              <Link href="/" className="inline-flex min-h-11 items-center gap-2" aria-label="GrowTech Innovation | Beranda">
                <BrandLogo size={30} />
                <span className="text-[18px] font-extrabold tracking-[-0.035em]">GrowTech.</span>
              </Link>
              <p className="mt-2 max-w-[34ch] text-[13.5px] leading-[1.65] text-footerfg/90 sm:mt-3">
                Kami buat website, aplikasi mobile, dan mengurus server.
                Semua dikerjakan satu tim.
              </p>

              <dl className="mt-2 grid gap-0.5 text-[13px] sm:mt-4 sm:gap-2 lg:gap-1">
                <div className="flex items-center gap-3">
                  <dt className="min-w-[68px] text-[12.5px] text-footerfg/90">Email</dt>
                  <dd className="min-w-0 font-medium text-footerfg/90">
                    <CopyEmail />
                  </dd>
                </div>
                <div className="flex items-center gap-3">
                  <dt className="min-w-[68px] text-[12.5px] text-footerfg/90">WhatsApp</dt>
                  <dd className="min-w-0 font-medium text-footerfg/90">
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center underline-offset-4 hover:underline lg:min-h-8"
                    >
                      Chat via WhatsApp
                    </a>
                  </dd>
                </div>
                <div className="flex items-center gap-3">
                  <dt className="min-w-[68px] text-[12.5px] text-footerfg/90">Lokasi</dt>
                  <dd className="min-w-0 font-medium text-footerfg/90">Indonesia</dd>
                </div>
              </dl>

              <div className="mt-3 sm:mt-5">
                <p className="text-[12.5px] font-semibold text-footerfg/70">Media sosial</p>
                <div className="mt-1.5 flex items-center gap-2 sm:mt-2">
                  {[
                    { href: SITE.instagram, label: "Instagram", icon: "instagram" },
                    { href: SITE.tiktok, label: "TikTok", icon: "tiktok" },
                    { href: SITE.discord, label: "Discord", icon: "discord" },
                    { href: SITE.github, label: "GitHub", icon: "github" },
                    { href: whatsappLink, label: "WhatsApp", icon: "whatsapp" },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      title={social.label}
                      className="inline-flex size-11 items-center justify-center rounded-[10px] border border-footerfg/15 bg-footerfg/5 text-footerfg/85 transition-colors hover:border-footerfg/40 hover:bg-footerfg/10 hover:text-footerfg"
                    >
                      <Icon name={social.icon} size={18} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile: Layanan satu kolom penuh, Perusahaan & Bantuan berdampingan.
                Desktop (lg): wrapper dilebur (contents) agar kembali 4 kolom seperti semula. */}
            <div className="grid gap-3 sm:gap-8 lg:contents">
              {footerColumns.slice(0, 1).map((column) => (
                <nav key={column.title} aria-label={column.title}>
                  <h5 className="mb-1 text-[13px] font-semibold text-footerfg/90 sm:mb-2">
                    {column.title}
                  </h5>
                  <ul className="grid gap-0.5 sm:gap-1">
                    {column.links.map(([label, href]) => (
                      <li key={label}>
                        <Link
                          href={href}
                          className="inline-flex min-h-11 items-center text-[13.5px] text-footerfg/90 transition-colors hover:text-footerfg lg:min-h-8"
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}

              <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:gap-x-8 sm:gap-y-8 lg:contents">
                {footerColumns.slice(1).map((column) => (
                  <nav key={column.title} aria-label={column.title} className="min-w-0">
                    <h5 className="mb-1 text-[13px] font-semibold text-footerfg/90 sm:mb-2">
                      {column.title}
                    </h5>
                    <ul className="grid gap-0.5 sm:gap-1">
                      {column.links.map(([label, href]) => (
                        <li key={label}>
                          <Link
                            href={href}
                            className="inline-flex min-h-11 items-center text-[13.5px] leading-snug text-footerfg/90 transition-colors hover:text-footerfg lg:min-h-8"
                          >
                            {label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-3 flex flex-col gap-2 border-t border-footerfg/10 pt-2.5 text-[12.5px] text-footerfg/90 sm:mt-5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-4">
            <span>© 2026 GrowTech Innovation. Seluruh hak cipta dilindungi.</span>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <Link href="/kebijakan-privasi" className="inline-flex min-h-11 items-center transition-colors hover:text-footerfg lg:min-h-8">
                Privasi
              </Link>
              <Link href="/syarat-ketentuan" className="inline-flex min-h-11 items-center transition-colors hover:text-footerfg lg:min-h-8">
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
