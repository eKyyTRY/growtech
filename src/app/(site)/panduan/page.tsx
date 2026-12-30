import type { Metadata } from "next";
import Link from "next/link";
import { DocsSidebar, DocsToc, type DocsItem } from "@/components/DocsNav";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { breadcrumbJsonLd } from "@/lib/seo";
import { whatsappLinkFor } from "@/lib/site";
import { getSiteSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Panduan Klien",
  description:
    "Panduan singkat untuk klien GrowTech: mengelola konten lewat panel admin, mengatur domain dan hosting, backup, keamanan, dan menghubungi dukungan.",
  alternates: { canonical: "/panduan" },
};

const sections: DocsItem[] = [
  { id: "mulai", label: "Mulai dari sini" },
  { id: "panel-admin", label: "Masuk ke panel admin" },
  { id: "konten", label: "Mengubah konten situs" },
  { id: "whatsapp", label: "Menangani pesan & WhatsApp" },
  { id: "domain-hosting", label: "Domain, hosting & SSL" },
  { id: "backup", label: "Backup & pemulihan" },
  { id: "keamanan", label: "Keamanan akun" },
  { id: "perubahan", label: "Perubahan & biaya tambahan" },
  { id: "bantuan", label: "Menghubungi bantuan" },
];

const quickStart = [
  ["Simpan akses Anda", "Email admin, alamat panel, dan kata sandi disimpan di tempat aman. Jangan dibagikan lewat chat grup."],
  ["Coba ubah satu konten", "Masuk ke panel admin, ubah satu teks atau artikel, lalu simpan untuk memastikan alur berjalan."],
  ["Kenali halaman penting", "Catat alamat domain, halaman kontak, dan nomor WhatsApp bisnis yang terpasang di situs."],
];

