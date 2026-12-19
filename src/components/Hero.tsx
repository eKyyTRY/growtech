import Link from "next/link";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden border-b border-line bg-surface"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-bg mask-fade opacity-60" />
        <div className="absolute inset-0 scanlines opacity-70" />
      </div>

      <div className="container-x flex min-h-[calc(100svh-292px)] flex-col px-6 pb-7 pt-16 sm:px-16 md:pt-20">
        <div className="grid flex-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div className="animate-rise text-center lg:text-left">
            <p className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-mono text-[12px] font-medium tracking-[0.06em] text-faint lg:justify-start">
              <span className="flex items-center gap-1.5 whitespace-nowrap text-accent">
                <span className="size-1.5 rounded-full bg-signal" />
                growtech@studio
                <span aria-hidden="true" className="text-faint">:~$</span>
              </span>
              <span className="uppercase tracking-[0.16em]">studio digital, Indonesia</span>
            </p>

            <h1
              id="hero-title"
              className="mt-6 text-[clamp(30px,3.6vw,56px)] font-bold leading-[1.06] tracking-[-0.025em] text-balance"
            >
              Website, aplikasi &amp; cloud untuk bisnis yang
              <span className="term-glow grad-text mt-2 block font-mono text-[0.72em] font-semibold uppercase tracking-[-0.02em]">
                siap tumbuh
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-[52ch] text-[15.5px] leading-[1.75] text-muted sm:text-[16.5px] lg:mx-0">
              Kami membantu bisnis, startup, dan instansi membangun website, aplikasi,
              dan cloud yang siap tumbuh.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Link href="/kontak" className="btn btn-lg w-full sm:w-auto">
                Jadwalkan konsultasi
              </Link>
              <Link href="/layanan" className="btn btn-lg btn-ghost w-full sm:w-auto">
                Lihat layanan &amp; harga
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[12px] uppercase tracking-[0.08em] text-faint lg:justify-start">
              <li>Tanpa biaya konsultasi</li>
              <li aria-hidden="true" className="hidden size-1 rounded-full bg-strong sm:block" />
              <li>Balasan di hari kerja</li>
              <li aria-hidden="true" className="hidden size-1 rounded-full bg-strong sm:block" />
              <li>Serah terima kode</li>
            </ul>
          </div>

          <HeroVisual />
        </div>

        <div className="mt-14 flex items-center justify-between gap-4 font-mono text-[12px] uppercase tracking-[0.2em] text-faint">
          <span className="flex items-center gap-3">
            <span className="h-px w-10 bg-strong" />
            GrowTech Innovation
          </span>
          <span className="hidden sm:block">Website · Aplikasi · Cloud</span>
        </div>
      </div>
    </section>
  );
}
