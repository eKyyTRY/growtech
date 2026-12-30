import type { Metadata } from "next";
import Link from "next/link";
import { DocsSidebar, DocsToc, type DocsItem } from "@/components/DocsNav";
import { Icon } from "@/components/Icon";
import { getSiteSettings } from "@/lib/settings";
import { TeamCarousel } from "@/components/TeamCarousel";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Tentang GrowTech Innovation: sejarah, visi misi, profil, legalitas, dan tim di balik layanan website, aplikasi, dan cloud.",
};

const sections: DocsItem[] = [
  { id: "apa-itu-growtech", label: "Apa itu GrowTech?" },
  { id: "latar-belakang", label: "Latar Belakang" },
  { id: "sejarah", label: "Sejarah Pendirian" },
  { id: "visi-misi", label: "Visi & Misi" },
  { id: "legalitas", label: "Profil & Legalitas" },
  { id: "tim", label: "Tim Kami" },
  { id: "kolaborasi", label: "Mulai Kolaborasi" },
];

const timeline = [
  ["Oktober 2026", "GrowTech didirikan sebagai studio digital oleh tim inti."],
  ["Setelahnya", "Layanan website dan aplikasi mulai berjalan, lalu dilengkapi cloud, konsultasi, dan video."],
  ["Sekarang", "Kami melayani bisnis dari berbagai bidang dengan satu tim yang sama."],
] as const;

const missions = [
  "Mengembangkan website profesional, modern, dan sesuai kebutuhan pengguna.",
  "Menghadirkan solusi digital efektif melalui pemanfaatan teknologi.",
  "Membangun kerja sama profesional dan berkelanjutan dengan klien.",
  "Mengembangkan kemampuan tim melalui kolaborasi dan inovasi.",
  "Menciptakan produk digital yang bermanfaat dan bernilai tambah.",
];

const profile = (email: string) => [
  ["Nama Perusahaan", "GrowTech Innovation Indonesia"],
  ["Bidang Usaha", "Pengembangan website, aplikasi mobile, cloud, dan video company profile"],
  ["Tanggal Berdiri", "Oktober 2026"],
  ["Bentuk", "Studio digital (tim)"],
  ["Alamat", "Jl. KH. Hasyim Asyari Gg. VIII No. 10, Kecamatan Gresik, Kabupaten Gresik, Jawa Timur"],
  ["Telepon/WhatsApp", "+62 815 3527 1965"],
  ["Email", email],
  ["Status Legalitas", "Dokumen tata kelola perusahaan telah ditetapkan (SK Founder, Struktur Organisasi, dan SK Tim)"],
] as const;



export const dynamic = "force-dynamic";

