import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getPosts } from "@/lib/content";
import type { SearchItem } from "@/lib/types";

const staticItems: SearchItem[] = [
  { label: "Layanan Kami", description: "Website, aplikasi, cloud, dan konsultasi", href: "/layanan", group: "Halaman" },
  { label: "Aplikasi Mobile", description: "Alur, UI/UX, integrasi, dan rilis", href: "/aplikasi", group: "Halaman" },
  { label: "Proses Kerja", description: "Empat tahap dari ide sampai rilis", href: "/proses", group: "Halaman" },
  { label: "Paket & Harga", description: "Starter, Pro, Bisnis, dan Kustom", href: "/harga", group: "Halaman" },
  { label: "Tentang Kami", description: "Tim dan cara kami bekerja", href: "/tentang", group: "Halaman" },
  { label: "Artikel", description: "Semua tulisan GrowTech", href: "/blog", group: "Halaman" },
  { label: "FAQ", description: "Pertanyaan yang sering diajukan", href: "/faq", group: "Halaman" },
  { label: "Kontak", description: "Konsultasi gratis lewat WhatsApp atau email", href: "/kontak", group: "Halaman" },
  { label: "Video Company Profile", description: "Naskah, produksi, dan motion graphics", href: "/video", group: "Halaman" },
];

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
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
    <div className="site-shell">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-xl focus:bg-ink focus:px-5 focus:text-sm focus:font-semibold focus:text-surface"
      >
        Lewati ke konten
      </a>
      <ScrollProgress />
      <SiteHeader searchItems={searchItems} />
      <div id="main">{children}</div>
      <SiteFooter />
      <FloatingWhatsApp />
    </div>
  );
}
