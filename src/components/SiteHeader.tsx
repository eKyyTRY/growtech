"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { BrandLogo } from "./BrandLogo";
import { SectionGrid } from "./SiteBackdrop";
import { SITE, whatsappLinkWithMessage, WHATSAPP_DEFAULT_MESSAGE } from "@/lib/site";
import type { SiteSettings } from "@/lib/settings";

type MegaItem = {
  icon: string;
  label: string;
  description: string;
  href: string;
};

type MegaColumn = { heading: string; items: MegaItem[] };

type MegaKey = "layanan" | "perusahaan";

const megaMenus: Record<MegaKey, MegaColumn[]> = {
  layanan: [
    {
      heading: "Kapabilitas",
      items: [
        { icon: "globe", label: "Pengembangan Website", description: "Company profile, toko online, dashboard", href: "/layanan/pengembangan-website" },
        { icon: "phone", label: "Aplikasi Mobile", description: "Android dan iOS dengan API Anda", href: "/layanan/aplikasi-mobile" },
        { icon: "cloud", label: "Cloud & Infrastruktur", description: "Hosting, domain, backup, monitoring", href: "/layanan/cloud-infrastruktur" },
        { icon: "chart", label: "Konsultasi Teknologi", description: "Arsitektur, audit, dan roadmap", href: "/layanan/konsultasi-teknologi" },
        { icon: "film", label: "Video Company Profile", description: "Naskah, produksi, dan motion graphics", href: "/layanan/video-company-profile" },
      ],
    },
    {
      heading: "Cara Kerja",
      items: [
        { icon: "layers", label: "Proses Kerja", description: "Empat tahap dari diskusi sampai rilis", href: "/proses" },
        { icon: "brief", label: "Paket & Harga", description: "Pilih sesuai tahap bisnis Anda", href: "/harga" },
        { icon: "shield", label: "Maintenance", description: "Perawatan bulanan situs & aplikasi", href: "/maintenance" },
        { icon: "life", label: "Pertanyaan Umum", description: "Jawaban untuk pertanyaan umum", href: "/faq" },
        { icon: "users", label: "Tentang Kami", description: "Tim di balik GrowTech", href: "/tentang" },
      ],
    },
  ],
  perusahaan: [
    {
      heading: "Perusahaan",
      items: [
        { icon: "smile", label: "Tentang Kami", description: "Website, aplikasi, dan cloud dalam satu tim", href: "/tentang" },
        { icon: "users", label: "Testimoni & Klien", description: "Cerita klien dan bisnis yang sudah bekerja sama", href: "/testimoni" },
        { icon: "layers", label: "Portofolio", description: "Studi kasus proyek yang kami kerjakan", href: "/proyek" },
        { icon: "pen", label: "Blog & Artikel", description: "Catatan dari proyek yang kami kerjakan", href: "/blog" },
        { icon: "cap", label: "Karir", description: "Lowongan dan cara bekerja di GrowTech", href: "/karir" },
        { icon: "users", label: "Program Partner", description: "Referensikan proyek dan tumbuh bersama", href: "/partner" },
        { icon: "chat", label: "Kontak", description: "Konsultasi awal tanpa biaya", href: "/kontak" },
      ],
    },
    {
      heading: "Bantuan",
      items: [
        { icon: "life", label: "FAQ", description: "Pertanyaan yang sering diajukan", href: "/faq" },
        { icon: "book", label: "Panduan Klien", description: "Pegangan setelah situs tayang", href: "/panduan" },
        { icon: "file", label: "Proses Kerja", description: "Transparan di setiap tahap", href: "/proses" },
        { icon: "mail", label: SITE.email, description: "Kirim kebutuhan Anda lewat email", href: `mailto:${SITE.email}` },
      ],
    },
  ],
};