export default async function PanduanPage() {
  const settings = await getSiteSettings();

  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { label: "Beranda", href: "/" },
          { label: "Panduan Klien", href: "/panduan" },
        ])}
      />

      <PageHero
        eyebrow="Panduan Klien"
        title={
          <>
            Pegangan singkat setelah <span className="text-accent">situs tayang</span>.
          </>
        }
        description="Kumpulan langkah praktis untuk mengelola situs atau aplikasi Anda: dari mengubah konten sampai menghubungi bantuan saat dibutuhkan."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Panduan Klien" }]}
        actions={
          <>
            <a
              href={whatsappLinkFor({ page: "panduan klien" }, settings.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn group"
            >
              <Icon name="whatsapp" size={17} />
              Tanya tim GrowTech
            </a>
            <Link href="/faq" className="btn btn-ghost">
              Lihat FAQ
            </Link>
          </>
        }
        meta={["9 bagian ringkas", "Bahasa awam", "Diperbarui Desember 2026"]}
      />

      <section className="section-y pt-8 md:pt-10">
        <div className="container-x relative">
          <div
            aria-hidden="true"
            className="pattern-grid grid-fade-soft pointer-events-none absolute inset-0"
          />
          <div className="relative grid gap-10 xl:grid-cols-[240px_minmax(0,1fr)_220px] xl:gap-12">
            <DocsSidebar items={sections} />

            <article className="min-w-0 max-w-[820px]">
              <div className="grid gap-12">
                <section id="mulai" className="scroll-mt-32">
                  <h2 className="text-[clamp(24px,2.8vw,34px)] font-extrabold leading-[1.15] tracking-[-0.03em]">
                    Mulai dari sini
                  </h2>
                  <div className="prose-copy mt-4 grid gap-4 text-[15.5px] leading-[1.8] text-muted">
                    <p>
                      Setelah proyek selesai, kami menyerahkan akses, dokumentasi singkat,
                      dan sesi serah terima. Panduan ini merangkum hal-hal yang paling
                      sering dibutuhkan tim Anda setelahnya.
                    </p>
                  </div>
                  <div className="mt-5 grid gap-3 md:grid-cols-3">
                    {quickStart.map(([title, description], index) => (
                      <article
                        key={title}
                        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card p-4 transition-[border-color,transform] duration-300 hover:border-strong motion-safe:hover:-translate-y-0.5"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-4 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
                        />
                        <span className="grid size-8 place-items-center rounded-full bg-accent-soft text-[12px] font-bold tabular-nums text-accent">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3 className="mt-3 text-[15px] font-bold leading-tight tracking-[-0.02em]">
                          {title}
                        </h3>
                        <p className="mt-1.5 text-[13px] leading-[1.6] text-muted">
                          {description}
                        </p>
                      </article>
                    ))}
                  </div>
                </section>

                <section id="panel-admin" className="scroll-mt-32 border-t border-line pt-10">
                  <h2 className="text-[clamp(24px,2.8vw,34px)] font-extrabold leading-[1.15] tracking-[-0.03em]">
                    Masuk ke panel admin
                  </h2>
                  <div className="prose-copy mt-4 grid gap-4 text-[15.5px] leading-[1.8] text-muted">
                    <p>
                      Panel admin berada di alamat <code className="rounded bg-soft px-1.5 py-0.5 text-[13px] text-ink">/admin</code> pada domain Anda. Gunakan email
                      dan kata sandi yang diberikan saat serah terima.
                    </p>
                    <p>
                      Jika lupa kata sandi, gunakan tautan lupa password di halaman masuk.
                      Tautan pemulihan dikirim ke email admin yang terdaftar. Kalau email
                      tidak masuk, periksa folder spam atau hubungi kami.
                    </p>
                  </div>
                </section>

                <section id="konten" className="scroll-mt-32 border-t border-line pt-10">
                  <h2 className="text-[clamp(24px,2.8vw,34px)] font-extrabold leading-[1.15] tracking-[-0.03em]">
                    Mengubah konten situs
                  </h2>
                  <div className="prose-copy mt-4 grid gap-4 text-[15.5px] leading-[1.8] text-muted">
                    <p>
                      Menu di panel admin dibagi sesuai jenis konten: <b className="text-ink">Artikel</b> untuk blog, {" "}
                      <b className="text-ink">Layanan</b> untuk daftar layanan di beranda, {" "}
                      <b className="text-ink">Paket harga</b> untuk paket proyek dan maintenance, serta {" "}
                      <b className="text-ink">FAQ</b> untuk pertanyaan umum.
                    </p>
                    <p>
                      Setiap perubahan disimpan dengan tombol simpan di bagian bawah
                      formulir. Setelah tersimpan, pesan konfirmasi muncul dan perubahan
                      langsung tampil di situs publik.
                    </p>
                    <p>
                      Untuk proyek dan lowongan karir, gunakan menu <b className="text-ink">Portofolio</b> dan{" "}
                      <b className="text-ink">Karir</b>. Lowongan yang ditutup cukup
                      dinonaktifkan lewat centang &ldquo;Lowongan masih dibuka&rdquo;.
                    </p>
                  </div>
                </section>

                <section id="whatsapp" className="scroll-mt-32 border-t border-line pt-10">
                  <h2 className="text-[clamp(24px,2.8vw,34px)] font-extrabold leading-[1.15] tracking-[-0.03em]">
                    Menangani pesan &amp; WhatsApp
                  </h2>
                  <div className="prose-copy mt-4 grid gap-4 text-[15.5px] leading-[1.8] text-muted">
                    <p>
                      Pesan dari formulir kontak masuk ke menu <b className="text-ink">Pesan masuk</b> di panel
                      admin dan ditandai sebagai &ldquo;baru&rdquo; sampai Anda ubah statusnya menjadi
                      &ldquo;diproses&rdquo; atau &ldquo;selesai&rdquo;.
                    </p>
                    <p>
                      Tombol WhatsApp di situs membuka chat dengan pesan awal yang sudah
                      terisi sesuai halaman asalnya. Ini membantu tim Anda tahu konteks
                      pesan sebelum membalas. Balasan tetap dilakukan manual oleh tim Anda.
                    </p>
                  </div>
                </section>

                <section id="domain-hosting" className="scroll-mt-32 border-t border-line pt-10">
                  <h2 className="text-[clamp(24px,2.8vw,34px)] font-extrabold leading-[1.15] tracking-[-0.03em]">
                    Domain, hosting &amp; SSL
                  </h2>
                  <div className="prose-copy mt-4 grid gap-4 text-[15.5px] leading-[1.8] text-muted">
                    <p>
                      Domain dan hosting bisa didaftarkan atas nama Anda atau dikelola
                      kami. Rincian kepemilikan dan tanggal perpanjangan tertulis di
                      penawaran. Pastikan email kontak domain aktif supaya pengingat
                      perpanjangan tidak terlewat.
                    </p>
                    <p>
                      Sertifikat SSL (HTTPS) diperbarui otomatis oleh server. Jika muncul
                      peringatan situs tidak aman, jangan abaikan; catat waktu kejadian
                      dan hubungi kami sesegera mungkin.
                    </p>
                  </div>
                </section>

                <section id="backup" className="scroll-mt-32 border-t border-line pt-10">
                  <h2 className="text-[clamp(24px,2.8vw,34px)] font-extrabold leading-[1.15] tracking-[-0.03em]">
                    Backup &amp; pemulihan
                  </h2>
                  <div className="prose-copy mt-4 grid gap-4 text-[15.5px] leading-[1.8] text-muted">
                    <p>
                      Backup berkala mencakup basis data dan berkas situs sesuai jadwal
                      paket. Jika tim Anda melakukan perubahan besar pada konten atau
                      konfigurasi, beri tahu kami supaya titik backup tambahan bisa
                      disiapkan.
                    </p>
                    <p>
                      Untuk meminta pemulihan, sebutkan perkiraan waktu terakhir data
                      masih benar. Kami akan mengonfirmasi ketersediaan titik backup
                      tersebut sebelum proses pemulihan dijalankan.
                    </p>
                  </div>
                </section>

                <section id="keamanan" className="scroll-mt-32 border-t border-line pt-10">
                  <h2 className="text-[clamp(24px,2.8vw,34px)] font-extrabold leading-[1.15] tracking-[-0.03em]">
                    Keamanan akun
                  </h2>
                  <div className="prose-copy mt-4 grid gap-4 text-[15.5px] leading-[1.8] text-muted">
                    <p>
                      Batasi akses panel admin hanya untuk orang yang membutuhkannya.
                      Ganti kata sandi secara berkala dan jangan memakai kata sandi yang
                      sama dengan akun pribadi.
                    </p>
                    <p>
                      Segera hubungi kami jika ada akses yang tidak dikenal, perubahan
                      konten yang bukan dilakukan tim Anda, atau email mencurigakan yang
                      mengatasnamakan GrowTech.
                    </p>
                  </div>
                </section>

                <section id="perubahan" className="scroll-mt-32 border-t border-line pt-10">
                  <h2 className="text-[clamp(24px,2.8vw,34px)] font-extrabold leading-[1.15] tracking-[-0.03em]">
                    Perubahan &amp; biaya tambahan
                  </h2>
                  <div className="prose-copy mt-4 grid gap-4 text-[15.5px] leading-[1.8] text-muted">
                    <p>
                      Perubahan kecil di dalam cakupan proyek umumnya bisa kami bantu
                      langsung. Perubahan yang menambah halaman, fitur, atau mengubah alur
                      kerja akan kami perkirakan dampak waktu dan biayanya lebih dulu,
                      lalu dikerjakan setelah Anda setuju.
                    </p>
                    <p>
                      Semua permintaan tambahan dicatat lewat email atau WhatsApp resmi
                      supaya tidak ada pekerjaan yang terlewat.
                    </p>
                  </div>
                </section>

                <section id="bantuan" className="scroll-mt-32 border-t border-line pt-10">
                  <h2 className="text-[clamp(24px,2.8vw,34px)] font-extrabold leading-[1.15] tracking-[-0.03em]">
                    Menghubungi bantuan
                  </h2>
                  <p className="mt-4 text-[15.5px] leading-[1.8] text-muted">
                    Sertakan nama proyek, alamat halaman yang bermasalah, dan tangkapan
                    layar bila ada. Semakin jelas informasinya, semakin cepat kami bisa
                    menelusuri.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <a
                      href={whatsappLinkFor({ page: "panduan klien" }, settings.whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm"
                    >
                      <Icon name="whatsapp" size={15} />
                      WhatsApp
                    </a>
                    <a href={`mailto:${settings.email}`} className="btn btn-sm btn-ghost">
                      <Icon name="mail" size={15} />
                      {settings.email}
                    </a>
                    <Link href="/faq" className="btn btn-sm btn-ghost">
                      Lihat FAQ
                    </Link>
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
