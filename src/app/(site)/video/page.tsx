import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { VideoPlayer } from "@/components/VideoPlayer";

export const metadata: Metadata = {
  title: "Video Company Profile",
  description:
    "Pembuatan video company profile oleh GrowTech: naskah, storyboard, produksi, motion graphics, dan master 4K siap tayang.",
};

export const dynamic = "force-dynamic";

const deliverables = [
  {
    icon: "file",
    title: "Naskah & storyboard",
    text: "Alur cerita disusun dari tujuan bisnis, bukan sekadar kumpulan footage.",
  },
  {
    icon: "film",
    title: "Produksi footage",
    text: "Pengambilan gambar tim, produk, dan fasilitas dengan arahan visual yang konsisten.",
  },
  {
    icon: "layers",
    title: "Motion graphics",
    text: "Animasi data, logo reveal, dan transisi yang memperkuat pesan utama.",
  },
  {
    icon: "pen",
    title: "Editing & color grading",
    text: "Penyuntingan rapi, koreksi warna, dan subtitle Bahasa Indonesia atau Inggris.",
  },
  {
    icon: "play",
    title: "Master 4K + versi sosial",
    text: "Satu produksi, banyak format: YouTube, Instagram Reels, TikTok, dan presentasi.",
  },
  {
    icon: "chart",
    title: "Musik & sound design",
    text: "Ilustrasi musik berlisensi dan tata suara agar video terasa premium.",
  },
] as const;

const steps = [
  { title: "Brief & riset", text: "Kami pelajari bisnis, audiens, dan pesan yang harus tersampaikan." },
  { title: "Naskah & storyboard", text: "Anda menyetujui alur, durasi, dan gaya visual sebelum produksi." },
  { title: "Produksi & animasi", text: "Pengambilan gambar dan motion graphics dikerjakan paralel." },
  { title: "Review & rilis", text: "Dua putaran revisi, lalu master dan versi sosial siap tayang." },
] as const;

export default function VideoPage() {
  return (
    <main>
      <PageHero
        eyebrow="Layanan Baru"
        title={
          <>
            Video company profile yang <span className="grad-text">layak ditonton</span>.
          </>
        }
        description="GrowTech membuka layanan pembuatan video company profile, dari naskah dan storyboard hingga motion graphics dan master 4K. Dikerjakan tim yang sama dengan website dan aplikasi Anda, jadi pesan brand tetap konsisten."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Video Company Profile" }]}
        meta={["Naskah & storyboard", "Motion graphics", "Master 4K"]}
      />

      <section className="section-y pt-0">
        <div className="container-x">
          <div className="mx-auto max-w-[1040px]">
            <div className="relative overflow-hidden rounded-[28px] border border-line bg-[#050705]">
              <VideoPlayer />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[12.5px] text-muted">
                Contoh animasi company profile berdurasi 24 detik.
              </p>
              <span className="chip font-mono text-[12px] uppercase tracking-[0.12em]">
                <i className="size-1.5 rounded-full bg-signal" />
                Dirender dengan Remotion
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y border-y border-line bg-card/40">
        <div className="container-x">
          <div className="max-w-[640px]">
            <p className="eyebrow">Yang Anda dapatkan</p>
            <h2 className="mt-4 text-[clamp(28px,3.4vw,42px)] font-extrabold leading-[1.1] tracking-[-0.04em]">
              Satu produksi, seluruh kebutuhan video.
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.75] text-muted">
              Paket bisa disesuaikan dengan anggaran dan kanal distribusi Anda.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {deliverables.map((item) => (
              <article key={item.title} className="card card-hover p-6">
                <span className="icon-tile">
                  <Icon name={item.icon} size={22} />
                </span>
                <h3 className="mt-5 text-[17px] font-bold tracking-[-0.02em]">{item.title}</h3>
                <p className="mt-2 text-[13.5px] leading-[1.7] text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="eyebrow">Alur produksi</p>
              <h2 className="mt-4 text-[clamp(28px,3.4vw,42px)] font-extrabold leading-[1.1] tracking-[-0.04em]">
                Empat tahap, tanpa kejutan.
              </h2>
              <p className="mt-3 max-w-[44ch] text-[15.5px] leading-[1.75] text-muted">
                Setiap tahap punya hasil yang bisa Anda tinjau sebelum lanjut ke tahap
                berikutnya.
              </p>
              <Link href="/kontak" className="btn mt-6">
                Diskusikan video Anda
                <Icon name="arrow" size={16} />
              </Link>
            </div>

            <ol className="grid gap-4 sm:grid-cols-2">
              {steps.map((step, index) => (
                <li key={step.title} className="card p-6">
                  <span className="font-mono text-[12px] font-bold tracking-[0.16em] text-accent">
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 text-[16.5px] font-bold tracking-[-0.02em]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.7] text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
