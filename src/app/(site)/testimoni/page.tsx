import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Testimoni & Klien",
  description:
    "Cerita klien dan bisnis yang sudah bekerja sama dengan GrowTech Innovation.",
};

const testimonials = [
  {
    quote:
      "Awalnya cuma mau bikin landing page buat promo, tapi tim GrowTech ikut bantu rapihin alur order. Sekarang pesanan masuknya lebih rapi dan admin nggak perlu catat manual lagi.",
    name: "Rizky Pratama",
    role: "Owner Kopi Senja",
    initials: "RP",
  },
  {
    quote:
      "Dashboard internal kami jadi tepat waktu, dan yang paling ngebantu tuh laporan progres tiap minggu yang jelas. Pas serah terima, dokumentasinya juga lengkap banget.",
    name: "Dinda Maharani",
    role: "Manajer Operasional Aruna Studio",
    initials: "DM",
  },
  {
    quote:
      "Domain, server, sampai aplikasi diurus satu tim, jadi nggak ribet pindah-pindah vendor. Komunikasinya cepet dan kalau ada yang perlu dibenerin langsung ditangani.",
    name: "Bagas Nugroho",
    role: "Pendiri Nara Jasa",
    initials: "BN",
  },
];

const clients = [
  {
    name: "PantauDuit",
    logo: "/products/pantauduit-logo.png",
    logoClass: "h-11 w-auto",
    href: "https://pantauduit.web.id",
  },
  {
    name: "KZStore",
    logo: "/products/kzstore-logo.png",
    logoClass: "h-8 w-auto dark:invert",
    href: "https://kzstoreid.com",
  },
  {
    name: "PosyanduOne",
    logo: "/products/posyanduone-logo.png",
    logoClass: "h-12 w-auto",
    href: "https://posyanduone.web.id",
  },
];

export default function TestimoniPage() {
  return (
    <main>
      <PageHero
        eyebrow="Testimoni & Klien"
        title={
          <>
            Cerita dari klien dan <span className="text-accent">bisnis</span> kami.
          </>
        }
        description="Cerita langsung dari pemilik bisnis dan tim yang sudah pakai jasa GrowTech, dari bikin landing page sampai rawat sistem internal."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Testimoni & Klien" }]}
        actions={
          <Link href="/kontak" className="btn group">
            Jadi klien berikutnya
            <Icon name="arrow" size={17} className="transition-transform group-hover:translate-x-1" />
          </Link>
        }
        meta={["Klien bisnis lokal", "Dengan izin klien", "Diperbarui berkala"]}
      />

      <section id="testimoni" className="section-y scroll-mt-28 pt-10 md:pt-12">
        <div className="container-x">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-[620px]">
              <p className="eyebrow">Testimoni</p>
              <h2 className="mt-3 text-[clamp(24px,3vw,34px)] font-extrabold leading-[1.15] tracking-[-0.03em]">
                Apa kata mereka yang sudah bekerja sama.
              </h2>
            </div>
            <span className="inline-flex flex-none items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-[12px] font-semibold text-muted">
              <span className="size-1.5 rounded-full bg-accent" />
              Ulasan klien
            </span>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {testimonials.map((item, index) => (
              <figure
                key={item.name}
                className="reveal group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-card p-6 transition-[border-color,box-shadow,transform] duration-300 hover:border-strong hover:shadow-[0_26px_60px_-34px_rgba(0,0,0,0.4)] motion-safe:hover:-translate-y-1"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
                />
                <div className="flex items-center justify-between gap-3">
                  <span className="grid size-9 place-items-center rounded-full bg-accent-soft text-accent">
                    <Icon name="chat" size={15} />
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-serif text-[44px] leading-none text-line"
                  >
                    &rdquo;
                  </span>
                </div>
                <blockquote className="mt-3 flex-1 text-[14.5px] leading-[1.75] text-ink/85">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                  <span
                    aria-hidden="true"
                    className="grid size-10 flex-none place-items-center rounded-full border border-line bg-soft text-[13px] font-bold tracking-[-0.01em] text-ink"
                  >
                    {item.initials}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[14px] font-semibold tracking-[-0.01em]">
                      {item.name}
                    </span>
                    <span className="mt-0.5 block text-[12.5px] text-muted">{item.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="klien" className="scroll-mt-28 border-t border-line py-12 md:py-16">
        <h2 className="sr-only">Klien &amp; bisnis kami</h2>
        <div className="container-x">
          <div className="overflow-hidden rounded-2xl border border-line bg-card">
            <div className="flex flex-col md:flex-row md:items-stretch">
              <div className="flex flex-none items-center border-b border-line px-6 py-5 md:w-[300px] md:border-b-0 md:border-r md:px-8 md:py-0">
                <p className="text-[12px] font-semibold uppercase leading-[1.75] tracking-[0.14em] text-muted">
                  Dipercaya oleh
                  <br />
                  <span className="text-faint">Klien &amp; bisnis kami</span>
                </p>
              </div>

              <div className="trusted-marquee min-w-0 flex-1 overflow-hidden">
                <div className="trusted-track">
                  {[0, 1].map((copy) => (
                    <ul
                      key={copy}
                      className="trusted-group"
                      aria-hidden={copy === 1 ? "true" : undefined}
                    >
                      {[...clients, ...clients].map((client, index) => (
                        <li
                          key={`${copy}-${client.name}-${index}`}
                          className="flex h-[104px] w-[190px] flex-none items-center justify-center border-r border-line px-6 md:h-[132px] md:w-[250px]"
                        >
                          <a
                            href={client.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={client.name}
                            aria-hidden={copy === 1 ? "true" : undefined}
                            tabIndex={copy === 1 ? -1 : undefined}
                            className="flex items-center justify-center opacity-80 transition-opacity duration-300 hover:opacity-100"
                          >
                            <Image
                              src={client.logo}
                              alt={`Logo ${client.name}`}
                              width={160}
                              height={64}
                              className={`object-contain ${client.logoClass}`}
                            />
                          </a>
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
