"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { servicePages } from "@/lib/service-pages";
import { Icon } from "./Icon";

export type DocsItem = { id: string; label: string };

function useActiveSection(items: DocsItem[]) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const key = items.map((item) => item.id).join(",");

  useEffect(() => {
    const elements = key
      .split(",")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-120px 0px -62% 0px", threshold: [0, 0.2, 1] }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [key]);

  return active;
}

const pageLinks = [
  ["Paket & Harga", "/harga"],
  ["Proses Kerja", "/proses"],
  ["FAQ", "/faq"],
  ["Kontak", "/kontak"],
] as const;

export function DocsSidebar({ items }: { items: DocsItem[] }) {
  const active = useActiveSection(items);
  const mobileNavRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const current = mobileNavRef.current?.querySelector<HTMLElement>('[data-active="true"]');
    current?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [active]);

  return (
    <>
      {/* Navigasi mobile */}
      <nav
        ref={mobileNavRef}
        aria-label="Bagian halaman"
        className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] xl:hidden [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            data-active={active === item.id ? "true" : undefined}
            aria-current={active === item.id ? "location" : undefined}
            className={`inline-flex min-h-11 flex-none items-center gap-2 rounded-full border px-3.5 text-[12.5px] font-medium transition-colors ${
              active === item.id
                ? "border-accent/40 bg-accent-soft text-accent"
                : "border-line bg-card text-muted hover:text-ink"
            }`}
          >
            <span
              className={`size-1.5 rounded-full ${active === item.id ? "bg-accent" : "bg-strong"}`}
            />
            {item.label}
          </a>
        ))}
      </nav>

      {/* Sidebar desktop */}
      <aside className="hidden xl:sticky xl:top-28 xl:block xl:self-start">
        <div className="rounded-2xl border border-line bg-card p-4">
          <p className="px-2 text-[12px] font-semibold text-faint">Tentang</p>
          <nav className="mt-2 grid gap-0.5" aria-label="Bagian halaman">
            {items.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`flex min-h-9 items-center gap-2.5 rounded-lg px-2.5 text-[13px] transition-colors ${
                  active === item.id
                    ? "bg-accent-soft font-semibold text-accent"
                    : "text-muted hover:bg-soft hover:text-ink"
                }`}
              >
                <span
                  className={`size-1.5 flex-none rounded-full ${
                    active === item.id ? "bg-accent" : "bg-strong"
                  }`}
                />
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-5 px-2">
          <p className="text-[12px] font-semibold text-faint">Layanan</p>
          <nav className="mt-2 grid gap-0.5" aria-label="Layanan">
            {servicePages.map((service) => (
              <Link
                key={service.slug}
                href={`/layanan/${service.slug}`}
                className="flex min-h-9 items-center gap-2.5 rounded-lg px-1 text-[13px] text-muted transition-colors hover:text-ink"
              >
                <Icon name={service.icon} size={14} className="flex-none text-accent" />
                <span className="truncate">{service.name}</span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-5 px-2">
          <p className="text-[12px] font-semibold text-faint">Halaman</p>
          <nav className="mt-2 grid gap-0.5" aria-label="Halaman lain">
            {pageLinks.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="flex min-h-9 items-center gap-2.5 rounded-lg px-1 text-[13px] text-muted transition-colors hover:text-ink"
              >
                <span className="size-1.5 flex-none rounded-full bg-strong" />
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
}

export function DocsToc({ items }: { items: DocsItem[] }) {
  const active = useActiveSection(items);

  return (
    <aside className="hidden xl:sticky xl:top-28 xl:block xl:self-start">
      <p className="text-[12px] font-semibold text-faint">Di halaman ini</p>
      <nav className="mt-3 grid gap-1 border-l border-line" aria-label="Daftar isi">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`-ml-px border-l py-1.5 pl-4 text-[13px] leading-snug transition-colors ${
              active === item.id
                ? "border-accent font-semibold text-accent"
                : "border-transparent text-muted hover:text-ink"
            }`}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <p className="mt-6 text-[12px] leading-relaxed text-faint">
        Terakhir diperbarui: Desember 2026
      </p>
    </aside>
  );
}
