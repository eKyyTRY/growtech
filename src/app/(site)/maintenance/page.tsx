import type { Metadata } from "next";
import Link from "next/link";
import { FaqSection } from "@/components/FaqSection";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Pricing } from "@/components/Pricing";
import { getFaqs, getPlans } from "@/lib/content";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { SITE, whatsappLinkFor } from "@/lib/site";
import { getSiteSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Paket Maintenance Website & Aplikasi",
  description:
    "Paket pemeliharaan bulanan GrowTech: update keamanan, backup berkala, monitoring uptime, perbaikan bug, dan laporan kondisi sistem.",
  alternates: { canonical: "/maintenance" },
};

const included = [
  {
    icon: "shield",
    title: "Update keamanan",
    description:
      "Pembaruan dependensi dan patch keamanan dijadwalkan rutin, bukan menunggu masalah muncul.",
  },
  {
    icon: "refresh",
    title: "Backup berkala",
    description:
      "Data dan berkas dicadangkan sesuai jadwal paket, dengan uji pemulihan agar tidak sekadar ada.",
  },
  {
    icon: "dashboard",
    title: "Monitoring uptime",
    description:
      "Situs dipantau agar gangguan ketahuan lebih awal, lengkap dengan notifikasi ke tim.",
  },
  {
    icon: "wrench",
    title: "Perbaikan bug",
    description:
      "Bug dalam ruang lingkup aplikasi diperbaiki sesuai tingkat prioritas paket Anda.",
  },
  {
    icon: "file",
    title: "Laporan bulanan",
    description:
      "Ringkasan pekerjaan, kondisi sistem, dan rekomendasi perbaikan dikirim tiap bulan.",
  },
  {
    icon: "chat",
    title: "Kanal bantuan jelas",
    description:
      "Satu jalur komunikasi untuk permintaan dan pertanyaan, dengan batas respon sesuai paket.",
  },
];

const signs = [
  "Situs jarang diperbarui sejak rilis pertama",
  "Tidak ada yang mengecek backup secara berkala",
  "Pembaruan plugin atau dependensi tertunda lama",
  "Gangguan baru diketahui setelah pelanggan mengeluh",
  "Tim internal tidak punya waktu merawat server",
];

const maintenanceFaqs = [
  {
    question: "Apakah harus memakai paket maintenance setelah proyek selesai?",
    answer:
      "Tidak wajib. Paket ini opsional untuk bisnis yang ingin sistemnya dirawat tanpa merekrut tim teknis sendiri. Anda juga bisa memilih perawatan internal.",
  },
  {
    question: "Apakah paket maintenance mencakup penambahan fitur baru?",
    answer:
      "Pekerjaan rutin di paket mencakup perawatan dan perbaikan. Penambahan fitur atau halaman baru dihitung terpisah dengan penawaran sendiri agar cakupannya jelas.",
  },
  {
    question: "Bagaimana jika situs saya dibuat oleh tim lain?",
    answer:
      "Kami terima setelah pemeriksaan awal. Kami periksa kondisi kode, keamanan, dan akses yang tersedia, lalu menyampaikan temuan sebelum paket berjalan.",
  },
  {
    question: "Apakah biaya server dan domain termasuk?",
    answer:
      "Belum. Biaya server, domain, dan layanan pihak ketiga ditagih terpisah sesuai pemakaian atau dibayarkan langsung oleh Anda.",
  },
];

