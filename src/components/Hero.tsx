import Link from "next/link";
import { HeroTitle } from "./HeroTitle";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden border-b border-line bg-surface"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="pattern-grid grid-fade absolute inset-0" />
        <div className="hero-glow absolute inset-0" />
        <svg
          className="hero-flow absolute inset-0 h-full w-full"
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="gt-flow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
              <stop offset="50%" stopColor="currentColor" stopOpacity="0.8" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g fill="none" stroke="url(#gt-flow-grad)" strokeWidth="0.7">
            <path d="M -200 200 Q 400 280 1200 200" className="flow-line-anim" style={{ animationDelay: "-2s" }} />
            <path d="M -200 400 Q 400 320 1200 400" className="flow-line-anim" style={{ animationDelay: "-4s" }} />
            <path d="M -200 600 Q 400 680 1200 600" className="flow-line-anim" style={{ animationDelay: "-6s" }} />
            <path d="M -200 800 Q 400 720 1200 800" className="flow-line-anim" style={{ animationDelay: "-8s" }} />
            <path d="M -200 1000 Q 400 1080 1200 1000" className="flow-line-anim" style={{ animationDelay: "-10s" }} />
          </g>
        </svg>
      </div>

      <div className="container-x relative flex flex-col items-center justify-center py-12 text-center sm:min-h-[calc(100svh-260px)] sm:py-20 md:py-28">
        <p className="eyebrow animate-rise gap-2 rounded-full border border-line bg-card/70 px-3.5 py-1.5 text-[12px] sm:gap-0 sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:py-0 sm:text-[13px]">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent sm:hidden" />
          Studio digital di Indonesia
        </p>

        <HeroTitle />

        <div className="animate-rise mt-6 flex w-full flex-col items-center gap-2.5 [animation-delay:340ms] sm:mt-9 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center sm:gap-3">
          <Link href="/kontak" className="btn btn-lg">
            Konsultasi gratis
          </Link>
          <Link href="/layanan" className="btn btn-lg btn-ghost">
            Lihat layanan<span className="hidden sm:inline"> &amp; harga</span>
          </Link>
        </div>

        <ul className="animate-rise mt-10 hidden flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-faint [animation-delay:440ms] sm:flex">
          <li>Tanpa biaya konsultasi</li>
          <li>Balasan di hari kerja</li>
          <li>Serah terima kode</li>
        </ul>
      </div>
    </section>
  );
}
