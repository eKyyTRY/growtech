import Link from "next/link";
import { Icon } from "./Icon";
import type { Service } from "@/lib/types";

export function Services({
  services,
  showIntro = true,
}: {
  services: Service[];
  showIntro?: boolean;
}) {
  return (
    <section id="layanan" className="section-y relative overflow-hidden">
      <div className="container-x">
        {showIntro && (
          <div className="mb-12 grid items-end gap-8 lg:grid-cols-[1fr_auto]">
            <div className="max-w-[680px]">
              <p className="eyebrow">Layanan Kami</p>
              <h2 className="mt-4 text-[clamp(30px,3.9vw,48px)] font-extrabold leading-[1.08] tracking-[-0.04em] text-balance">
                Satu tim untuk seluruh kebutuhan digital Anda.
              </h2>
              <p className="mt-4 max-w-[56ch] text-[16.5px] leading-[1.75] text-muted">
                Dari landing page hingga sistem yang melayani ribuan pengguna — strategi,
                desain, pengembangan, dan perawatan dalam satu alur kerja.
              </p>
            </div>
            <Link href="/layanan" className="link-arrow group">
              Semua layanan
              <span className="arrow-dot">
                <Icon name="arrow" size={15} />
              </span>
            </Link>
          </div>
        )}

        <div className="grid gap-5 md:grid-cols-2">
          {services.map((service, index) => (
            <article
              key={service.id}
              className="reveal group card card-hover relative overflow-hidden p-7 md:p-8"
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <div className="pointer-events-none absolute -right-20 -top-24 size-56 rounded-full bg-signal opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-25" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--accent),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative flex items-start justify-between gap-4">
                <span className="icon-tile">
                  <Icon name={service.icon} size={22} />
                </span>
                <span className="font-mono text-[10px] font-semibold tabular-nums tracking-[0.14em] text-faint">
                  0{index + 1}
                </span>
              </div>

              <h3 className="relative mt-6 text-[21px] font-bold tracking-[-0.03em]">
                {service.title}
              </h3>
              <p className="relative mt-2.5 max-w-[46ch] text-[14.5px] leading-[1.7] text-muted">
                {service.description}
              </p>

              <div className="relative mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-line bg-soft/70 px-2.5 py-[3px] font-mono text-[10px] font-medium text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href="/layanan"
                  aria-label={`Pelajari ${service.title}`}
                  className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors group-hover:border-transparent group-hover:bg-signal group-hover:text-[#0a0c05]"
                >
                  <Icon name="arrow-ur" size={15} />
                </Link>
              </div>
            </article>
          ))}

          <Link
            href="/harga"
            className="group relative col-span-full flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl bg-[linear-gradient(120deg,#0d0d0d,#242424_55%,#0a0a0a)] p-7 text-white transition-transform duration-300 hover:-translate-y-1 sm:flex-row sm:items-center md:p-8"
          >
            <div className="pointer-events-none absolute inset-0 grid-bg opacity-[0.07]" />
            <div className="pointer-events-none absolute -right-10 -top-16 size-52 rounded-full bg-signal opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-30" />
            <div className="relative">
              <p className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-white/50">
                Transparan sejak awal
              </p>
              <h3 className="mt-2 text-[22px] font-bold tracking-[-0.03em]">
                Lihat paket &amp; estimasi biaya
              </h3>
            </div>
            <span className="relative inline-flex items-center gap-3 text-[13px] font-semibold">
              Bandingkan paket
              <span className="grid size-10 place-items-center rounded-full bg-white/10 transition-transform group-hover:translate-x-1 group-hover:bg-white/20">
                <Icon name="arrow" size={17} />
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