const mobileSections = [
  {
    title: "Layanan",
    icon: "layers" as const,
    links: megaMenus.layanan[0].items.map(({ label, href }) => ({ label, href })),
  },
  {
    title: "Jelajahi",
    icon: "brief" as const,
    links: [
      { label: "Paket & Harga", href: "/harga" },
      { label: "Maintenance", href: "/maintenance" },
      { label: "Proyek", href: "/proyek" },
      { label: "Proses Kerja", href: "/proses" },
      { label: "Blog & Artikel", href: "/blog" },
      { label: "Panduan Klien", href: "/panduan" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Perusahaan",
    icon: "users" as const,
    links: [
      { label: "Tentang Kami", href: "/tentang" },
      { label: "Testimoni & Klien", href: "/testimoni" },
      { label: "Karir", href: "/karir" },
      { label: "Program Partner", href: "/partner" },
      { label: "Kontak", href: "/kontak" },
    ],
  },
  {
    title: "Bantuan",
    icon: "life" as const,
    links: [
      { label: "Kebijakan Privasi", href: "/kebijakan-privasi" },
      { label: "Syarat & Ketentuan", href: "/syarat-ketentuan" },
    ],
  },
];

export function SiteHeader({ settings }: { settings?: SiteSettings }) {
  const email = settings?.email || SITE.email;
  const whatsapp = settings?.whatsapp || SITE.whatsapp;
  const whatsappLink = whatsappLinkWithMessage(WHATSAPP_DEFAULT_MESSAGE, whatsapp);
  const menus = {
    layanan: megaMenus.layanan,
    perusahaan: megaMenus.perusahaan.map((group) =>
      group.heading === "Bantuan"
        ? {
            ...group,
            items: group.items.map((item) =>
              item.href.startsWith("mailto:")
                ? { ...item, label: email, href: `mailto:${email}` }
                : item
            ),
          }
        : group
    ),
  };
  const [openMega, setOpenMega] = useState<MegaKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  const closeAll = useCallback(() => {
    setOpenMega(null);
    setMobileOpen(false);
    setMobileSection(null);
  }, []);

  useEffect(() => {
    closeAll();
  }, [pathname, closeAll]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMega(null);
        setMobileOpen(false);
      }
    }
    function onClick(event: MouseEvent) {
      const target = event.target as HTMLElement;
      if (!target.closest("[data-nav-root]")) setOpenMega(null);
    }
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) setMobileSection(null);
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [mobileOpen]);

  function toggleMega(name: MegaKey) {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMega((current) => (current === name ? null : name));
  }

  function hoverMega(name: MegaKey) {
    if (typeof window !== "undefined" && window.innerWidth < 1024) return;
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMega(name);
  }

  function scheduleClose() {
    closeTimer.current = setTimeout(() => setOpenMega(null), 180);
  }

  function toggleTheme() {
    const root = document.documentElement;
    const isDark = root.getAttribute("data-theme") === "dark";
    if (isDark) root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", "dark");
    try {
      localStorage.setItem("gt-theme", isDark ? "light" : "dark");
    } catch {
      /* localStorage bisa diblokir */
    }
  }

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  const layananActive = ["/layanan", "/aplikasi", "/video"].some((href) => pathname.startsWith(href));
  const perusahaanActive = ["/tentang", "/faq", "/kontak", "/proses"].some((href) =>
    pathname.startsWith(href)
  );

  return (
    <div data-nav-root className="sticky top-0 z-50">
      <div className="relative hidden overflow-hidden bg-[#121212] text-[#f5f5f5] sm:block">
        <div className="container-x flex min-h-11 items-center justify-between gap-4 text-[12.5px]">
          <p className="flex min-w-0 items-center gap-2.5">
            <span className="truncate opacity-80">
              Konsultasi awal gratis, tidak harus lanjut kerja sama.
            </span>
          </p>
          <Link
            href="/kontak"
            className="group hidden min-h-11 flex-none items-center gap-1.5 text-[13px] font-semibold text-white/90 hover:text-white sm:inline-flex"
          >
            Konsultasi gratis
            <Icon name="arrow" size={13} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      <header
        className={`relative z-50 border-b transition-colors duration-300 ${
          scrolled || openMega
            ? "border-line bg-surface"
            : "border-line/60 bg-surface"
        }`}
        onMouseLeave={scheduleClose}
      >
        <div className="container-x flex h-[70px] items-center justify-between gap-4">
          <Link href="/" className="group flex min-h-11 flex-none items-center gap-2.5" aria-label="GrowTech Innovation | Beranda">
            <BrandLogo size={38} priority />
            <span className="text-[19px] font-extrabold tracking-[-0.045em]">
              GrowTech<span className="text-accent">.</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Menu utama">
            <button
              type="button"
              onClick={() => toggleMega("layanan")}
              onMouseEnter={() => hoverMega("layanan")}
              aria-expanded={openMega === "layanan"}
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3.5 text-[13.5px] font-medium transition-colors ${
                openMega === "layanan" || layananActive
                  ? "bg-soft text-ink"
                  : "text-muted hover:bg-soft hover:text-ink"
              }`}
            >
              Layanan
              <Icon
                name="chev"
                size={12}
                className={`transition-transform duration-200 ${openMega === "layanan" ? "rotate-180" : ""}`}
              />
            </button>

            <Link
              href="/harga"
              onMouseEnter={scheduleClose}
              className={`inline-flex min-h-11 items-center rounded-xl px-3.5 text-[13.5px] font-medium transition-colors ${
                isActive("/harga") ? "bg-soft text-ink" : "text-muted hover:bg-soft hover:text-ink"
              }`}
            >
              Harga
            </Link>

            <Link
              href="/proyek"
              onMouseEnter={scheduleClose}
              className={`inline-flex min-h-11 items-center rounded-xl px-3.5 text-[13.5px] font-medium transition-colors ${
                isActive("/proyek") ? "bg-soft text-ink" : "text-muted hover:bg-soft hover:text-ink"
              }`}
            >
              Proyek
            </Link>

            <Link
              href="/blog"
              onMouseEnter={scheduleClose}
              className={`inline-flex min-h-11 items-center rounded-xl px-3.5 text-[13.5px] font-medium transition-colors ${
                isActive("/blog") ? "bg-soft text-ink" : "text-muted hover:bg-soft hover:text-ink"
              }`}
            >
              Blog
            </Link>

            <Link
              href="/layanan/video-company-profile"
              onMouseEnter={scheduleClose}
              className={`inline-flex min-h-11 items-center rounded-xl px-3.5 text-[13.5px] font-medium transition-colors ${
                isActive("/layanan/video-company-profile") ? "bg-soft text-ink" : "text-muted hover:bg-soft hover:text-ink"
              }`}
            >
              Video
            </Link>

            <button
              type="button"
              onClick={() => toggleMega("perusahaan")}
              onMouseEnter={() => hoverMega("perusahaan")}
              aria-expanded={openMega === "perusahaan"}
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3.5 text-[13.5px] font-medium transition-colors ${
                openMega === "perusahaan" || perusahaanActive
                  ? "bg-soft text-ink"
                  : "text-muted hover:bg-soft hover:text-ink"
              }`}
            >
              Perusahaan
              <Icon
                name="chev"
                size={12}
                className={`transition-transform duration-200 ${openMega === "perusahaan" ? "rotate-180" : ""}`}
              />
            </button>
          </nav>

          <div className="flex items-center justify-self-end gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Ganti tema"
              className="grid size-11 place-items-center rounded-xl border border-line bg-soft text-muted transition-colors hover:border-strong hover:text-ink"
            >
              <Icon name="sun" size={17} className="dark:hidden" />
              <Icon name="moon" size={17} className="hidden dark:block" />
            </button>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-11 items-center gap-2 rounded-xl border border-line bg-card px-4 text-[13.5px] font-semibold text-ink transition-colors hover:border-strong hover:bg-soft sm:inline-flex"
            >
              <Icon name="whatsapp" size={18} className="text-[#25D366]" />
              WhatsApp
            </a>

            <button
              type="button"
              onClick={() => {
                setMobileSection("Layanan");
                setMobileOpen(true);
              }}
              aria-label="Buka menu"
              aria-expanded={mobileOpen}
              className="grid size-11 place-items-center rounded-xl border border-line bg-soft text-ink lg:hidden"
            >
              <Icon name="menu" size={18} />
            </button>
          </div>
        </div>

        {openMega && (
          <div
            className="animate-drop absolute inset-x-0 top-full hidden border-b border-line bg-surface shadow-[0_24px_48px_-32px_rgba(0,0,0,0.45)] lg:block"
            onMouseEnter={() => {
              if (closeTimer.current) clearTimeout(closeTimer.current);
            }}
            onMouseLeave={scheduleClose}
          >
            <div className="container-x py-6">
              <div className="relative grid gap-6 overflow-hidden rounded-2xl border border-line bg-card p-6 lg:grid-cols-[1.35fr_1.35fr_0.9fr]">
                <SectionGrid />
                {megaMenus[openMega].map((column) => (
                  <div key={column.heading} className="relative">
                    <h4 className="mb-3 inline-flex items-center gap-2 text-[13px] font-semibold text-faint">
                      <span className="size-1.5 rounded-full bg-accent" />
                      {column.heading}
                    </h4>
                    <div className="grid gap-1">
                      {column.items.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={closeAll}
                          className="group flex min-h-11 items-start gap-3.5 rounded-xl border border-transparent px-3 py-2.5 transition-colors hover:border-line hover:bg-page"
                        >
                          <span className="grid size-8 flex-none place-items-center rounded-lg bg-soft text-accent transition-colors group-hover:bg-accent-soft">
                            <Icon name={item.icon} size={16} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <b className="block text-[14px] font-semibold leading-snug">{item.label}</b>
                            <small className="mt-0.5 block text-[12.5px] leading-snug text-faint">
                              {item.description}
                            </small>
                          </span>
                          <Icon
                            name="arrow"
                            size={14}
                            className="mt-1 flex-none text-faint opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}

                <Link
                  href="/kontak"
                  onClick={closeAll}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-soft p-6 transition-colors hover:border-strong"
                >
                  <div aria-hidden="true" className="pattern-dots pointer-events-none absolute inset-0 opacity-30" />
                  <div className="relative">
                    <span className="grid size-10 place-items-center rounded-xl border border-line bg-card text-accent">
                      <Icon name="chat" size={18} />
                    </span>
                    <h4 className="mt-4 text-[18px] font-bold leading-snug">
                      Ada kebutuhan yang ingin didiskusikan?
                    </h4>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">
                      Kirim pesan singkat. Kami bantu petakan kebutuhan dan estimasi biaya.
                    </p>
                  </div>
                  <span className="relative mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-accent">
                    Konsultasi gratis
                    <Icon name="arrow" size={15} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-[110] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button
            type="button"
            aria-label="Tutup menu"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-ink/25 backdrop-blur-md"
          />

          <div className="animate-drop absolute inset-x-0 top-0 flex max-h-[88dvh] w-full flex-col overflow-hidden rounded-b-[28px] border-b border-line bg-surface text-ink shadow-[0_32px_70px_-28px_rgba(0,0,0,0.55)]">
            <SectionGrid className="opacity-70" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 size-48 rounded-full bg-accent/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-accent via-accent/40 to-transparent"
            />

            <div className="relative flex flex-none items-center justify-between px-5 pb-4 pt-5">
              <Link href="/" onClick={closeAll} className="flex min-h-11 items-center gap-2.5">
                <BrandLogo size={34} />
                <span className="text-[19px] font-extrabold tracking-[-0.045em]">
                  GrowTech<span className="text-accent">.</span>
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Tutup menu"
                className="grid size-10 place-items-center rounded-xl border border-line bg-card text-ink transition-colors hover:border-strong hover:bg-soft"
              >
                <Icon name="x" size={18} />
              </button>
            </div>

            <div className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-5 pt-3">
                <nav aria-label="Menu mobile">
                  {mobileSections.map((section) => {
                    const isOpen = mobileSection === section.title;
                    return (
                      <div key={section.title} className="border-b border-line/80 last:border-b-0">
                        <button
                          type="button"
                          onClick={() => setMobileSection(isOpen ? null : section.title)}
                          aria-expanded={isOpen}
                          className="flex min-h-[58px] w-full items-center justify-between gap-4 py-3 text-left"
                        >
                          <span className="flex min-w-0 items-center gap-3">
                            <span
                              className={`grid size-8 flex-none place-items-center rounded-lg transition-colors ${
                                isOpen ? "bg-accent text-surface" : "bg-soft text-accent"
                              }`}
                            >
                              <Icon name={section.icon} size={15} />
                            </span>
                            <span className="text-[12.5px] font-semibold uppercase tracking-[0.1em] text-ink/80">
                              {section.title}
                            </span>
                          </span>
                          <Icon
                            name="chev"
                            size={16}
                            className={`flex-none text-faint transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <ul className="mb-3 ml-[15px] grid gap-0.5 border-l border-line pl-4">
                            {section.links.map((link) => (
                              <li key={link.href}>
                                <Link
                                  href={link.href}
                                  onClick={closeAll}
                                  className="flex min-h-10 items-center justify-between gap-3 rounded-xl px-3 text-[14px] font-medium text-ink/85 transition-colors hover:bg-soft hover:text-ink"
                                >
                                  {link.label}
                                  <Icon name="arrow" size={13} className="flex-none text-faint" />
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}

                  <Link
                    href="/kontak"
                    onClick={closeAll}
                    className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-ink px-4 py-3.5 text-surface transition-opacity hover:opacity-90"
                  >
                    <span className="min-w-0">
                      <b className="block text-[13.5px] font-semibold">Punya rencana proyek?</b>
                      <span className="mt-0.5 block text-[12px] opacity-70">
                        Konsultasi awal gratis, balasan di hari kerja.
                      </span>
                    </span>
                    <span className="grid size-9 flex-none place-items-center rounded-full bg-surface/15">
                      <Icon name="arrow" size={15} />
                    </span>
                  </Link>
                </nav>
            </div>

            <div className="relative flex flex-none items-center justify-between border-t border-line px-5 py-3.5">
              <span className="text-[12.5px] text-faint">© GrowTech 2026</span>
              <div className="flex items-center gap-2">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat WhatsApp"
                  className="grid size-10 place-items-center rounded-full border border-line bg-card text-[#25D366] transition-colors hover:border-strong"
                >
                  <Icon name="whatsapp" size={17} />
                </a>
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Ganti tema"
                  className="grid size-10 place-items-center rounded-full border border-line bg-card text-muted transition-colors hover:border-strong hover:text-ink"
                >
                  <Icon name="sun" size={17} className="dark:hidden" />
                  <Icon name="moon" size={17} className="hidden dark:block" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
