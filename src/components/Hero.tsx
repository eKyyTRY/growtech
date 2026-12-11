import Link from "next/link";
import { Icon } from "./Icon";
import { RotatingWord } from "./RotatingWord";

const binary = ["01001", "10110", "00101", "11010", "01100", "10011", "00110", "11001"];

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden border-b border-line bg-surface"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 hero-glow" />
        <div className="absolute inset-0 grid-bg mask-fade opacity-60" />
        <div className="absolute inset-0 scanlines opacity-70" />
      </div>

      <div
        aria-hidden="true"
        className="hatch mask-y pointer-events-none absolute inset-y-0 left-0 hidden w-14 opacity-50 sm:block lg:w-20"
      />
      <div
        aria-hidden="true"
        className="hatch mask-y pointer-events-none absolute inset-y-0 right-0 hidden w-14 opacity-50 sm:block lg:w-20"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 bottom-20 top-20 hidden sm:block"
      >
        <span className="absolute left-0 top-0 font-mono text-[11px] leading-none text-strong">+</span>
        <span className="absolute right-0 top-0 font-mono text-[11px] leading-none text-strong">+</span>
        <span className="absolute bottom-0 left-0 font-mono text-[11px] leading-none text-strong">+</span>
        <span className="absolute bottom-0 right-0 font-mono text-[11px] leading-none text-strong">+</span>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-24 hidden w-8 flex-col justify-between py-28 font-mono text-[9px] leading-none text-faint/50 xl:flex"
      >
        {binary.map((code) => (
          <span key={`l-${code}`}>{code}</span>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-24 hidden w-8 flex-col items-end justify-between py-28 font-mono text-[9px] leading-none text-faint/50 xl:flex"
      >
        {binary.map((code) => (
          <span key={`r-${code}`}>{code}</span>
        ))}
      </div>

      <div className="container-x flex min-h-[calc(100svh-292px)] flex-col px-6 pb-7 pt-16 sm:px-16 md:pt-20">
        <div className="animate-rise flex flex-1 flex-col items-center justify-center text-center">
          <p className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-mono text-[11px] font-medium tracking-[0.06em] text-faint">
            <span className="flex items-center gap-1.5 whitespace-nowrap text-accent">
              <span className="size-1.5 animate-pulse-dot rounded-full bg-signal" />
              growtech@studio
              <span aria-hidden="true" className="text-strong">:~$</span>
            </span>
            <span className="uppercase tracking-[0.16em]">studio digital — Indonesia</span>
          </p>

          <h1
            id="hero-title"
            className="mt-7 max-w-[27ch] text-[clamp(32px,4.5vw,66px)] font-bold leading-[1.08] tracking-[-0.02em] text-balance"
          >
            Website, aplikasi &amp; cloud{" "}
            <br className="hidden sm:block" />
            untuk bisnis yang
            <span className="mt-1 block">
              <RotatingWord />
            </span>
          </h1>

          <p className="mt-7 max-w-[62ch] text-[16px] leading-[1.75] text-muted sm:text-[17px]">
            Kami merancang, membangun, dan merawat produk digital yang cepat, rapi, dan
            mudah dikelola — dari halaman pertama sampai rilis, dikerjakan oleh satu tim
            yang berpengalaman.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link href="/kontak" className="btn btn-lg group w-full sm:w-auto">
              Konsultasi Gratis
              <Icon name="arrow" size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/layanan" className="btn btn-lg btn-ghost w-full sm:w-auto">
              Lihat Layanan
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-faint">
            <li>Tanpa biaya konsultasi</li>
            <li aria-hidden="true" className="hidden size-1 rounded-full bg-strong sm:block" />
            <li>Balasan 1×24 jam</li>
            <li aria-hidden="true" className="hidden size-1 rounded-full bg-strong sm:block" />
            <li>Sejak 2018</li>
          </ul>
        </div>

        <div className="mt-14 flex items-center justify-between gap-4 font-mono text-[9.5px] uppercase tracking-[0.2em] text-faint">
          <span className="flex items-center gap-3">
            <span className="h-px w-10 bg-strong" />
            GrowTech Digital
          </span>
          <span className="hidden sm:block">Website · Aplikasi · Cloud</span>
        </div>
      </div>
    </section>
  );
}
