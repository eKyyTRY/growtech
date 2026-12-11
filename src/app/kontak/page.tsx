import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { getServices } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Konsultasi gratis untuk website, aplikasi, dan infrastruktur cloud. Hubungi GrowTech lewat formulir, email, atau WhatsApp.",
};

const afterSteps = [
  ["Kami balas", "Dalam 1×24 jam kerja, kami konfirmasi kebutuhan dan jadwalkan diskusi."],
  ["Diskusi 30 menit", "Kita petakan tujuan, ruang lingkup, dan batasan anggaran bersama."],
  ["Penawaran tertulis", "Anda menerima rincian pekerjaan, estimasi waktu, dan biaya."],
];

export default async function KontakPage() {
  const services = await getServices();

  return (
    <main>
      <PageHero
        eyebrow="Kontak"
        title={
          <>
            Mari bicarakan <span className="grad-text">langkah berikutnya</span>.
          </>
        }
        description="Ceritakan sedikit tentang bisnis dan kebutuhan Anda. Konsultasi awal gratis, tanpa komitmen, dan tanpa jargon yang membingungkan."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Kontak" }]}
        meta={["Balasan 1×24 jam kerja", "Konsultasi gratis", "Penawaran tertulis"]}
      />

      <ContactSection services={services} showIntro={false} />

      <section className="pb-10">
        <div className="container-x">
          <div className="grid gap-4 md:grid-cols-3">
            {afterSteps.map(([title, description], index) => (
              <article
                key={title}
                className="reveal card card-hover p-6"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <div className="flex items-center gap-3">
                  <span className="grid size-8 place-items-center rounded-full bg-accent-soft text-[12px] font-bold text-accent">
                    {index + 1}
                  </span>
                  <h3 className="text-[15px] font-bold tracking-[-0.02em]">{title}</h3>
                </div>
                <p className="mt-3 text-[13.5px] leading-[1.65] text-muted">{description}</p>
                {index === 0 && (
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[11.5px] font-medium text-ink">
                    <Icon name="check" size={12} />
                    Biasanya lebih cepat
                  </span>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
