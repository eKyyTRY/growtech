import Link from "next/link";
import { SITE, whatsappLinkWithMessage, WHATSAPP_DEFAULT_MESSAGE } from "@/lib/site";
import type { SiteSettings } from "@/lib/settings";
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

export function SiteFooter({ settings }: { settings?: SiteSettings }) {
  const email = settings?.email || SITE.email;
  const whatsapp = settings?.whatsapp || SITE.whatsapp;
  const whatsappLink = whatsappLinkWithMessage(WHATSAPP_DEFAULT_MESSAGE, whatsapp);
  const socialLinks = [
    { href: settings?.instagram ?? SITE.instagram, label: "Instagram", icon: "instagram" },
    { href: settings?.tiktok ?? SITE.tiktok, label: "TikTok", icon: "tiktok" },
    { href: settings?.discord ?? SITE.discord, label: "Discord", icon: "discord" },
    { href: settings?.github ?? SITE.github, label: "GitHub", icon: "github" },
    { href: whatsappLink, label: "WhatsApp", icon: "whatsapp" },
  ].filter((social) => social.href);

  return (
    <footer className="relative z-10 mt-6 sm:mt-10">
      <CtaBand />

      <div className="mt-5 bg-footer text-footerfg sm:mt-8">
        <div className="container-x pb-4 pt-5 sm:pt-8">
          {/* Mobile & tablet */}
          <div className="lg:hidden">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Link
                  href="/"
                  className="inline-flex min-h-11 items-center gap-2"
                  aria-label="GrowTech Innovation | Beranda"
                >
                  <BrandLogo size={30} />
                  <span className="text-[18px] font-extrabold tracking-[-0.035em]">GrowTech.</span>
                </Link>
                <p className="mt-1 max-w-[30ch] text-[13.5px] leading-[1.65] text-footerfg/80">
                  Website, aplikasi mobile, dan server. Dikerjakan satu tim.
                </p>
              </div>
              <Link
                href="/kontak"
                className="inline-flex min-h-11 flex-none items-center gap-1.5 rounded-full border border-footerfg/20 bg-footerfg/5 px-3.5 text-[12.5px] font-semibold text-footerfg transition-colors hover:bg-footerfg/10"
              >
                Konsultasi
                <Icon name="arrow" size={13} />
              </Link>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="min-w-0 rounded-2xl border border-footerfg/10 bg-footerfg/[0.04] p-3">
                <p className="text-[12px] text-footerfg/60">Email</p>
                <div className="mt-0.5 min-w-0 text-[12px] font-semibold leading-snug text-footerfg [overflow-wrap:anywhere]">
                  <CopyEmail email={email} />
                </div>
              </div>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-0 rounded-2xl border border-footerfg/10 bg-footerfg/[0.04] p-3 transition-colors hover:border-footerfg/25"
              >
                <p className="text-[12px] text-footerfg/60">WhatsApp</p>
                <p className="mt-0.5 truncate text-[13px] font-semibold text-footerfg">
                  Chat langsung
                </p>
              </a>
              <div className="col-span-2 flex min-h-11 items-center justify-between gap-3 rounded-2xl border border-footerfg/10 bg-footerfg/[0.04] px-3 py-2">
                <div>
                  <p className="text-[12px] text-footerfg/60">Lokasi</p>
                  <p className="text-[13px] font-semibold text-footerfg">Indonesia</p>
                </div>
                <span className="text-[12px] text-footerfg/60">Melayani seluruh Indonesia</span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="inline-flex size-11 items-center justify-center rounded-xl border border-footerfg/15 bg-footerfg/5 text-footerfg/85 transition-colors hover:border-footerfg/40 hover:bg-footerfg/10 hover:text-footerfg"
                >
                  <Icon name={social.icon} size={18} />
                </a>
              ))}
            </div>

            <div className="mt-5 border-t border-footerfg/10">
              {footerColumns.map((column) => (
                <details key={column.title} className="group border-b border-footerfg/10">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-2 text-[14px] font-semibold text-footerfg/90 [&::-webkit-details-marker]:hidden">
                    {column.title}
                    <span className="grid size-8 place-items-center rounded-full border border-footerfg/15 bg-footerfg/5 text-footerfg/75 transition-transform group-open:rotate-180">
                      <Icon name="chev" size={15} />
                    </span>
                  </summary>
                  <ul className="grid gap-0.5 pb-3">
                    {column.links.map(([label, href]) => (
                      <li key={label}>
                        <Link
                          href={href}
                          className="inline-flex min-h-11 items-center text-[13.5px] leading-snug text-footerfg/80 transition-colors hover:text-footerfg"
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>

            <div className="mt-4 flex flex-col gap-2 border-t border-footerfg/10 pt-3 text-[12.5px] text-footerfg/80">
              <span>© 2026 GrowTech Innovation. Seluruh hak cipta dilindungi.</span>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/kebijakan-privasi"
                  className="inline-flex min-h-11 items-center transition-colors hover:text-footerfg"
                >
                  Privasi
                </Link>
                <Link
                  href="/syarat-ketentuan"
                  className="inline-flex min-h-11 items-center transition-colors hover:text-footerfg"
                >
                  Ketentuan
                </Link>
                <BackToTop />
              </div>
            </div>
          </div>

          {/* Desktop */}
          <div className="hidden lg:block">
            <div className="grid gap-8 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
              <div>
                <Link href="/" className="inline-flex min-h-11 items-center gap-2" aria-label="GrowTech Innovation | Beranda">
                  <BrandLogo size={30} />
                  <span className="text-[18px] font-extrabold tracking-[-0.035em]">GrowTech.</span>
                </Link>
                <p className="mt-3 max-w-[34ch] text-[13.5px] leading-[1.65] text-footerfg/90">
                  Kami buat website, aplikasi mobile, dan mengurus server.
                  Semua dikerjakan satu tim.
                </p>

                <dl className="mt-4 grid gap-1 text-[13px]">
                  <div className="flex items-center gap-3">
                    <dt className="min-w-[68px] text-[12.5px] text-footerfg/90">Email</dt>
                    <dd className="min-w-0 font-medium text-footerfg/90">
                      <CopyEmail email={email} />
                    </dd>
                  </div>
                  <div className="flex items-center gap-3">
                    <dt className="min-w-[68px] text-[12.5px] text-footerfg/90">WhatsApp</dt>
                    <dd className="min-w-0 font-medium text-footerfg/90">
                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-8 items-center underline-offset-4 hover:underline"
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

                <div className="mt-5">
                  <p className="text-[12.5px] font-semibold text-footerfg/70">Media sosial</p>
                  <div className="mt-2 flex items-center gap-2">
                    {socialLinks.map((social) => (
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

              {footerColumns.map((column) => (
                <nav key={column.title} aria-label={column.title} className="min-w-0">
                  <h5 className="mb-2 text-[13px] font-semibold text-footerfg/90">
                    {column.title}
                  </h5>
                  <ul className="grid gap-1">
                    {column.links.map(([label, href]) => (
                      <li key={label}>
                        <Link
                          href={href}
                          className="inline-flex min-h-8 items-center text-[13.5px] leading-snug text-footerfg/90 transition-colors hover:text-footerfg"
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>

            <div className="mt-5 flex flex-row items-center justify-between gap-3 border-t border-footerfg/10 pt-4 text-[12.5px] text-footerfg/90">
              <span>© 2026 GrowTech Innovation. Seluruh hak cipta dilindungi.</span>
              <div className="flex flex-wrap items-center gap-4">
                <Link href="/kebijakan-privasi" className="inline-flex min-h-8 items-center transition-colors hover:text-footerfg">
                  Privasi
                </Link>
                <Link href="/syarat-ketentuan" className="inline-flex min-h-8 items-center transition-colors hover:text-footerfg">
                  Ketentuan
                </Link>
                <BackToTop />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
