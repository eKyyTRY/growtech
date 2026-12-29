import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { PageHero } from "@/components/PageHero";
import { getServices } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Konsultasi gratis untuk website, aplikasi, dan infrastruktur cloud. Hubungi GrowTech lewat formulir, email, atau WhatsApp.",
};

const afterSteps = [
  ["Kami balas", "Di hari kerja, kami konfirmasi kebutuhan dan jadwalkan diskusi."],
  ["Diskusi awal", "Kami petakan tujuan, ruang lingkup, dan batas anggaran bersama."],
  ["Penawaran tertulis", "Anda terima rincian pekerjaan, estimasi waktu, dan biaya."],
];

export default async function KontakPage() {
  const services = await getServices();

  return (
    <main>
      <PageHero
        eyebrow="Kontak"
        title={
          <>
            Ceritakan kebutuhan Anda, <span className="text-accent">kami bantu</span>{" "}
            tentukan langkahnya.
          </>
        }
        description="Ceritakan sedikit tentang bisnis dan kebutuhan Anda. Konsultasi awal gratis dan tanpa komitmen. Kami jelaskan dengan bahasa yang mudah dipahami."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Kontak" }]}
        meta={["Balasan di hari kerja", "Konsultasi gratis", "Penawaran tertulis"]}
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
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
