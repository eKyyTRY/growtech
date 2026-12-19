import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { Process } from "@/components/Process";

export const metadata: Metadata = {
  title: "Proses Kerja",
  description:
    "Empat tahap kerja GrowTech: discovery, desain, pengembangan, lalu rilis dan perawatan.",
};

const principles = [
  ["Demo berkala", "Anda melihat progres setiap minggu, bukan hanya di akhir proyek."],
  ["Komunikasi jelas", "Satu titik kontak, laporan ringkas, dan keputusan tercatat."],
  ["Serah terima rapi", "Dokumentasi, akses, dan pelatihan tim sebelum proyek ditutup."],
];

export default function ProsesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Proses Kerja"
        title={
          <>
            Transparan di setiap tahap, <span className="grad-text">tanpa kejutan</span> di
            akhir.
          </>
        }
        description="Empat tahap yang kami jalankan untuk setiap proyek. Anda tahu apa yang sedang dikerjakan, apa yang berikutnya, dan kapan bisa dilihat hasilnya."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Proses" }]}
        actions={
          <>
            <Link href="/kontak" className="btn group">
              Mulai Proyek
              <Icon name="arrow" size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/harga" className="btn btn-ghost">
              Lihat Estimasi Biaya
            </Link>
          </>
        }
        meta={["Ruang lingkup tertulis", "Demo mingguan", "Garansi perbaikan"]}
      />

      <Process showIntro={false} />

      <section className="pb-4">
        <div className="container-x">
          <div className="grid gap-4 md:grid-cols-3">
            {principles.map(([title, description], index) => (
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

      <CtaBand />
    </main>
  );
}
