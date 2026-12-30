import Link from "next/link";
import { Icon } from "./Icon";
import { SectionDecor } from "./SiteBackdrop";

const pillars = [
  {
    icon: "shield",
    title: "Keamanan berlapis",
    description:
      "HTTPS, validasi input, pembatasan akses panel admin, dan pembaruan dependensi berkala untuk mengurangi celah umum.",
  },
  {
    icon: "zap",
    title: "Halaman cepat",
    description:
      "Gambar dikompres, aset dimuat seperlunya, dan halaman dirender seefisien mungkin agar nyaman dibuka di koneksi seluler.",
  },
  {
    icon: "refresh",
    title: "Backup & pemulihan",
    description:
      "Data dan berkas dicadangkan berkala, dengan uji pemulihan supaya cadangan benar-benar bisa dipakai saat dibutuhkan.",
  },
  {
    icon: "dashboard",
    title: "Pemantauan rutin",
    description:
      "Uptime dan error dicatat supaya gangguan ketahuan lebih awal, bukan setelah pelanggan memberi tahu.",
  },
];

const checks = [
  ["HTTPS aktif di semua halaman", "Sertifikat SSL diperbarui otomatis dan pengalihan ke versi aman disiapkan."],
  ["Akses admin terbatas", "Hanya akun berwenang yang bisa masuk dan mengubah konten situs."],
  ["Halaman diuji di layar kecil", "Tampilan diperiksa di ukuran ponsel dan tablet sebelum rilis."],
  ["Struktur mudah dibaca mesin pencari", "Judul, deskripsi, sitemap, dan data terstruktur disiapkan sejak awal."],
];

export function SecurityPerformance() {
  return (
    <section id="keamanan-performa" className="section-y relative overflow-hidden">
      <SectionDecor />
      <div className="container-x relative">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div data-reveal="0">
            <p className="eyebrow">Keamanan &amp; Performa</p>
            <h2 className="mt-3 text-[clamp(28px,3.4vw,44px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-balance">
              Cepat itu penting, aman itu <span className="text-accent">wajib</span>.
            </h2>
            <p className="mt-3 max-w-[48ch] text-[15px] leading-[1.7] text-muted">
              Website yang tampil bagus belum cukup kalau lambat atau mudah bermasalah.
              Dua hal ini kami kerjakan bersamaan, bukan sebagai tambahan belakangan.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link href="/maintenance" className="btn btn-sm">
                <Icon name="shield" size={15} />
                Lihat paket maintenance
              </Link>
              <Link href="/panduan" className="btn btn-sm btn-ghost">
                Panduan klien
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2" data-reveal-group>
            {pillars.map((pillar, index) => (
              <article
                key={pillar.title}
                className="card card-hover p-5"
                data-reveal={index + 1}
              >
                <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
                  <Icon name={pillar.icon} size={18} />
                </span>
                <h3 className="mt-4 text-[16px] font-bold tracking-[-0.02em]">{pillar.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.65] text-muted">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-3 rounded-2xl border border-line bg-card p-5 sm:grid-cols-2 lg:grid-cols-4 md:p-6">
          {checks.map(([title, description]) => (
            <div key={title} className="flex items-start gap-2.5">
              <span className="mt-0.5 grid size-5 flex-none place-items-center rounded-full bg-accent-soft text-accent">
                <Icon name="check" size={11} />
              </span>
              <div>
                <h3 className="text-[13.5px] font-semibold leading-snug text-ink">{title}</h3>
                <p className="mt-1 text-[12.5px] leading-[1.55] text-muted">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
