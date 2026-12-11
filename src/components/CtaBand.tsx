import Link from "next/link";
import { Icon } from "./Icon";

export function CtaBand() {
  return (
    <section className="pb-4 pt-2">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[32px] bg-[linear-gradient(125deg,#0c0c0c,#262626_52%,#080808)] px-6 py-12 text-white sm:px-10 md:py-16 lg:px-16">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 grid-bg opacity-[0.07]" />
            <div className="absolute -left-16 -top-20 size-72 rounded-full bg-signal opacity-20 blur-3xl" />
            <div className="absolute -bottom-24 right-10 size-80 rounded-full bg-signal opacity-10 blur-3xl" />
            <div className="absolute -right-24 top-1/2 size-[340px] -translate-y-1/2 rounded-full border border-white/10" />
            <div className="absolute -right-10 top-1/2 size-[220px] -translate-y-1/2 rounded-full border border-white/10" />
          </div>

          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="max-w-[640px]">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-white/70">
                <i className="size-1.5 animate-pulse-dot rounded-full bg-signal" />
                Slot proyek tersedia
              </p>
              <h2 className="mt-4 text-[clamp(28px,3.6vw,44px)] font-extrabold leading-[1.08] tracking-[-0.04em] text-balance">
                Punya proyek di depan mata? Mari kita mulai.
              </h2>
              <p className="mt-3 max-w-[52ch] text-[15.5px] leading-[1.7] text-white/60">
                Ceritakan kebutuhan Anda. Kami balas dengan langkah, estimasi waktu, dan
                perkiraan biaya — tanpa biaya konsultasi.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link href="/kontak" className="btn btn-lg group">
                Konsultasi Gratis
                <Icon name="arrow" size={17} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/harga" className="btn btn-outline-light btn-lg">
                Lihat Harga
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
