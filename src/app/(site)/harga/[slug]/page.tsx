import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqSection } from "@/components/FaqSection";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { getFaqs, getPlan, getPlans } from "@/lib/content";
import { breadcrumbJsonLd, offerJsonLd } from "@/lib/seo";
import { SITE, whatsappLinkFor } from "@/lib/site";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const plan = await getPlan(slug);
  if (!plan) return { title: "Paket tidak ditemukan" };
  const description = `Paket ${plan.name}: ${plan.audience}. Estimasi biaya ${plan.price}${
    plan.price_note ? ` ${plan.price_note}` : ""
  }. Konsultasi gratis dan penawaran tertulis sebelum proyek dimulai.`;
  const path = `/harga/${plan.slug}`;
  return {
    title: `Paket ${plan.name}`,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `Paket ${plan.name} | GrowTech Innovation`,
      description,
      url: path,
      type: "website",
    },
  };
}

const steps = [
  ["Diskusi awal", "Kami pelajari kebutuhan, target, dan batas anggaran Anda."],
  ["Penawaran tertulis", "Ruang lingkup, jadwal, dan biaya dikirim tertulis sebelum mulai."],
  ["Pengerjaan bertahap", "Progres bisa dilihat berkala, revisi mengikuti kesepakatan."],
  ["Rilis & serah terima", "Akses, dokumentasi, dan panduan pemakaian diserahkan ke tim Anda."],
];

