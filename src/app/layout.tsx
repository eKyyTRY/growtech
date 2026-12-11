import type { Metadata } from "next";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getPosts } from "@/lib/content";
import type { SearchItem } from "@/lib/types";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "GrowTech Innovation — Jasa Pembuatan Website, Aplikasi & Cloud",
    template: "%s — GrowTech Innovation",
  },
  description:
    "GrowTech membantu bisnis tumbuh lewat website, aplikasi mobile, dan infrastruktur cloud yang cepat, rapi, dan siap berkembang.",
  metadataBase: new URL("https://growtech.id"),
  openGraph: {
    title: "GrowTech Innovation — Studio Digital untuk Bisnis yang Tumbuh",
    description:
      "Website, aplikasi mobile, dan infrastruktur cloud dalam satu tim yang berpengalaman.",
    type: "website",
    locale: "id_ID",
  },
};

const themeScript = `try{var t=localStorage.getItem("gt-theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.setAttribute("data-theme","dark")}catch(e){}`;

const staticItems: SearchItem[] = [
  { label: "Layanan Kami", description: "Website, aplikasi, cloud, dan konsultasi", href: "/layanan", group: "Halaman" },
  { label: "Aplikasi Mobile", description: "Alur, UI/UX, integrasi, dan rilis", href: "/aplikasi", group: "Halaman" },
  { label: "Proses Kerja", description: "Empat tahap dari ide sampai rilis", href: "/proses", group: "Halaman" },
  { label: "Paket & Harga", description: "Starter, Pro, Bisnis, dan Kustom", href: "/harga", group: "Halaman" },
  { label: "Tentang Kami", description: "Tim dan cara kami bekerja", href: "/tentang", group: "Halaman" },
  { label: "Artikel", description: "Semua tulisan GrowTech", href: "/blog", group: "Halaman" },
  { label: "FAQ", description: "Pertanyaan yang sering diajukan", href: "/faq", group: "Halaman" },
  { label: "Kontak", description: "Konsultasi gratis lewat WhatsApp atau email", href: "/kontak", group: "Halaman" },
];

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const posts = await getPosts();
  const searchItems: SearchItem[] = [
    ...staticItems,
    ...posts.map((post) => ({
      label: post.title,
      description: post.excerpt,
      href: `/blog/${post.slug}`,
      group: "Artikel",
    })),
  ];

  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-surface"
        >
          Lewati ke konten
        </a>
        <ScrollProgress />
        <SiteHeader searchItems={searchItems} />
        <div id="main">{children}</div>
        <SiteFooter />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
