"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/admin", label: "Ringkasan", exact: true },
  { href: "/admin/posts", label: "Artikel" },
  { href: "/admin/services", label: "Layanan" },
  { href: "/admin/plans", label: "Paket harga" },
  { href: "/admin/projects", label: "Portofolio" },
  { href: "/admin/careers", label: "Karir" },
  { href: "/admin/faqs", label: "FAQ" },
  { href: "/admin/leads", label: "Pesan masuk" },
  { href: "/admin/partners", label: "Pendaftar partner" },
  { href: "/admin/change-password", label: "Ubah password" },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigasi admin"
      className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
    >
      {items.map((item) => {
        const active = item.exact
          ? pathname === item.href
          : pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`admin-nav-link ${active ? "admin-nav-link-active" : ""}`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