export default async function TentangPage() {
  const settings = await getSiteSettings();

  return (
    <main>
      {/* Header halaman */}
      <section className="relative overflow-hidden border-b border-line">
        <div aria-hidden="true" className="pattern-grid grid-fade-soft pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="hero-glow pointer-events-none absolute inset-x-0 -top-28 h-72 opacity-70"
        />
        <div className="container-x relative pb-10 pt-10 md:pb-14 md:pt-14">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[13px] text-faint">
            <Link href="/" className="inline-flex min-h-11 items-center transition-colors hover:text-ink">
              Beranda
            </Link>
            <span>/</span>
            <span className="font-medium text-muted">Tentang</span>
          </nav>

          <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[760px]">
              <p className="eyebrow">Tentang Kami</p>
              <h1 className="mt-3 text-[clamp(34px,4.6vw,58px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-balance">
                Apa itu <span className="text-accent">GrowTech</span>?
              </h1>
              <p className="mt-4 max-w-[60ch] text-[16.5px] leading-[1.75] text-muted">
                Mengenal GrowTech lebih dekat: kapan kami berdiri, apa yang kami kerjakan,
                dan siapa tim di baliknya.
              </p>
            </div>

            <ul className="flex flex-wrap gap-2 text-[12.5px] text-muted">
              {["Berdiri Oktober 2026", "Studio digital", "Gresik, Jawa Timur"].map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1.5"
                >
                  <span className="size-1.5 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Konten bergaya dokumentasi */}
      <section className="section-y pt-8 md:pt-10">
        <div className="container-x">
          <div className="grid gap-10 xl:grid-cols-[240px_minmax(0,1fr)_220px] xl:gap-12">
            <DocsSidebar items={sections} />

            <article className="min-w-0 max-w-[820px]">
              <div className="grid gap-12">
                {/* Apa itu GrowTech */}
                <section id="apa-itu-growtech" className="scroll-mt-32">
                  <h2 className="text-[clamp(24px,2.8vw,34px)] font-extrabold leading-[1.15] tracking-[-0.03em]">
                    Apa itu GrowTech?
                  </h2>
                  <div className="prose-copy mt-4 grid gap-4 text-[15.5px] leading-[1.8] text-muted">
                    <p>
                      <b className="text-ink">GrowTech Innovation</b> adalah studio digital
                      di Indonesia. Kami berdiri pada Oktober 2026 untuk membantu bisnis
                      punya website, aplikasi, dan server yang benar-benar dipakai.
                    </p>
                    <p>
                      Kami mengerjakan proyek dari awal sampai setelah rilis: menyusun
                      kebutuhan, mendesain tampilan, menulis kode, menyiapkan server, lalu
                      merawat sistemnya. Semua dikerjakan satu tim, jadi tidak ada bagian
                      yang terlewat.
                    </p>
                    <p>
                      Klien kami datang dari berbagai bidang, mulai dari usaha kecil, jasa
                      profesional, sampai instansi. Cara kerja dan teknologi kami sesuaikan
                      dengan kebutuhan masing-masing.
                    </p>
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {[
                      ["Berdiri", "Oktober 2026"],
                      ["Fokus", "Website, aplikasi, cloud"],
                      ["Tim", "6 orang"],
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-xl border border-line bg-card p-4">
                        <p className="text-[12px] text-faint">{label}</p>
                        <p className="mt-1 text-[14px] font-semibold leading-snug">{value}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Latar Belakang */}
                <section id="latar-belakang" className="scroll-mt-32 border-t border-line pt-12">
                  <p className="eyebrow">Latar Belakang</p>
                  <h2 className="mt-3 text-[clamp(24px,2.8vw,34px)] font-extrabold leading-[1.15] tracking-[-0.03em]">
                    Digitalisasi UMKM masih punya ruang besar.
                  </h2>
                  <p className="mt-3 max-w-[58ch] text-[15px] leading-[1.75] text-muted">
                    Peluang nyata: jutaan usaha di Indonesia belum terhubung ke ekosistem
                    digital. Karena itu GrowTech didirikan pada Oktober 2026.
                  </p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-line bg-card p-5 md:p-6">
                      <p className="text-[12px] font-semibold tracking-[0.08em] text-faint">
                        INDONESIA
                      </p>
                      <p className="mt-3 text-[clamp(34px,4vw,46px)] font-extrabold leading-none tracking-[-0.04em] text-accent">
                        38–40%
                      </p>
                      <p className="mt-3 text-[14px] font-semibold leading-snug">
                        UMKM sudah terhubung ke ekosistem digital
                      </p>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-faint">
                        ±25–27 juta usaha dari total 65 juta UMKM
                      </p>
                      <div className="mt-5 h-2 overflow-hidden rounded-full bg-soft">
                        <span className="block h-full w-[39%] rounded-full bg-accent" />
                      </div>
                    </div>

                    <div className="rounded-2xl border border-line bg-card p-5 md:p-6">
                      <p className="text-[12px] font-semibold tracking-[0.08em] text-faint">
                        SINGAPURA
                      </p>
                      <p className="mt-3 text-[clamp(34px,4vw,46px)] font-extrabold leading-none tracking-[-0.04em]">
                        96,4%
                      </p>
                      <p className="mt-3 text-[14px] font-semibold leading-snug">
                        dari total perusahaan sudah terdigitalisasi
                      </p>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-faint">
                        Pembanding tingkat adopsi digital di kawasan
                      </p>
                      <div className="mt-5 h-2 overflow-hidden rounded-full bg-soft">
                        <span className="block h-full w-[96%] rounded-full bg-strong" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl border border-line bg-soft p-5 md:p-6">
                    <p className="text-[12px] font-semibold tracking-[0.08em] text-accent">
                      ARTINYA UNTUK GROWTECH
                    </p>
                    <p className="mt-2 text-[14.5px] leading-[1.75] text-muted">
                      Sekitar 60% UMKM Indonesia belum terhubung digital. Kebutuhan akan
                      website yang rapi, pengelolaan konten, dan server yang andal jadi
                      alasan GrowTech berdiri sebagai mitra digitalisasi UMKM.
                    </p>
                  </div>
                </section>

                {/* Sejarah */}
                <section id="sejarah" className="scroll-mt-32 border-t border-line pt-12">
                  <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
                    <div>
                      <p className="eyebrow">Sejarah Kami</p>
                      <h2 className="mt-3 text-[clamp(24px,2.8vw,34px)] font-extrabold leading-[1.15] tracking-[-0.03em]">
                        Sejarah Pendirian
                      </h2>
                      <p className="mt-3 text-[14.5px] leading-[1.75] text-muted">
                        Berawal dari proyek-proyek kecil yang dikerjakan bersama, lalu
                        tumbuh jadi satu tim tetap.
                      </p>
                    </div>

                    <div>
                      <div className="prose-copy grid gap-4 text-[15px] leading-[1.8] text-muted">
                        <p>
                          GrowTech didirikan pada Oktober 2026 oleh tim inti yang sebelumnya
                          mengerjakan proyek website, aplikasi, dan server secara terpisah.
                          Kami ingin satu tempat untuk semua kebutuhan digital.
                        </p>
                        <p>
                          Di awal berdiri, layanan kami fokus pada pembuatan website dan
                          aplikasi. Seiring berjalannya proyek, kami menambahkan layanan
                          cloud, konsultasi teknologi, dan video company profile.
                        </p>
                        <p>
                          Sejak awal, cara kerja kami sama: ruang lingkup ditulis, progres
                          ditunjukkan berkala, dan kode diserahkan ke klien.
                        </p>
                      </div>

                      <ol className="mt-6 grid gap-5 border-l border-line pl-5">
                        {timeline.map(([period, text]) => (
                          <li key={period} className="relative">
                            <span className="absolute -left-[26px] top-1.5 size-3 rounded-full border-2 border-accent bg-card" />
                            <b className="block text-[13px] font-semibold text-accent">
                              {period}
                            </b>
                            <p className="mt-1 text-[14px] leading-[1.7] text-muted">{text}</p>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </section>

                {/* Visi & Misi */}
                <section id="visi-misi" className="scroll-mt-32 border-t border-line pt-12">
                  <div className="relative overflow-hidden rounded-2xl border border-line bg-[#0a0a0a] p-6 md:p-8">
                    <div aria-hidden="true" className="pattern-grid pointer-events-none absolute inset-0 opacity-50" />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-white/10 blur-3xl"
                    />

                    <div className="relative">
                      <p className="text-[12px] font-semibold tracking-[0.1em] text-white/80">
                        ARAH PERUSAHAAN
                      </p>
                      <h2 className="mt-2 text-[clamp(24px,3vw,36px)] font-extrabold leading-[1.12] tracking-[-0.03em] text-white text-balance">
                        Visi, misi, dan nilai yang kami pegang.
                      </h2>

                      <div className="mt-6 grid gap-4 md:grid-cols-[0.9fr_1.1fr]">
                        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-6">
                          <p className="text-[12px] font-semibold tracking-[0.12em] text-white/80">
                            VISI
                          </p>
                          <p className="mt-4 text-[19px] font-bold leading-[1.45] tracking-[-0.02em] text-white">
                            Menjadi perusahaan teknologi yang terpercaya dan inovatif dalam
                            menghadirkan solusi digital untuk mendukung pertumbuhan bisnis dan
                            perkembangan masyarakat.
                          </p>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-6">
                          <p className="text-[12px] font-semibold tracking-[0.12em] text-white/80">
                            MISI
                          </p>
                          <ol className="mt-4 grid gap-2.5">
                            {missions.map((mission, index) => (
                              <li key={mission} className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-white/80">
                                <span className="font-semibold text-white/80">{index + 1}.</span>
                                {mission}
                              </li>
                            ))}
                          </ol>
                        </div>
                      </div>

                      <div className="mt-4 grid gap-3 sm:grid-cols-3">
                        {[
                          ["Jelas", "Ruang lingkup dan biaya ditulis."],
                          ["Terukur", "Keputusan punya alasan yang bisa dicek."],
                          ["Bertanggung jawab", "Tetap mendampingi setelah rilis."],
                        ].map(([title, desc]) => (
                          <div key={title} className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3">
                            <b className="block text-[13px] font-semibold text-white">{title}</b>
                            <span className="mt-0.5 block text-[12.5px] leading-snug text-white/55">
                              {desc}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>

                {/* Profil & Legalitas */}
                <section id="legalitas" className="scroll-mt-32 border-t border-line pt-12">
                  <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
                    <div>
                      <p className="eyebrow">Profil</p>
                      <h2 className="mt-3 text-[clamp(24px,2.8vw,34px)] font-extrabold leading-[1.15] tracking-[-0.03em]">
                        Profil &amp; Legalitas Perusahaan
                      </h2>
                      <p className="mt-3 text-[14.5px] leading-[1.75] text-muted">
                        GrowTech Innovation Indonesia adalah studio digital yang berkedudukan
                        di Gresik, Jawa Timur. Dokumen tata kelola perusahaan telah ditetapkan
                        dan tersedia untuk kebutuhan kerja sama.
                      </p>
                    </div>

                    <dl className="relative grid gap-6 border-l border-line pl-7">
                      {profile(settings.email).map(([label, value]) => (
                        <div key={label} className="relative grid gap-1 sm:grid-cols-[170px_1fr] sm:gap-5">
                          <span className="absolute -left-[34px] top-1.5 size-3 rounded-full border-2 border-accent bg-card" />
                          <dt className="text-[14px] font-semibold text-ink">{label}</dt>
                          <dd className="text-[14.5px] leading-[1.65] text-muted">
                            {label === "Email" ? (
                              <a
                                href={`mailto:${value}`}
                                className="inline-flex min-h-9 items-center font-medium text-accent underline underline-offset-4"
                              >
                                {value}
                              </a>
                            ) : (
                              value
                            )}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </section>

                <TeamCarousel />

                {/* Kolaborasi */}
                <section id="kolaborasi" className="scroll-mt-32 border-t border-line pt-12">
                  <div className="relative overflow-hidden rounded-2xl border border-line bg-[#0a0a0a] p-7 md:p-10">
                    <div aria-hidden="true" className="phone-aura pointer-events-none absolute inset-0 opacity-70" />
                    <div aria-hidden="true" className="pattern-dots pointer-events-none absolute inset-0 opacity-20" />
                    <div className="relative max-w-[540px]">
                      <p className="text-[12.5px] font-semibold text-white/80">Kolaborasi</p>
                      <h2 className="mt-2 text-[clamp(24px,3vw,34px)] font-extrabold leading-[1.12] tracking-[-0.03em] text-white">
                        Siap untuk berkolaborasi?
                      </h2>
                      <p className="mt-3 text-[14.5px] leading-[1.75] text-white/65">
                        Kalau Anda ingin membahas kebutuhan sistem atau rencana pengembangan,
                        kami terbuka untuk diskusi awal. Konsultasi gratis, tidak harus lanjut kerja sama.
                      </p>
                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <Link
                          href="/kontak"
                          className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-white px-5 text-[13.5px] font-semibold text-[#0b0b0b] transition-colors hover:bg-white/90"
                        >
                          Hubungi kami
                          <Icon name="arrow" size={16} />
                        </Link>
                        <Link
                          href="/layanan"
                          className="inline-flex h-12 items-center rounded-[10px] border border-white/25 bg-white/5 px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-white/10"
                        >
                          Lihat layanan
                        </Link>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            </article>

            <DocsToc items={sections} />
          </div>
        </div>
      </section>
    </main>
  );
}
