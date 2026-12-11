"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "./Icon";
import type { SearchItem } from "@/lib/types";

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
        { icon: "globe", label: "Pengembangan Website", description: "Company profile, toko online, dashboard", href: "/layanan" },
        { icon: "phone", label: "Aplikasi Mobile", description: "Android dan iOS dengan API Anda", href: "/aplikasi" },
        { icon: "cloud", label: "Cloud & Infrastruktur", description: "Hosting, domain, backup, monitoring", href: "/layanan" },
        { icon: "chart", label: "Konsultasi Teknologi", description: "Arsitektur, audit, dan roadmap", href: "/layanan" },
      ],
    },
    {
      heading: "Cara Kerja",
      items: [
        { icon: "layers", label: "Proses Kerja", description: "Empat tahap dari ide sampai rilis", href: "/proses" },
        { icon: "brief", label: "Paket & Harga", description: "Pilih sesuai tahap bisnis Anda", href: "/harga" },
        { icon: "life", label: "Pertanyaan Umum", description: "Jawaban cepat sebelum mulai", href: "/faq" },
        { icon: "users", label: "Tentang Kami", description: "Tim di balik GrowTech", href: "/tentang" },
      ],
    },
  ],
  perusahaan: [
    {
      heading: "Perusahaan",
      items: [
        { icon: "smile", label: "Tentang Kami", description: "Website, aplikasi, dan cloud dalam satu tim", href: "/tentang" },
        { icon: "pen", label: "Blog & Artikel", description: "Catatan dari proyek yang kami kerjakan", href: "/blog" },
        { icon: "chat", label: "Kontak", description: "Konsultasi awal tanpa biaya", href: "/kontak" },
      ],
    },
    {
      heading: "Bantuan",
      items: [
        { icon: "life", label: "FAQ", description: "Pertanyaan yang sering diajukan", href: "/faq" },
        { icon: "file", label: "Proses Kerja", description: "Transparan di setiap tahap", href: "/proses" },
        { icon: "mail", label: "halo@growtech.id", description: "Kirim kebutuhan Anda lewat email", href: "/kontak" },
      ],
    },
  ],
};

const mobileLinks = [
  ["Layanan", "/layanan"],
  ["Aplikasi", "/aplikasi"],
  ["Proses", "/proses"],
  ["Harga", "/harga"],
  ["Artikel", "/blog"],
  ["Tentang", "/tentang"],
  ["FAQ", "/faq"],
  ["Kontak", "/kontak"],
] as const;

