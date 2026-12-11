import type { Metadata } from "next";
import Link from "next/link";
import { AppShowcase } from "@/components/AppShowcase";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { Process } from "@/components/Process";

export const metadata: Metadata = {
  title: "Aplikasi Mobile",
  description:
    "Pengembangan aplikasi Android dan iOS dengan alur yang jelas, integrasi API, dan siap rilis ke toko aplikasi.",
};

const platforms = [
  ["Android & iOS", "Satu basis kode dengan Flutter, atau native bila kebutuhan menuntut."],
  ["Integrasi sistem", "API, pembayaran, notifikasi, dan database yang sudah Anda pakai."],
  ["Rilis & pantau", "Pendampingan publikasi, pelaporan crash, dan pembaruan berkala."],
];

export default function AplikasiPage() {
  return (
    <main>
      <PageHero
        eyebrow="Aplikasi Mobile"
        title={
          <>
            Aplikasi yang <span className="grad-text">nyaman dipakai</span> dan siap
            tumbuh.
          </>
        }
        description="Kami merancang alur yang jelas, tampilan konsisten, dan performa ringan — lalu menghubungkannya dengan sistem Anda dan mendampingi proses rilis."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Aplikasi" }]}
        actions={
          <>
            <Link href="/kontak" className="btn group">
              Diskusikan Aplikasi
              <Icon name="arrow" size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/layanan" className="btn btn-ghost">
              Lihat Layanan Lain
            </Link>
          </>
        }
        meta={["Android & iOS", "Integrasi API", "Pendampingan rilis"]}
      />

      <AppShowcase showIntro={false} />

      <section className="section-y">
        <div className="container-x">
          <div className="max-w-[640px]">
            <p className="eyebrow">Yang Kami Tangani</p>
            <h2 className="mt-4 text-[clamp(28px,3.4vw,42px)] font-extrabold leading-[1.1] tracking-[-0.04em]">
              Dari ide sampai aplikasi di tangan pengguna.
            </h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {platforms.map(([title, description], index) => (
              <article
                key={title}
                className="reveal card card-hover p-6 md:p-7"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <span className="text-[11px] font-bold tabular-nums tracking-[0.14em] text-faint">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-[18px] font-bold tracking-[-0.025em]">{title}</h3>
                <p className="mt-2 text-[14px] leading-[1.7] text-muted">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Process />
      <CtaBand />
    </main>
  );
}
