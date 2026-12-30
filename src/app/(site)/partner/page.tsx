import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PartnerForm } from "@/components/PartnerForm";
import { breadcrumbJsonLd } from "@/lib/seo";
import { whatsappLinkFor } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Program Partner & Referral",
  description:
    "Program kemitraan GrowTech untuk agensi, freelancer, konsultan, dan komunitas yang ingin mereferensikan proyek website, aplikasi, dan cloud.",
  alternates: { canonical: "/partner" },
};

const partnerTypes = [
  ["Agensi & studio", "Anda punya klien yang butuh website atau aplikasi, dan ingin tim eksekusi tambahan."],
  ["Freelancer & konsultan", "Anda menemani klien di sisi strategi atau desain dan butuh partner teknis."],
  ["Komunitas & edukasi", "Anda rutin bertemu pemilik bisnis yang sedang mencari jasa digital."],
];

const steps = [
  ["Daftar", "Isi formulir dengan cerita singkat tentang jaringan dan kebutuhan klien Anda."],
  ["Diskusi singkat", "Kami kenalkan cara kerja dan pilihan kolaborasi yang cocok."],
  ["Referensikan klien", "Kirim nama calon klien atau biarkan mereka menyebut nama Anda."],
  ["Klien sepakat", "Kolaborasi resmi berjalan setelah penawaran proyek disetujui klien."],
  ["Komisi cair", "Komisi dibayarkan setelah klien melunasi tagihan sesuai kesepakatan tertulis."],
];

export default function PartnerPage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { label: "Beranda", href: "/" },
          { label: "Partner", href: "/partner" },
        ])}
      />
      <PageHero
        eyebrow="Partner"
        title={
          <>
            Tumbuh bersama, <span className="text-accent">saling menguntungkan</span>.
          </>
        }
        description="Punya jaringan bisnis atau klien yang sedang butuh website, aplikasi, atau infrastruktur cloud? Mari bekerja sama dengan skema yang jelas dan transparan."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Partner" }]}
        actions={
          <>
            <a href="#daftar" className="btn group">
              Daftar sebagai partner
              <Icon name="arrow" size={17} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={whatsappLinkFor({ page: "program partner" })}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <Icon name="whatsapp" size={17} />
              Tanya dulu
            </a>
          </>
        }
        meta={["Skema komisi tertulis", "Klien tetap milik Anda", "Komunikasi jelas"]}
      />

      <section className="section-y">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <div>
            <p className="eyebrow">Cocok untuk</p>
            <h2 className="mt-3 text-[clamp(26px,3.2vw,40px)] font-extrabold leading-[1.1] tracking-[-0.04em]">
              Siapa yang bisa bergabung.
            </h2>
            <div className="mt-6 grid gap-4">
              {partnerTypes.map(([title, description]) => (
                <article key={title} className="card p-5">
                  <h3 className="text-[16px] font-bold tracking-[-0.02em]">{title}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.65] text-muted">{description}</p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow">Cara kerja</p>
            <h2 className="mt-3 text-[clamp(26px,3.2vw,40px)] font-extrabold leading-[1.1] tracking-[-0.04em]">
              Alur kemitraan dari daftar sampai komisi.
            </h2>
            <ol className="mt-6 grid gap-3">
              {steps.map(([title, description], index) => (
                <li key={title} className="flex gap-4 rounded-2xl border border-line bg-card p-4 md:p-5">
                  <span className="grid size-9 flex-none place-items-center rounded-full bg-accent-soft text-[13px] font-bold text-accent">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-[15px] font-bold tracking-[-0.02em]">{title}</h3>
                    <p className="mt-1 text-[13.5px] leading-[1.65] text-muted">{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-soft py-12 md:py-16">
        <div className="container-x grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="eyebrow">Skema komisi</p>
            <h2 className="mt-3 text-[clamp(25px,3vw,36px)] font-extrabold leading-[1.1] tracking-[-0.035em]">
              Aturan yang kami tulis di depan.
            </h2>
            <ul className="mt-5 grid gap-2.5 text-[14px] leading-[1.65] text-muted">
              <li className="flex items-start gap-2.5">
                <Icon name="check" size={15} className="mt-1 flex-none text-accent" />
                Besaran komisi disepakati tertulis sebelum klien sepakat, mengikuti jenis dan nilai proyek.
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="check" size={15} className="mt-1 flex-none text-accent" />
                Komisi dibayarkan setelah pembayaran klien masuk, bukan di awal kontrak.
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="check" size={15} className="mt-1 flex-none text-accent" />
                Hubungan dengan klien tetap transparan; kami tidak memotong komunikasi Anda dengan klien.
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="check" size={15} className="mt-1 flex-none text-accent" />
                Proyek yang berasal dari klien lama Anda tidak otomatis menjadi referral, kecuali disepakati lain.
              </li>
            </ul>
            <p className="mt-4 text-[12.5px] leading-relaxed text-faint">
              Detail angka komisi, cara pembayaran, dan durasi atribusi dituangkan dalam
              kesepakatan partner sebelum proyek pertama berjalan.
            </p>
          </div>

          <div id="daftar" className="scroll-mt-28">
            <PartnerForm />
          </div>
        </div>
      </section>

      <section className="py-10 md:py-12">
        <div className="container-x flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="max-w-[52ch] text-[14px] leading-[1.7] text-muted">
            Ingin melihat contoh pekerjaan sebelum mengajak klien bekerja sama?
          </p>
          <Link
            href="/proyek"
            className="inline-flex min-h-11 items-center gap-2 text-[13.5px] font-semibold text-accent hover:underline"
          >
            Lihat portofolio proyek
            <Icon name="arrow" size={14} />
          </Link>
        </div>
      </section>
    </main>
  );
}
