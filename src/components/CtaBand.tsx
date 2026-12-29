import Link from "next/link";
import { Icon } from "./Icon";

const highlights = ["Tanpa komitmen", "Balasan di hari kerja", "Penawaran tertulis"];

export function CtaBand() {
  return (
    <section className="relative overflow-hidden border-y border-line bg-soft">
      <div aria-hidden="true" className="hidden h-12 border-b border-line sm:block">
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

          <p className="mt-4 text-[12.5px] leading-relaxed text-muted sm:hidden">
            Tanpa komitmen <span aria-hidden="true" className="mx-1.5 text-faint">·</span>{" "}
            Balasan di hari kerja
          </p>

          <div className="mt-6 w-full sm:hidden">
            <Link href="/kontak" className="btn h-12 w-full rounded-full">
              Konsultasi gratis
            </Link>
            <Link
              href="/harga"
              className="mt-1 inline-flex min-h-11 w-full items-center justify-center gap-1.5 text-[13px] font-semibold text-muted transition-colors hover:text-ink"
            >
              Lihat paket &amp; harga
              <Icon name="arrow" size={15} />
            </Link>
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
    </section>
  );
}
