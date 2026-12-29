"use client";

import { useState } from "react";
import { Icon } from "./Icon";

const team = [
  {
    initials: "MF",
    name: "Moh. Febri Nurdiansyah",
    role: "Chief Marketing Officer",
    bio: "Mengatur strategi pemasaran, konten, dan cara GrowTech memperkenalkan layanan ke calon klien. Fokusnya memastikan pesan yang disampaikan sesuai kebutuhan bisnis dan mudah dipahami.",
  },
  {
    initials: "MR",
    name: "Muhamad Rezky Ananda Putra",
    role: "Chief Technology Officer",
    bio: "Mengarahkan pilihan teknologi dan mutu pengerjaan proyek. Ikut meninjau struktur aplikasi, keamanan, dan kesiapan sistem sebelum dirilis ke pengguna.",
  },
  {
    initials: "MF",
    name: "Muhammad Fikri Sabilillah",
    role: "Chief Financial Officer",
    bio: "Mengatur perhitungan biaya proyek, penawaran, dan alur pembayaran. Memastikan rincian biaya ditulis jelas dan disepakati sebelum pekerjaan dimulai.",
  },
  {
    initials: "AB",
    name: "Aswin Bagas Dewa Nala",
    role: "Leader of Social Media Specialist",
    bio: "Memimpin tim konten media sosial untuk klien. Menyusun jadwal unggahan, gaya visual, dan laporan performa supaya brand tetap aktif dan konsisten.",
  },
  {
    initials: "MH",
    name: "M. Hanif Fadlurrohman Hidayatullah",
    role: "Leader of UI/UX Designer",
    bio: "Memimpin proses desain antarmuka, dari wireframe sampai prototipe. Memastikan alur mudah dipahami dan tampilan konsisten di setiap halaman.",
  },
  {
    initials: "DP",
    name: "Dhani Putra Setiyawan",
    role: "Calon Network System Administrator",
    bio: "Membantu menyiapkan dan memantau server, domain, serta backup. Belajar langsung menangani konfigurasi jaringan dan keamanan dasar bersama tim.",
  },
];

export function TeamCarousel() {
  const [index, setIndex] = useState(0);
  const member = team[index];

  const go = (step: number) => {
    setIndex((current) => (current + step + team.length) % team.length);
  };

  return (
    <section id="tim" className="scroll-mt-32 border-t border-line pt-12">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-accent-soft px-2.5 py-1 text-[12px] font-semibold text-accent">
            <Icon name="users" size={13} />
            Tim Kami
          </span>
          <h2 className="mt-3 text-[clamp(26px,3vw,38px)] font-extrabold leading-[1.12] tracking-[-0.035em]">
            Tenaga Ahli
          </h2>
          <p className="mt-3 max-w-[56ch] text-[14.5px] leading-[1.75] text-muted">
            GrowTech punya tim kecil dengan peran masing-masing. Setiap proyek ditangani
            langsung oleh orang yang bertanggung jawab di bidangnya.
          </p>
        </div>

        <div className="flex flex-none items-center gap-2.5">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Anggota sebelumnya"
            className="grid size-11 place-items-center rounded-full border border-line bg-card text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <Icon name="arrow" size={16} className="rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Anggota berikutnya"
            className="grid size-11 place-items-center rounded-full border border-line bg-card text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <Icon name="arrow" size={16} />
          </button>
          <span className="ml-1 text-[12.5px] text-faint">
            {index + 1} / {team.length}
          </span>
        </div>
      </div>

      <div className="mt-6">
        <div
          key={index}
          className="animate-rise relative overflow-hidden rounded-2xl border border-line bg-card p-6 shadow-[0_24px_48px_-40px_rgba(6,19,11,0.45)] md:p-8"
        >
          <div aria-hidden="true" className="pattern-dots pointer-events-none absolute inset-0 opacity-20" />
          <span aria-hidden="true" className="spec-mark -left-[6px] -top-[6px] hidden md:block" />
          <span aria-hidden="true" className="spec-mark -bottom-[6px] -right-[6px] hidden md:block" />

          <div className="relative grid gap-6 sm:grid-cols-[210px_1fr] sm:gap-8 md:grid-cols-[230px_1fr]">
            <div className="flex flex-col items-center justify-center text-center">
              <span className="relative grid size-28 place-items-center rounded-full border border-line bg-accent-soft text-[28px] font-extrabold tracking-[-0.03em] text-accent">
                <span aria-hidden="true" className="absolute inset-1.5 rounded-full border border-accent/25" />
                {member.initials}
              </span>
              <h3 className="mt-4 text-[17px] font-bold leading-[1.3] tracking-[-0.02em]">
                {member.name}
              </h3>
              <p className="mt-1.5 text-[12px] font-semibold leading-snug text-accent">
                {member.role}
              </p>
            </div>

            <div className="border-t border-line pt-5 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
              <p className="text-[12px] font-semibold text-faint">Peran di GrowTech</p>
              <p className="mt-3 text-[15px] leading-[1.85] text-muted">{member.bio}</p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex justify-center gap-1.5">
          {team.map((item, itemIndex) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setIndex(itemIndex)}
              aria-label={`Tampilkan ${item.name}`}
              aria-current={itemIndex === index}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                itemIndex === index
                  ? "w-8 bg-accent"
                  : "w-4 bg-strong hover:bg-faint"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
