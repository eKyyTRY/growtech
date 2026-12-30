import Link from "next/link";
import { Icon } from "@/components/Icon";

const highlights = [
  {
    icon: "file",
    title: "Artikel & panduan",
    text: "Tulis dan rapikan konten blog.",
  },
  {
    icon: "layers",
    title: "Layanan & paket",
    text: "Atur penawaran dan halaman harga.",
  },
  {
    icon: "users",
    title: "Partner & testimoni",
    text: "Pantau pendaftar dan cerita klien.",
  },
  {
    icon: "chat",
    title: "Pesan masuk",
    text: "Tindak lanjuti lead dari formulir.",
  },
] as const;

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="auth-shell grid min-h-dvh bg-page lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]">
      <aside className="relative hidden overflow-hidden border-r border-line bg-accent p-10 text-accent-fg lg:flex lg:flex-col lg:justify-between xl:p-14">
        <div
          aria-hidden="true"
          className="pattern-dots pointer-events-none absolute inset-0 opacity-[0.16]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-28 size-80 rounded-full bg-accent-fg/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-24 size-96 rounded-full bg-accent-fg/[0.06] blur-3xl"
        />
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-28 h-[420px] w-[420px] opacity-25"
          viewBox="0 0 420 420"
          fill="none"
        >
          <g stroke="var(--accent-fg)" strokeWidth="1">
            <circle cx="210" cy="210" r="90" opacity="0.7" />
            <circle cx="210" cy="210" r="150" opacity="0.45" />
            <circle cx="210" cy="210" r="205" opacity="0.28" />
            <circle cx="210" cy="210" r="150" strokeDasharray="3 14" opacity="0.6" />
          </g>
          <circle cx="360" cy="210" r="4" fill="var(--accent-fg)" />
          <circle cx="210" cy="60" r="3" fill="var(--accent-fg)" opacity="0.7" />
        </svg>

        <div className="relative">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center text-[18px] font-extrabold tracking-[-0.03em]"
            >
              GrowTech<span className="opacity-60">.</span>
            </Link>
            <span className="rounded-full border border-accent-fg/20 bg-accent-fg/10 px-2.5 py-1 text-[12px] font-semibold text-accent-fg/80">
              Ruang Kerja
            </span>
          </div>

          <h2 className="mt-14 max-w-[14ch] text-[clamp(32px,3.4vw,46px)] font-extrabold leading-[1.05] tracking-[-0.04em] text-balance">
            Semua konten situs dalam satu ruang kerja.
          </h2>
          <p className="mt-4 max-w-[44ch] text-[14.5px] leading-[1.75] text-accent-fg/70">
            Kelola artikel, layanan, portofolio, hingga pesan klien tanpa berpindah
            antaralat.
          </p>

          <ul className="mt-9 grid max-w-[520px] gap-3 sm:grid-cols-2">
            {highlights.map((item) => (
              <li
                key={item.title}
                className="rounded-2xl border border-accent-fg/12 bg-accent-fg/[0.06] p-4 backdrop-blur-sm"
              >
                <span className="grid size-9 place-items-center rounded-xl border border-accent-fg/15 bg-accent-fg/10">
                  <Icon name={item.icon} size={16} />
                </span>
                <p className="mt-3 text-[13.5px] font-bold tracking-[-0.01em]">
                  {item.title}
                </p>
                <p className="mt-1 text-[12.5px] leading-[1.55] text-accent-fg/65">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex items-center gap-2 text-[12.5px] text-accent-fg/60">
          <Icon name="shield" size={15} />
          Akses terbatas untuk tim GrowTech · Sesi aman 7 hari
        </div>
      </aside>

      <section className="relative flex min-h-dvh flex-col px-5 py-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/"
            className="group inline-flex min-h-11 items-center gap-2.5 text-[13px] font-semibold text-muted transition-colors hover:text-ink"
          >
            <span className="grid size-9 place-items-center rounded-full border border-line bg-card transition-colors group-hover:border-accent-2">
              <Icon name="arrow-left" size={16} />
            </span>
            <span className="hidden sm:inline">Kembali ke situs</span>
          </Link>
          <span className="hidden items-center gap-2 text-[12px] font-medium text-faint sm:inline-flex">
            <span className="size-1.5 rounded-full bg-accent" />
            Panel admin
          </span>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center py-8">
          <div className="w-full max-w-[430px]">
            <div className="mb-6 flex items-center justify-between lg:hidden">
              <Link
                href="/"
                className="inline-flex min-h-11 items-center text-[17px] font-extrabold tracking-[-0.03em]"
              >
                GrowTech<span className="text-accent">.</span>
              </Link>
              <span className="text-[12px] font-medium text-faint">Ruang Kerja</span>
            </div>
            {children}
          </div>
        </div>

        <p className="text-center text-[12px] text-faint lg:text-left">
          GrowTech Innovation · Panel internal
        </p>
      </section>
    </main>
  );
}