export function SiteHeader({ searchItems }: { searchItems: SearchItem[] }) {
  const [openMega, setOpenMega] = useState<MegaKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [term, setTerm] = useState("");
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  const closeAll = useCallback(() => {
    setOpenMega(null);
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    closeAll();
    setSearchOpen(false);
  }, [pathname, closeAll]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === "Escape") {
        setSearchOpen(false);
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
    document.body.style.overflow = mobileOpen || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen, searchOpen]);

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

  const filtered = useMemo(() => {
    const needle = term.trim().toLowerCase();
    if (!needle) return searchItems;
    return searchItems.filter((item) =>
      `${item.label} ${item.description} ${item.group}`.toLowerCase().includes(needle)
    );
  }, [term, searchItems]);

  function go(href: string) {
    setSearchOpen(false);
    setTerm("");
    closeAll();
    router.push(href);
  }

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  const layananActive = ["/layanan", "/aplikasi"].some((href) => pathname.startsWith(href));
  const perusahaanActive = ["/tentang", "/faq", "/kontak", "/proses"].some((href) =>
    pathname.startsWith(href)
  );

  return (
    <div data-nav-root className="relative z-50">
      <div className="h-[3px] bg-[linear-gradient(90deg,var(--accent),var(--accent-2),var(--accent-3))]" />

      <div className="relative overflow-hidden bg-[#0a0a0a] text-[#f5f5f5]">
        <div className="pointer-events-none absolute -right-24 top-1/2 h-40 w-80 -translate-y-1/2 rounded-full bg-white opacity-10 blur-3xl" />
        <div className="container-x flex h-9 items-center justify-between gap-4 font-mono text-[10.5px] tracking-[0.02em]">
          <p className="flex min-w-0 items-center gap-2.5">
            <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold tracking-[0.08em]">
              <i className="size-1.5 animate-pulse-dot rounded-full bg-[var(--accent-3)]" />
              GRATIS
            </span>
            <span className="truncate opacity-80">
              Konsultasi awal tanpa komitmen.
            </span>
          </p>
          <Link
            href="/kontak"
            className="group hidden flex-none items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-white/80 hover:text-white sm:inline-flex"
          >
            Mulai sekarang
            <Icon name="arrow" size={13} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
          scrolled || openMega
            ? "border-line bg-surface/85 backdrop-blur-xl"
            : "border-transparent bg-surface/60 backdrop-blur-md"
        }`}
        onMouseLeave={scheduleClose}
      >
        <div className="container-x flex h-[70px] items-center justify-between gap-4">
          <Link href="/" className="group flex flex-none items-center gap-2.5" aria-label="GrowTech — Beranda">
            <span className="grid size-9 place-items-center rounded-[11px] bg-signal text-[#0a0c05] shadow-[0_10px_24px_-12px_var(--glow)] transition-transform duration-300 group-hover:-rotate-6">
              G
            </span>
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
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-mono text-[12px] font-medium tracking-[0.01em] transition-colors ${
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
              className={`rounded-full px-3.5 py-2 font-mono text-[12px] font-medium tracking-[0.01em] transition-colors ${
                isActive("/harga") ? "bg-soft text-ink" : "text-muted hover:bg-soft hover:text-ink"
              }`}
            >
              Harga
            </Link>

            <Link
              href="/blog"
              onMouseEnter={scheduleClose}
              className={`rounded-full px-3.5 py-2 font-mono text-[12px] font-medium tracking-[0.01em] transition-colors ${
                isActive("/blog") ? "bg-soft text-ink" : "text-muted hover:bg-soft hover:text-ink"
              }`}
            >
              Blog
            </Link>

            <button
              type="button"
              onClick={() => toggleMega("perusahaan")}
              onMouseEnter={() => hoverMega("perusahaan")}
              aria-expanded={openMega === "perusahaan"}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-mono text-[12px] font-medium tracking-[0.01em] transition-colors ${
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
              onClick={() => setSearchOpen(true)}
              className="hidden h-10 items-center gap-2 rounded-full border border-line bg-soft/70 px-3 font-mono text-faint transition-colors hover:border-strong hover:text-ink md:flex"
              aria-label="Cari di halaman"
            >
              <Icon name="search" size={15} />
              <span className="text-[11px] uppercase tracking-[0.06em]">Cari</span>
              <kbd className="ml-1 rounded border border-strong bg-surface px-1.5 py-0.5 font-mono text-[9.5px] text-faint">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Ganti tema"
              className="grid size-10 place-items-center rounded-full border border-line bg-soft/70 text-muted transition-colors hover:border-strong hover:text-ink"
            >
              <Icon name="sun" size={17} className="dark:hidden" />
              <Icon name="moon" size={17} className="hidden dark:block" />
            </button>

            <Link href="/kontak" className="btn btn-sm hidden sm:inline-flex">
              Konsultasi
              <Icon name="arrow" size={15} />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Buka menu"
              aria-expanded={mobileOpen}
              className="grid size-10 place-items-center rounded-full border border-line bg-soft/70 text-ink lg:hidden"
            >
              <Icon name="menu" size={18} />
            </button>
          </div>
        </div>

        {openMega && (
          <div
            className="animate-drop absolute inset-x-0 top-full hidden border-b border-line bg-surface/95 shadow-[0_40px_80px_-50px_rgba(0,0,0,0.45)] backdrop-blur-xl lg:block"
            onMouseEnter={() => {
              if (closeTimer.current) clearTimeout(closeTimer.current);
            }}
            onMouseLeave={scheduleClose}
          >
            <div className="container-x py-6">
              <div className="grid gap-6 rounded-3xl border border-line bg-card p-6 shadow-[0_30px_60px_-40px_rgba(9,11,20,0.35)] lg:grid-cols-[1.35fr_1.35fr_0.9fr]">
                {megaMenus[openMega].map((column) => (
                  <div key={column.heading}>
                    <h4 className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-faint">
                      {column.heading}
                    </h4>
                    <div className="grid gap-1">
                      {column.items.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={closeAll}
                          className="group flex items-start gap-3.5 rounded-2xl px-3 py-2.5 transition-colors hover:bg-soft"
                        >
                          <span className="icon-tile !size-10 !rounded-xl">
                            <Icon name={item.icon} size={17} />
                          </span>
                          <span className="min-w-0">
                            <b className="block text-[14px] font-semibold leading-snug">{item.label}</b>
                            <small className="mt-0.5 block text-[12.5px] leading-snug text-faint">
                              {item.description}
                            </small>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}

                <Link
                  href="/kontak"
                  onClick={closeAll}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-[linear-gradient(150deg,#141414,#2a2a2a_60%,#0b0b0b)] p-6 text-white"
                >
                  <div className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-signal opacity-20 blur-2xl" />
                  <div className="relative">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.1em]">
                      <i className="size-1.5 animate-pulse-dot rounded-full bg-signal" />
                      TERSEDIA
                    </span>
                    <h4 className="mt-4 text-[18px] font-bold leading-snug">
                      Punya ide? Mari kita rancang bersama.
                    </h4>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-white/60">
                      Konsultasi 30 menit gratis untuk memetakan kebutuhan dan estimasi.
                    </p>
                  </div>
                  <span className="relative mt-5 inline-flex items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em]">
                    Jadwalkan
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
          <div
            className="absolute inset-0 bg-[#0a0a0a]/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="animate-drop absolute inset-x-0 top-0 max-h-[100svh] overflow-y-auto border-b border-line bg-surface p-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <Link href="/" onClick={closeAll} className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-[11px] bg-signal text-[#0a0c05]">
                  G
                </span>
                <span className="text-[18px] font-extrabold tracking-[-0.045em]">GrowTech.</span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Tutup menu"
                className="grid size-10 place-items-center rounded-full border border-line bg-soft"
              >
                <Icon name="x" size={18} />
              </button>
            </div>

            <nav className="mt-6 grid" aria-label="Menu mobile">
              {mobileLinks.map(([label, href], index) => (
                <Link
                  key={href}
                  href={href}
                  onClick={closeAll}
                  className="group flex items-center justify-between border-b border-line py-3.5"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] font-medium tabular-nums text-faint">
                      0{index + 1}
                    </span>
                    <span className="text-[22px] font-bold tracking-[-0.03em]">{label}</span>
                  </span>
                  <Icon
                    name="arrow"
                    size={18}
                    className="text-faint transition-transform group-hover:translate-x-1"
                  />
                </Link>
              ))}
            </nav>

            <div className="mt-6 grid gap-3">
              <Link href="/kontak" onClick={closeAll} className="btn w-full">
                <Icon name="chat" size={17} />
                Konsultasi Gratis
              </Link>
              <a href="mailto:halo@growtech.id" className="text-center font-mono text-[11px] text-muted">
                halo@growtech.id
              </a>
            </div>
          </div>
        </div>
      )}

      {searchOpen && (
        <div
          className="fixed inset-0 z-[120] flex items-start justify-center bg-[#0a0a0a]/50 p-4 pt-[12vh] backdrop-blur-md"
          onClick={() => setSearchOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Pencarian"
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-line px-5">
              <Icon name="search" size={18} className="text-faint" />
              <input
                autoFocus
                value={term}
                onChange={(event) => setTerm(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && filtered[0]) go(filtered[0].href);
                }}
                placeholder="Cari layanan, artikel, atau halaman..."
                className="h-14 flex-1 bg-transparent font-mono text-[13px] outline-none placeholder:text-faint"
                aria-label="Kata kunci pencarian"
              />
              <kbd className="rounded-md border border-strong px-1.5 py-0.5 text-[10px] text-faint">ESC</kbd>
            </div>
            <ul className="max-h-[50vh] overflow-auto p-2">
              {filtered.length === 0 && (
                <li className="px-3 py-6 text-center text-sm text-faint">
                  Tidak ada hasil untuk “{term}”.
                </li>
              )}
              {filtered.map((item, index) => (
                <li key={`${item.href}-${item.label}`}>
                  <button
                    type="button"
                    onClick={() => go(item.href)}
                    className="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors hover:bg-soft"
                  >
                    <span className="grid size-9 flex-none place-items-center rounded-xl border border-line bg-soft text-faint">
                      <Icon name={item.group === "Artikel" ? "pen" : "arrow-ur"} size={15} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">{item.label}</span>
                      <span className="block truncate text-xs text-faint">{item.description}</span>
                    </span>
                    <span className="flex-none font-mono text-[9px] uppercase tracking-[0.1em] text-faint">
                      {item.group}
                    </span>
                    {index === 0 && (
                      <kbd className="hidden flex-none rounded border border-strong px-1.5 text-[10px] text-faint sm:block">
                        ↵
                      </kbd>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
