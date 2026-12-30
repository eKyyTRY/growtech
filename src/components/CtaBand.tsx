import Link from "next/link";
import { Icon } from "./Icon";

const highlights = ["Tidak harus lanjut", "Balasan di hari kerja", "Penawaran tertulis"];

export function CtaBand() {
  return (
    <section className="relative overflow-hidden sm:border-y sm:border-line sm:bg-soft">
      <div className="px-4 pt-2 sm:hidden">
        <div className="relative overflow-hidden rounded-[26px] border border-line bg-footer p-6 text-footerfg">
          <div
            aria-hidden="true"
            className="pattern-dots pointer-events-none absolute inset-0 opacity-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-16 size-44 rounded-full bg-accent/25 blur-3xl"
          />
          <div className="relative">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-footerfg/70">
              Mulai Proyek
            </p>
            <h2 className="mt-2.5 text-[26px] font-extrabold leading-[1.12] tracking-[-0.035em] text-balance">
              Ada proyek yang sedang direncanakan?
            </h2>
            <p className="mt-3 text-[14px] leading-[1.65] text-footerfg/80">
              Kirim kebutuhan Anda lewat formulir atau WhatsApp. Kami balas dengan langkah
              pengerjaan, estimasi waktu, dan perkiraan biaya.
            </p>
            <p className="mt-3 text-[12.5px] leading-relaxed text-footerfg/70">
              Tidak harus lanjut <span aria-hidden="true" className="mx-1.5 text-footerfg/40">·</span>{" "}
              Balasan di hari kerja
            </p>
            <div className="mt-5 grid gap-2">
              <Link
                href="/kontak"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-footerfg px-5 text-[14px] font-semibold text-footer transition-colors hover:bg-footerfg/90"
              >
                Konsultasi gratis
                <Icon name="arrow" size={16} />
              </Link>
              <Link
                href="/harga"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-footerfg/25 bg-footerfg/5 px-5 text-[13.5px] font-semibold text-footerfg transition-colors hover:bg-footerfg/10"
              >
                Lihat paket &amp; harga
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden sm:block">
        <div aria-hidden="true" className="h-12 border-b border-line">
          <div className="pattern-dots h-full opacity-35" />
        </div>

        <div className="container-x relative py-10 sm:py-12 md:py-14">
          <div className="mx-auto flex max-w-[720px] flex-col items-start text-left sm:items-center sm:text-center">
            <p className="eyebrow mb-2.5 sm:hidden">Mulai Proyek</p>
            <h2 className="text-[clamp(25px,3.4vw,40px)] font-extrabold leading-[1.12] tracking-[-0.035em] text-balance">
              Ada proyek yang sedang direncanakan?
            </h2>
            <p className="mt-3 max-w-[52ch] text-[14px] leading-[1.65] text-muted md:text-[14.5px]">
              Kirim kebutuhan Anda lewat formulir atau WhatsApp. Kami balas dengan langkah
              pengerjaan, estimasi waktu, dan perkiraan biaya.
            </p>

            <div className="mt-4 hidden flex-wrap items-center justify-center gap-2 sm:flex">
              {highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center rounded-full border border-line bg-card px-3 py-1.5 text-[12px] font-medium text-muted"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-6 hidden flex-wrap items-center justify-center gap-2.5 sm:flex">
              <Link href="/kontak" className="btn btn-sm rounded-full">
                Konsultasi gratis
              </Link>
              <Link href="/harga" className="btn btn-ghost btn-sm rounded-full">
                Lihat paket &amp; harga
                <Icon name="arrow" size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