export default async function PlanDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const plan = await getPlan(slug);
  if (!plan) notFound();

  const isMaintenance = plan.category === "maintenance";
  const [siblings, faqs] = await Promise.all([getPlans(plan.category), getFaqs()]);
  const others = siblings.filter((item) => item.id !== plan.id).slice(0, 3);
  const waHref = whatsappLinkFor({ plan: plan.name });
  const crumbs = [
    { label: "Beranda", href: "/" },
    { label: isMaintenance ? "Maintenance" : "Harga", href: isMaintenance ? "/maintenance" : "/harga" },
    { label: plan.name, href: `/harga/${plan.slug}` },
  ];

  return (
    <main>
      <JsonLd
        data={[
          offerJsonLd(plan),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <PageHero
        eyebrow={isMaintenance ? "Paket Maintenance" : "Paket & Harga"}
        title={
          <>
            {plan.name}, <span className="text-accent">rincian jelas</span> sejak awal.
          </>
        }
        description={`${plan.audience}. Harga di bawah adalah estimasi awal; penawaran resmi dikirim tertulis setelah diskusi kebutuhan.`}
        crumbs={crumbs.map(({ label, href }) => (href === `/harga/${plan.slug}` ? { label } : { label, href }))}
        actions={
          <>
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn group">
              <Icon name="whatsapp" size={17} />
              Tanya paket ini
            </a>
            <Link href="/kontak" className="btn btn-ghost">
              Isi formulir kontak
            </Link>
            {SITE.consultationUrl && (
              <a
                href={SITE.consultationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-[13.5px] font-semibold text-accent hover:underline"
              >
                Jadwalkan konsultasi daring
                <Icon name="arrow" size={14} />
              </a>
            )}
          </>
        }
        meta={["Konsultasi gratis", "Penawaran tertulis", "Pembayaran bertahap"]}
      />

      <section className="section-y">
        <div className="container-x grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div>
            <p className="eyebrow">Yang termasuk</p>
            <h2 className="mt-3 text-[clamp(25px,3vw,38px)] font-extrabold leading-[1.1] tracking-[-0.035em]">
              Isi paket {plan.name}
            </h2>
            <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.7] text-muted">
              Daftar di bawah adalah cakupan dasar paket. Bagian yang perlu disesuaikan
              akan dibahas di penawaran.
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 rounded-xl border border-line bg-card p-4">
                  <span className="mt-0.5 grid size-6 flex-none place-items-center rounded-full bg-accent-soft text-accent">
                    <Icon name="check" size={13} />
                  </span>
                  <span className="text-[14px] leading-[1.55] text-ink">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border border-line bg-soft p-5 md:p-6">
              <h3 className="flex items-center gap-2 text-[15px] font-bold">
                <Icon name="shield" size={17} className="text-accent" />
                Catatan biaya
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.7] text-muted">
                {isMaintenance
                  ? "Biaya di atas untuk jasa pemeliharaan rutin. Biaya server, domain, atau layanan pihak ketiga ditagih terpisah sesuai pemakaian. Ruang lingkup dan masa kerja ditulis di perjanjian."
                  : "Biaya di atas adalah estimasi awal jasa pengerjaan. Domain, hosting, dan layanan pihak ketiga ditulis terpisah di penawaran. Jumlah revisi dan masa garansi disepakati sebelum proyek dimulai."}
              </p>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-[26px] border border-accent bg-accent text-accent-fg shadow-[0_32px_70px_-38px_rgba(0,0,0,0.65)]">
              <div className="p-6 md:p-7">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-accent-fg/70">
                  {isMaintenance ? "Biaya bulanan" : "Estimasi proyek"}
                </p>
                <p className="mt-2 text-[clamp(28px,3.4vw,38px)] font-extrabold leading-[1.05] tracking-[-0.04em] tabular-nums">
                  {plan.price}
                </p>
                {plan.price_note && (
                  <p className="mt-1 text-[13px] text-accent-fg/75">{plan.price_note}</p>
                )}
                <p className="mt-4 text-[13.5px] leading-[1.65] text-accent-fg/80">
                  Paket ini {plan.audience.toLowerCase()}.
                </p>
                <div className="mt-5 grid gap-2.5">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent-fg px-4 text-[13.5px] font-semibold text-accent transition-colors hover:bg-accent-fg/90"
                  >
                    <Icon name="whatsapp" size={17} />
                    Konsultasi via WhatsApp
                  </a>
                  <Link
                    href="/kontak"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-accent-fg/20 bg-accent-fg/10 px-4 text-[13.5px] font-semibold text-accent-fg transition-colors hover:bg-accent-fg/15"
                  >
                    Kirim kebutuhan lewat formulir
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-y border-line bg-card py-12 md:py-16">
        <div className="container-x">
          <p className="eyebrow">Cara mulai</p>
          <h2 className="mt-3 max-w-[620px] text-[clamp(25px,3vw,38px)] font-extrabold leading-[1.1] tracking-[-0.035em]">
            Empat langkah dari diskusi sampai serah terima.
          </h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, description], index) => (
              <li key={title} className="rounded-2xl border border-line bg-page p-5">
                <span className="text-[12px] font-semibold tabular-nums tracking-[0.12em] text-faint">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-[15.5px] font-bold tracking-[-0.02em]">{title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.65] text-muted">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {others.length > 0 && (
        <section className="py-12 md:py-16">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="eyebrow">{isMaintenance ? "Paket maintenance lain" : "Paket lain"}</p>
                <h2 className="mt-2 text-[22px] font-extrabold tracking-[-0.03em]">
                  Bandingkan dengan paket lain
                </h2>
              </div>
              <Link
                href={isMaintenance ? "/maintenance" : "/harga"}
                className="inline-flex min-h-11 items-center gap-2 text-[13.5px] font-semibold text-accent hover:underline"
              >
                Lihat semua paket
                <Icon name="arrow" size={14} />
              </Link>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {others.map((item) => (
                <Link
                  key={item.id}
                  href={`/harga/${item.slug}`}
                  className="card card-hover flex flex-col p-5"
                >
                  <h3 className="text-[16px] font-bold tracking-[-0.02em]">{item.name}</h3>
                  <p className="mt-1 text-[13px] leading-[1.55] text-muted">{item.audience}</p>
                  <p className="mt-3 text-[18px] font-extrabold tracking-[-0.03em] tabular-nums">
                    {item.price}
                    {item.price_note && (
                      <span className="ml-1 text-[12px] font-medium text-faint">{item.price_note}</span>
                    )}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent">
                    Lihat rincian
                    <Icon name="arrow" size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <FaqSection faqs={faqs.slice(0, 5)} />
    </main>
  );
}
