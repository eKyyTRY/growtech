import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { getCareers } from "@/lib/content";
import { breadcrumbJsonLd } from "@/lib/seo";
import { SITE, whatsappLinkFor } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Karir di GrowTech",
  description:
    "Lowongan kerja dan magang di GrowTech Innovation untuk developer, desainer, dan penulis konten yang suka bekerja rapi.",
  alternates: { canonical: "/karir" },
};

const values = [
  ["Komunikasi tertulis", "Keputusan dan progres dicatat supaya kerja tidak bergantung pada ingatan."],
  ["Kualitas di atas kecepatan semu", "Lebih baik selesai rapi dan teruji daripada cepat tapi rapuh."],
  ["Belajar sambil mengerjakan", "Umpan balik rutin dan ruang untuk mencoba hal baru dengan pendampingan."],
];

export default async function KarirPage() {
  const careers = await getCareers(true);

  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { label: "Beranda", href: "/" },
          { label: "Karir", href: "/karir" },
        ])}
      />
      <PageHero
        eyebrow="Karir"
        title={
          <>
            Bangun produk yang <span className="text-accent">benar-benar dipakai</span>.
          </>
        }
        description="Kami tim kecil yang mengerjakan website, aplikasi mobile, dan infrastruktur cloud untuk bisnis di Indonesia. Kalau Anda suka pekerjaan rapi dan komunikasi jelas, mari bicara."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Karir" }]}
        actions={
          <a
            href={`mailto:${SITE.email}?subject=${encodeURIComponent("Lamaran kerja GrowTech")}`}
            className="btn group"
          >
            <Icon name="mail" size={17} />
            Kirim lamaran via email
          </a>
        }
        meta={["Remote / Indonesia", "Komunikasi tertulis", "Umpan balik rutin"]}
      />

      <section className="section-y">
        <div className="container-x">
          <p className="eyebrow">Lowongan dibuka</p>
          <h2 className="mt-3 text-[clamp(26px,3.2vw,40px)] font-extrabold leading-[1.1] tracking-[-0.04em]">
            Posisi yang sedang kami cari.
          </h2>

          {careers.length === 0 ? (
            <div className="card mt-6 p-6 md:p-8">
              <h3 className="text-[17px] font-bold tracking-[-0.02em]">Belum ada lowongan aktif</h3>
              <p className="mt-2 max-w-[52ch] text-[14px] leading-[1.7] text-muted">
                Kami tetap senang menerima lamaran terbuka. Kirim portofolio dan ceritakan
                jenis pekerjaan yang Anda cari ke {SITE.email}.
              </p>
              <a href={`mailto:${SITE.email}`} className="btn btn-sm mt-4">
                <Icon name="mail" size={15} />
                Kirim lamaran terbuka
              </a>
            </div>
          ) : (
            <div className="mt-6 grid gap-4">
              {careers.map((career) => (
                <article key={career.id} className="card card-hover p-5 md:p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="chip border-accent/30 bg-accent-soft text-accent">{career.type}</span>
                    <span className="chip">{career.location}</span>
                  </div>
                  <h3 className="mt-3 text-[20px] font-bold tracking-[-0.025em]">
                    {career.title}
                  </h3>
                  <p className="mt-2 max-w-[64ch] text-[14px] leading-[1.65] text-muted">
                    {career.summary}
                  </p>
                  <Link
                    href={`/karir/${career.slug}`}
                    className="mt-4 inline-flex min-h-11 items-center gap-2 text-[13.5px] font-semibold text-accent hover:underline"
                  >
                    Lihat detail posisi
                    <Icon name="arrow" size={14} />
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-line bg-soft py-12 md:py-16">
        <div className="container-x">
          <p className="eyebrow">Cara kami bekerja</p>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {values.map(([title, description]) => (
              <article key={title} className="card p-5">
                <span className="grid size-9 place-items-center rounded-full bg-accent-soft text-accent">
                  <Icon name="check" size={15} />
                </span>
                <h3 className="mt-4 text-[15.5px] font-bold tracking-[-0.02em]">{title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.65] text-muted">{description}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-[13.5px] text-muted">
            Tidak menemukan posisi yang cocok?{" "}
            <a
              href={whatsappLinkFor({ page: "karir" })}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-accent hover:underline"
            >
              Tanya lewat WhatsApp
            </a>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