export default async function MaintenancePage() {
  const settings = await getSiteSettings();
  const [plans, faqs] = await Promise.all([getPlans("maintenance"), getFaqs()]);

  return (
    <main>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { label: "Beranda", href: "/" },
            { label: "Maintenance", href: "/maintenance" },
          ]),
          faqJsonLd(maintenanceFaqs),
        ]}
      />
      <PageHero
        eyebrow="Maintenance"
        title={
          <>
            Website tetap rapi, aman, dan <span className="text-accent">terpantau</span>.
          </>
        }
        description="Paket pemeliharaan bulanan untuk situs dan aplikasi yang sudah tayang. Kami urus pembaruan, backup, pemantauan, dan perbaikan rutin supaya tim Anda bisa fokus ke bisnis."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Maintenance" }]}
        actions={
          <>
            <a
              href={whatsappLinkFor({ page: "maintenance" }, settings.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn group"
            >
              <Icon name="whatsapp" size={17} />
              Tanya paket maintenance
            </a>
            <a href="#harga" className="btn btn-ghost">
              Lihat pilihan paket
            </a>
          </>
        }
        meta={[
          "Tanpa kontrak jangka panjang",
          "Laporan bulanan",
          "Bisa mulai dari situs yang sudah ada",
        ]}
      />

      <Pricing plans={plans} showIntro={false} />

      <section className="section-y relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pattern-grid grid-fade-soft pointer-events-none absolute inset-0"
        />
        <div className="container-x relative">
          <div className="max-w-[640px]">
            <p className="eyebrow">Isi perawatan</p>
            <h2 className="mt-3 text-[clamp(26px,3.2vw,40px)] font-extrabold leading-[1.1] tracking-[-0.04em] text-balance">
              Yang dikerjakan setiap bulan.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-muted">
              Detail intensitas tiap layanan mengikuti paket yang dipilih dan ditulis di
              perjanjian kerja sama.
            </p>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {included.map((item, index) => (
              <article
                key={item.title}
                className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-card p-5 transition-[border-color,box-shadow,transform] duration-300 hover:border-strong hover:shadow-[0_26px_60px_-34px_rgba(0,0,0,0.4)] motion-safe:hover:-translate-y-1 md:p-6"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
                />
                <div className="flex items-center justify-between gap-3">
                  <span className="grid size-10 flex-none place-items-center rounded-xl bg-accent-soft text-accent transition-colors group-hover:bg-accent group-hover:text-accent-fg">
                    <Icon name={item.icon} size={18} />
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[12px] font-semibold tabular-nums tracking-[0.14em] text-faint"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-4 text-[16.5px] font-bold leading-tight tracking-[-0.025em]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.65] text-muted">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-line bg-card py-12 md:py-16">
        <div
          aria-hidden="true"
          className="pattern-grid grid-fade-soft pointer-events-none absolute inset-0"
        />
        <div className="container-x relative grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div>
            <p className="eyebrow">Kapan perlu</p>
            <h2 className="mt-3 text-[clamp(25px,3vw,38px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-balance">
              Tanda situs Anda butuh perawatan rutin.
            </h2>
            <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.7] text-muted">
              Kalau dua atau lebih hal di samping terasa familiar, paket maintenance
              membantu menutup celah sebelum menjadi masalah besar.
            </p>
            <a
              href={whatsappLinkFor({ page: "maintenance" }, settings.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm mt-5"
            >
              <Icon name="whatsapp" size={15} />
              Ceritakan kondisi situs Anda
            </a>
          </div>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {signs.map((sign, index) => (
              <li
                key={sign}
                className={`flex items-start gap-3 rounded-2xl border border-line bg-page p-4 text-[13.5px] leading-[1.55] ${
                  index === signs.length - 1 ? "sm:col-span-2" : ""
                }`}
              >
                <span className="grid size-6 flex-none place-items-center rounded-full bg-accent-soft text-[12px] font-bold tabular-nums text-accent">
                  {index + 1}
                </span>
                <span className="min-w-0 pt-0.5">{sign}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection faqs={maintenanceFaqs.map((faq, index) => ({ ...faq, id: index + 1 }))} />
      {faqs.length > 0 && (
        <div className="container-x pb-12 text-center">
          <Link
            href="/faq"
            className="inline-flex min-h-11 items-center gap-2 text-[13.5px] font-semibold text-accent hover:underline"
          >
            Lihat pertanyaan umum lainnya
            <Icon name="arrow" size={14} />
          </Link>
        </div>
      )}

      <section className="pb-12 md:pb-16">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-[26px] border border-line bg-footer p-5 text-footerfg md:p-7">
            <div aria-hidden="true" className="pattern-dots pointer-events-none absolute inset-0 opacity-20" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-16 size-44 rounded-full bg-accent/20 blur-3xl"
            />
            <div className="relative flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
              <div className="max-w-[540px]">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-footerfg/70">
                  Konsultasi
                </p>
                <h2 className="mt-2 text-[clamp(21px,2.6vw,28px)] font-extrabold leading-[1.15] tracking-[-0.03em]">
                  Belum yakin paket mana yang pas?
                </h2>
                <p className="mt-2 text-[13.5px] leading-[1.7] text-footerfg/80">
                  Kirim kondisi situs Anda sekarang. Kami bantu tentukan paket atau
                  jadwalkan pemeriksaan awal sebelum sepakat.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <Link href="/kontak" className="btn btn-sm bg-footerfg text-footer hover:bg-footerfg/90">
                  Konsultasi gratis
                  <Icon name="arrow" size={14} />
                </Link>
                <a
                  href={`mailto:${settings.email}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-[10px] border border-footerfg/25 bg-footerfg/5 px-4 text-[13px] font-semibold text-footerfg transition-colors hover:bg-footerfg/10"
                >
                  <Icon name="mail" size={15} />
                  Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
