import type { Metadata } from "next";
import Link from "next/link";
import { FaqSection } from "@/components/FaqSection";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { Pricing } from "@/components/Pricing";
import { getFaqs, getPlans } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Paket & Harga",
  description:
    "Paket Landing Page, Company Profile, Sistem Internal, dan Custom. Harga estimasi awal dengan penawaran tertulis.",
};

export default async function HargaPage() {
  const [plans, faqs] = await Promise.all([getPlans("project"), getFaqs()]);

  return (
    <main>
      <PageHero
        eyebrow="Paket & Harga"
        title={
          <>
            Harga estimasi, <span className="text-accent">rincian jelas</span>.
          </>
        }
        description="Pilih paket yang paling dekat dengan kebutuhan Anda. Setiap paket bisa disesuaikan setelah diskusi, dan penawaran tertulis dikirim sebelum proyek dimulai."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Harga" }]}
        actions={
          <>
            <Link href="/kontak" className="btn group">
              Konsultasi gratis
              <Icon name="arrow" size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/maintenance" className="btn btn-ghost">
              Paket maintenance
            </Link>
          </>
        }
        meta={["Konsultasi gratis", "Pembayaran bertahap", "Penawaran tertulis"]}
      />

      <Pricing plans={plans} showIntro={false} />

      <section className="section-y">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">Sebelum Mulai</p>
            <h2 className="mt-4 text-[clamp(26px,3.2vw,40px)] font-extrabold leading-[1.1] tracking-[-0.04em]">
              Hal yang perlu diketahui soal biaya.
            </h2>
            <p className="mt-4 max-w-[44ch] text-[15.5px] leading-[1.75] text-muted">
              Setiap proyek berbeda. Ruang lingkup, asumsi, dan biaya tahunan selalu
              ditulis terpisah supaya mudah dibandingkan.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Domain & hosting", "Ditagih terpisah mengikuti penyedia dan kebutuhan trafik."],
              ["Revisi desain", "Jumlah revisi ditulis di penawaran, tidak dihitung per jam."],
              ["Pemeliharaan", "Paket bulanan opsional untuk backup, update, dan pengecekan."],
              ["Konten", "Kami bisa bantu tulis konten dan foto produk bila diperlukan."],
            ].map(([title, description], index) => (
              <article
                key={title}
                className="reveal card card-hover p-5"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <h3 className="text-[15px] font-bold tracking-[-0.02em]">{title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.65] text-muted">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs.slice(0, 5)} />
    </main>
  );
}
