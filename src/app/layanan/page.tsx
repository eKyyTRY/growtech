import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { getServices } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Layanan",
  description:
    "Pengembangan website, aplikasi mobile, cloud, dan konsultasi teknologi untuk bisnis Anda.",
};

const deliverables = [
  ["Desain yang siap tumbuh", "Sistem komponen dan panduan brand agar halaman baru konsisten."],
  ["Kode yang mudah dirawat", "Struktur bersih, terdokumentasi, dan diserahkan sepenuhnya ke Anda."],
  ["Peluncuran tanpa drama", "Domain, SSL, email, analitik, dan pemantauan disiapkan sebelum rilis."],
];

export default async function LayananPage() {
  const services = await getServices();

  return (
    <main>
      <PageHero
        eyebrow="Layanan"
        title={
          <>
            Solusi digital lengkap, <span className="grad-text">satu tim</span> yang
            bertanggung jawab.
          </>
        }
        description="Mulai dari halaman profil perusahaan sampai sistem internal yang dipakai setiap hari. Kami bantu dari perencanaan, desain, pengembangan, hingga perawatan setelah rilis."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Layanan" }]}
        actions={
          <>
            <Link href="/kontak" className="btn group">
              Konsultasi Gratis
              <Icon name="arrow" size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/harga" className="btn btn-ghost">
              Lihat Paket &amp; Harga
            </Link>
          </>
        }
        meta={["Responsif di semua layar", "SEO-ready", "Serah terima kode"]}
      />

      <Services services={services} showIntro={false} />

      <section className="pb-4">
        <div className="container-x">
          <div className="grid gap-4 md:grid-cols-3">
            {deliverables.map(([title, description], index) => (
              <article
                key={title}
                className="reveal card card-hover p-6"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <span className="grid size-9 place-items-center rounded-full bg-accent-soft text-accent">
                  <Icon name="check" size={15} />
                </span>
                <h3 className="mt-4 text-[16px] font-bold tracking-[-0.02em]">{title}</h3>
                <p className="mt-2 text-[13.5px] leading-[1.65] text-muted">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Process />
      <CtaBand />
    </main>
  );
}
