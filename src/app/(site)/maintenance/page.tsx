import type { Metadata } from "next";
import Link from "next/link";
import { FaqSection } from "@/components/FaqSection";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Pricing } from "@/components/Pricing";
import { getFaqs, getPlans } from "@/lib/content";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { whatsappLinkFor } from "@/lib/site";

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
    description: "Pembaruan dependensi dan patch keamanan dijadwalkan rutin, bukan menunggu masalah muncul.",
  },
  {
    icon: "refresh",
    title: "Backup berkala",
    description: "Data dan berkas dicadangkan sesuai jadwal paket, dengan uji pemulihan agar tidak sekadar ada.",
  },
  {
    icon: "dashboard",
    title: "Monitoring uptime",
    description: "Situs dipantau agar gangguan ketahuan lebih awal, lengkap dengan notifikasi ke tim.",
  },
  {
    icon: "wrench",
    title: "Perbaikan bug",
    description: "Bug dalam ruang lingkup aplikasi diperbaiki sesuai tingkat prioritas paket Anda.",
  },
  {
    icon: "file",
    title: "Laporan bulanan",
    description: "Ringkasan pekerjaan, kondisi sistem, dan rekomendasi perbaikan dikirim tiap bulan.",
  },
  {
    icon: "chat",
    title: "Kanal bantuan jelas",
    description: "Satu jalur komunikasi untuk permintaan dan pertanyaan, dengan batas respon sesuai paket.",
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
              href={whatsappLinkFor({ page: "maintenance" })}
              target="_blank"
              rel="noopener noreferrer"
              className="btn group"
            >
              <Icon name="whatsapp" size={17} />
              Tanya paket maintenance
            </a>
            <Link href="/harga" className="btn btn-ghost">
              Lihat paket proyek
            </Link>
          </>
        }
        meta={["Tanpa kontrak jangka panjang", "Laporan bulanan", "Bisa mulai dari situs yang sudah ada"]}
      />

      <Pricing plans={plans} showIntro={false} />

      <section className="section-y">
        <div className="container-x">
          <div className="max-w-[640px]">
            <p className="eyebrow">Isi perawatan</p>
            <h2 className="mt-3 text-[clamp(26px,3.2vw,40px)] font-extrabold leading-[1.1] tracking-[-0.04em]">
              Yang dikerjakan setiap bulan.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-muted">
              Detail intensitas tiap layanan mengikuti paket yang dipilih dan ditulis
              di perjanjian kerja sama.
            </p>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {included.map((item) => (
              <article key={item.title} className="card card-hover p-5">
                <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
                  <Icon name={item.icon} size={18} />
                </span>
                <h3 className="mt-4 text-[16px] font-bold tracking-[-0.02em]">{item.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.65] text-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-soft py-12 md:py-16">
        <div className="container-x grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div>
            <p className="eyebrow">Kapan perlu</p>
            <h2 className="mt-3 text-[clamp(25px,3vw,38px)] font-extrabold leading-[1.1] tracking-[-0.035em]">
              Tanda situs Anda butuh perawatan rutin.
            </h2>
            <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.7] text-muted">
              Kalau dua atau lebih hal di samping terasa familiar, paket maintenance
              membantu menutup celah sebelum menjadi masalah besar.
            </p>
          </div>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {signs.map((sign) => (
              <li key={sign} className="flex items-start gap-2.5 rounded-xl border border-line bg-card p-4 text-[13.5px] leading-[1.55]">
                <span className="mt-0.5 grid size-5 flex-none place-items-center rounded-full bg-accent-soft text-accent">
                  <Icon name="check" size={11} />
                </span>
                {sign}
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
    </main>
  );
}
