import type { Metadata } from "next";
import Link from "next/link";
import { CountUp } from "@/components/CountUp";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "GrowTech adalah studio digital yang membantu bisnis tumbuh lewat website, aplikasi mobile, dan infrastruktur cloud.",
};

const values = [
  ["Jelas", "Ruang lingkup, harga, dan progres dituliskan — bukan disimpan di kepala."],
  ["Terukur", "Setiap keputusan desain dan teknis punya alasan yang bisa diuji."],
  ["Bertanggung jawab", "Kami tetap ada setelah rilis, bukan menghilang saat tagihan terakhir."],
];

const stats = [
  { value: 50, suffix: "+", label: "Proyek diluncurkan" },
  { value: 98, suffix: "%", label: "Klien puas & kembali" },
  { value: 8, suffix: "+", label: "Tahun pengalaman" },
  { value: 12, suffix: "", label: "Spesialis di tim" },
];

export default function TentangPage() {
  return (
    <main>
      <PageHero
        eyebrow="Tentang Kami"
        title={
          <>
            Tim kecil yang <span className="grad-text">serius soal hasil</span>.
          </>
        }
        description="GrowTech adalah studio digital yang menggabungkan strategi, desain, dan rekayasa dalam satu tim. Kami bekerja dekat dengan klien, bukan sekadar mengirim file."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Tentang" }]}
        actions={
          <>
            <Link href="/kontak" className="btn group">
              Kenalan Lebih Dekat
              <Icon name="arrow" size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/proses" className="btn btn-ghost">
              Lihat Cara Kerja
            </Link>
          </>
        }
      />

      <section className="section-y">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="eyebrow">Cerita Kami</p>
            <h2 className="mt-4 text-[clamp(28px,3.5vw,44px)] font-extrabold leading-[1.08] tracking-[-0.04em] text-balance">
              Produk digital yang baik terasa sederhana.
            </h2>
            <div className="prose-copy mt-5 max-w-[58ch] text-[15.5px] leading-[1.8] text-muted">
              <p>
                GrowTech dimulai dari satu keyakinan: bisnis tidak butuh teknologi yang
                rumit, tetapi solusi yang benar-benar dipakai. Karena itu kami selalu mulai
                dari pertanyaan sederhana — siapa penggunanya, masalah apa yang diselesaikan,
                dan bagaimana tim Anda merawatnya nanti.
              </p>
              <p>
                Kami bekerja dalam tim kecil yang terlibat langsung: desainer yang menulis
                komponen, engineer yang ikut merancang alur, dan satu titik kontak yang
                menjaga komunikasi tetap jelas. Tidak ada estafet yang membuat konteks hilang.
              </p>
              <p>
                Setelah rilis, kami tetap mendampingi — memperbaiki, mengukur, dan
                meningkatkan. Karena produk digital bukan proyek sekali jadi, melainkan
                perjalanan yang terus tumbuh.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute -inset-4 -z-10 rounded-[40px] bg-signal opacity-20 blur-3xl" />
            <div className="relative overflow-hidden rounded-[32px] bg-[linear-gradient(150deg,#111111,#262626_55%,#0a0a0a)] p-8 text-white md:p-10">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-bg opacity-[0.07]" />
              <div className="pointer-events-none absolute -right-10 -top-12 size-48 rounded-full bg-signal opacity-20 blur-3xl" />

              <span className="relative grid size-12 place-items-center rounded-2xl bg-white/10">
                <Icon name="smile" size={22} />
              </span>
              <p className="relative mt-6 text-[19px] font-semibold leading-[1.55] tracking-[-0.02em]">
                “Kami tidak menjual halaman web. Kami membantu bisnis punya sistem yang
                bekerja setiap hari.”
              </p>
              <div className="relative mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                <span className="grid size-9 place-items-center rounded-full bg-signal text-[12px] font-bold text-[#0a0c05]">
                  GT
                </span>
                <span className="text-[12.5px]">
                  <b className="block font-semibold">Tim GrowTech</b>
                  <small className="text-white/50">Studio digital · Indonesia</small>
                </span>
              </div>

              <div className="relative mt-7 grid grid-cols-3 gap-3">
                {[
                  ["8+", "Tahun"],
                  ["50+", "Proyek"],
                  ["98%", "Puas"],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-xl bg-white/[0.06] px-3 py-2.5">
                    <b className="block text-[16px] font-extrabold">{value}</b>
                    <span className="text-[10px] uppercase tracking-[0.1em] text-white/45">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-6">
        <div className="container-x">
          <div className="mb-10 max-w-[620px]">
            <p className="eyebrow">Nilai Kami</p>
            <h2 className="mt-4 text-[clamp(26px,3.2vw,40px)] font-extrabold leading-[1.1] tracking-[-0.04em]">
              Tiga hal yang tidak kami kompromikan.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {values.map(([title, description], index) => (
              <article
                key={title}
                className="reveal card card-hover p-6 md:p-7"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <span className="font-mono text-[10px] font-semibold tabular-nums tracking-[0.14em] text-faint">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-[19px] font-bold tracking-[-0.03em]">{title}</h3>
                <p className="mt-2 text-[14px] leading-[1.7] text-muted">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 rounded-3xl border border-line bg-card p-8 md:grid-cols-4 md:p-10">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-[clamp(26px,3vw,36px)] font-extrabold leading-none tracking-[-0.04em]">
                  <CountUp to={stat.value} suffix={stat.suffix} />
                </dt>
                <dd className="mt-2 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-muted">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
