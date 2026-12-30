import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqSection } from "@/components/FaqSection";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { getFaqs, getPlan, getPlans } from "@/lib/content";
import { breadcrumbJsonLd, offerJsonLd } from "@/lib/seo";
import { whatsappLinkFor } from "@/lib/site";
import { getSiteSettings } from "@/lib/settings";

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
  {
    icon: "chat",
    title: "Diskusi awal",
    description: "Kami pelajari kebutuhan, target, dan batas anggaran Anda.",
  },
  {
    icon: "file",
    title: "Penawaran tertulis",
    description: "Ruang lingkup, jadwal, dan biaya dikirim tertulis sebelum mulai.",
  },
  {
    icon: "code",
    title: "Pengerjaan bertahap",
    description: "Progres bisa dilihat berkala, revisi mengikuti kesepakatan.",
  },
  {
    icon: "rocket",
    title: "Rilis & serah terima",
    description: "Akses, dokumentasi, dan panduan pemakaian diserahkan ke tim Anda.",
  },
] as const;

const planIcons: Record<string, string> = {
  "landing-page": "rocket",
  "company-profile": "globe",
  "sistem-internal": "dashboard",
  custom: "layers",
  "maintenance-dasar": "shield",
  "maintenance-bisnis": "refresh",
  "maintenance-prioritas": "zap",
};

function Corners() {
  return (
    <>
      <span aria-hidden="true" className="spec-mark -left-[6px] -top-[6px]" />
      <span aria-hidden="true" className="spec-mark -right-[6px] -top-[6px]" />
      <span aria-hidden="true" className="spec-mark -bottom-[6px] -left-[6px]" />
      <span aria-hidden="true" className="spec-mark -bottom-[6px] -right-[6px]" />
    </>
  );
}

export default async function PlanDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [plan, settings] = await Promise.all([getPlan(slug), getSiteSettings()]);
  if (!plan) notFound();

  const isMaintenance = plan.category === "maintenance";
  const [siblings, faqs] = await Promise.all([getPlans(plan.category), getFaqs()]);
  const others = siblings.filter((item) => item.id !== plan.id).slice(0, 3);
  const waHref = whatsappLinkFor({ plan: plan.name }, settings.whatsapp);
  const icon = planIcons[plan.slug] ?? (isMaintenance ? "shield" : "layers");
  const crumbs = [
    { label: "Beranda", href: "/" },
    { label: isMaintenance ? "Maintenance" : "Harga", href: isMaintenance ? "/maintenance" : "/harga" },
    { label: plan.name, href: `/harga/${plan.slug}` },
  ];

  return (
    <main>
      <JsonLd data={[offerJsonLd(plan), breadcrumbJsonLd(crumbs)]} />
      <PageHero
        eyebrow={isMaintenance ? "Paket Maintenance" : "Paket & Harga"}
        title={
          <>
            {plan.name}, <span className="text-accent">rincian jelas</span> sejak awal.
          </>
        }
        description={`${plan.audience}. Harga di bawah adalah estimasi awal; penawaran resmi dikirim tertulis setelah diskusi kebutuhan.`}
        crumbs={crumbs.map(({ label, href }) =>
          href === `/harga/${plan.slug}` ? { label } : { label, href }
        )}
        actions={
          <>
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn group">
              <Icon name="whatsapp" size={17} />
              Tanya paket ini
            </a>
            <Link href="/kontak" className="btn btn-ghost">
              Isi formulir kontak
            </Link>
            {settings.consultationUrl && (
              <a
                href={settings.consultationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl px-2 text-[13.5px] font-semibold text-accent hover:underline"
              >
                Jadwalkan konsultasi daring
                <Icon name="arrow" size={14} />
              </a>
            )}
          </>
        }
        meta={["Konsultasi gratis", "Penawaran tertulis", "Pembayaran bertahap"]}
      />

      <section className="section-y relative overflow-hidden">
        <div aria-hidden="true" className="pattern-grid grid-fade-soft pointer-events-none absolute inset-0" />
        <div className="container-x relative">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-10 xl:gap-12">
            {/* Harga tampil lebih dulu di mobile supaya langsung terlihat */}
            <aside className="order-first lg:order-last lg:sticky lg:top-28 lg:self-start">
              <div className="relative overflow-hidden rounded-[26px] border border-accent bg-accent p-5 text-accent-fg shadow-[0_32px_70px_-38px_rgba(0,0,0,0.65)] sm:p-6 md:p-7">
                <div
                  aria-hidden="true"
                  className="pattern-dots pointer-events-none absolute inset-0 opacity-[0.14] invert"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-20 size-48 rounded-full bg-accent-fg/10 blur-2xl"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-0 h-px bg-accent-fg/50"
                />

                <div className="relative flex items-center justify-between gap-3">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-accent-fg/70">
                    {isMaintenance ? "Biaya bulanan" : "Estimasi proyek"}
                  </p>
                  <span className="grid size-10 flex-none place-items-center rounded-2xl border border-accent-fg/15 bg-accent-fg/10 text-accent-fg">
                    <Icon name={icon} size={18} />
                  </span>
                </div>

                <p className="relative mt-2 text-[clamp(30px,4vw,40px)] font-extrabold leading-[1.04] tracking-[-0.04em] tabular-nums">
                  {plan.price}
                </p>
                {plan.price_note && (
                  <p className="relative mt-1.5 text-[13px] font-medium text-accent-fg/75">
                    {plan.price_note}
                  </p>
                )}
                <p className="relative mt-4 text-[13.5px] leading-[1.65] text-accent-fg/80">
                  Paket ini {plan.audience.toLowerCase()}.
                </p>

                <ul className="relative mt-5 grid gap-2 border-t border-dashed border-accent-fg/20 pt-4 text-[13px] text-accent-fg/85">
                  {["Ruang lingkup tertulis di penawaran", "Pembayaran mengikuti tahap pekerjaan", "Bisa didiskusikan sebelum sepakat"].map(
                    (item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-0.5 grid size-4 flex-none place-items-center rounded-full bg-accent-fg/15">
                          <Icon name="check" size={10} />
                        </span>
                        {item}
                      </li>
                    )
                  )}
                </ul>

                <div className="relative mt-5 grid gap-2.5">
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

              <div className="mt-3 flex items-start gap-2.5 rounded-2xl border border-line bg-card p-4 text-[12.5px] leading-[1.6] text-muted">
                <Icon name="life" size={16} className="mt-0.5 flex-none text-accent" />
                <span>
                  Belum yakin paket ini cocok? Ceritakan kebutuhan Anda, kami bantu
                  pilih atau sesuaikan cakupannya.
                </span>
              </div>
            </aside>

            <div className="order-last lg:order-first">
              <p className="eyebrow">Yang termasuk</p>
              <h2 className="mt-3 text-[clamp(25px,3vw,38px)] font-extrabold leading-[1.1] tracking-[-0.035em]">
                Isi paket {plan.name}
              </h2>
              <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.7] text-muted">
                Daftar di bawah adalah cakupan dasar paket. Bagian yang perlu
                disesuaikan akan dibahas di penawaran.
              </p>

              <div className="relative mt-6 border-l border-t border-line">
                <Corners />
                <ul className="grid sm:grid-cols-2">
                  {plan.features.map((feature, index) => (
                    <li
                      key={feature}
                      className="group relative flex items-start gap-3 border-b border-r border-line p-4 transition-colors hover:bg-soft/70 md:p-5"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
                      />
                      <span className="grid size-7 flex-none place-items-center rounded-lg bg-accent-soft text-accent transition-colors group-hover:bg-accent group-hover:text-accent-fg">
                        <Icon name="check" size={13} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[12px] font-semibold tabular-nums tracking-[0.12em] text-faint">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="mt-0.5 block text-[14px] leading-[1.55] text-ink">
                          {feature}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-line bg-soft p-4 md:p-5">
                <span className="grid size-9 flex-none place-items-center rounded-xl bg-card text-accent">
                  <Icon name="shield" size={17} />
                </span>
                <div>
                  <h3 className="text-[14px] font-bold tracking-[-0.015em]">Catatan biaya</h3>
                  <p className="mt-1.5 text-[13px] leading-[1.7] text-muted">
                    {isMaintenance
                      ? "Biaya di atas untuk jasa pemeliharaan rutin. Biaya server, domain, atau layanan pihak ketiga ditagih terpisah sesuai pemakaian. Ruang lingkup dan masa kerja ditulis di perjanjian."
                      : "Biaya di atas adalah estimasi awal jasa pengerjaan. Domain, hosting, dan layanan pihak ketiga ditulis terpisah di penawaran. Jumlah revisi dan masa garansi disepakati sebelum proyek dimulai."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-line bg-card py-12 md:py-16">
        <div aria-hidden="true" className="pattern-grid grid-fade-soft pointer-events-none absolute inset-0" />
        <div className="container-x relative">
          <div className="max-w-[620px]">
            <p className="eyebrow">Cara mulai</p>
            <h2 className="mt-3 text-[clamp(25px,3vw,38px)] font-extrabold leading-[1.1] tracking-[-0.035em]">
              Empat langkah dari diskusi sampai serah terima.
            </h2>
          </div>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="group relative overflow-hidden rounded-2xl border border-line bg-page p-5 transition-colors hover:border-strong"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-1 -top-3 text-[64px] font-extrabold leading-none tracking-[-0.06em] text-line/60 transition-colors group-hover:text-accent-soft"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="relative grid size-9 place-items-center rounded-xl bg-accent-soft text-accent">
                  <Icon name={step.icon} size={17} />
                </span>
                <h3 className="relative mt-4 text-[15.5px] font-bold tracking-[-0.02em]">
                  {step.title}
                </h3>
                <p className="relative mt-1.5 text-[13.5px] leading-[1.65] text-muted">
                  {step.description}
                </p>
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
                <h2 className="mt-2 text-[22px] font-extrabold tracking-[-0.03em] md:text-[26px]">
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
                  className="group card card-hover flex flex-col p-5"
                >
                  <span className="pointer-events-none absolute inset-x-5 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[16px] font-bold tracking-[-0.02em]">{item.name}</h3>
                    <span className="grid size-8 flex-none place-items-center rounded-full border border-line text-muted transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg">
                      <Icon name="arrow" size={14} />
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-[1.55] text-muted">{item.audience}</p>
                  <p className="mt-4 border-t border-dashed border-line pt-3 text-[18px] font-extrabold tracking-[-0.03em] tabular-nums">
                    {item.price}
                    {item.price_note && (
                      <span className="ml-1 text-[12px] font-medium text-faint">{item.price_note}</span>
                    )}
                  </p>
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
