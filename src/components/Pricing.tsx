import Link from "next/link";
import { Icon } from "./Icon";
import { SectionDecor } from "./SiteBackdrop";
import type { Plan } from "@/lib/types";

const assurances = [
  ["Penawaran tertulis", "Ruang lingkup dan biaya jelas sebelum mulai."],
  ["Pembayaran bertahap", "Dibagi per tahap pekerjaan, tidak dibayar penuh di awal."],
  ["Garansi perbaikan", "Bug dalam ruang lingkup diperbaiki sesuai masa garansi di penawaran."],
];

const planIcons = ["rocket", "globe", "dashboard", "layers"];

function splitPrice(price: string) {
  const parts = price.split(/\s*[–—]\s*|\s+-\s+/);
  if (parts.length < 2) return { from: price, to: null };
  return { from: parts[0], to: parts.slice(1).join(" – ") };
}

function Money({ value }: { value: string }) {
  const match = value.match(/^(Rp)(.+)$/);
  if (!match) return <>{value}</>;
  return (
    <>
      <span className="mr-0.5 align-baseline text-[0.62em] font-bold tracking-normal opacity-70">
        {match[1]}
      </span>
      {match[2]}
    </>
  );
}

export function Pricing({ plans, showIntro = true }: { plans: Plan[]; showIntro?: boolean }) {
  const markedIndex = plans.findIndex((plan) => plan.highlighted);
  const featuredIndex = markedIndex >= 0 ? markedIndex : plans.length - 1;
  const gridLayout =
    plans.length === 1
      ? "md:grid-cols-1"
      : plans.length === 2
        ? "md:grid-cols-2"
        : plans.length === 3
          ? "md:grid-cols-2 xl:grid-cols-3"
          : "md:grid-cols-2 xl:grid-cols-4";

  return (
    <section
      id="harga"
      className={`relative overflow-hidden border-y border-line bg-card ${
        showIntro ? "section-y" : "py-8 md:py-12"
      }`}
    >
      <div aria-hidden="true" className="pattern-grid grid-fade-soft pointer-events-none absolute inset-0" />
      <SectionDecor />
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute inset-x-0 -top-32 h-80 opacity-60"
      />

      <div className="container-x relative">
        {showIntro && (
          <div
            className="mb-6 flex flex-col gap-5 md:mb-9 md:flex-row md:items-end md:justify-between"
  >
            <div className="max-w-[680px]">
              <p className="eyebrow inline-flex items-center gap-2">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                Paket &amp; Harga
              </p>
              <h2 className="mt-3 text-[clamp(28px,3.6vw,46px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-balance">
                Pilih paket yang paling dekat dengan kebutuhan Anda.
              </h2>
              <p className="mt-3 hidden max-w-[56ch] text-[15.5px] leading-[1.7] text-muted md:block">
                Harga akhir mengikuti cakupan pekerjaan. Angka di bawah adalah perkiraan
                awal dan bisa menyesuaikan kebutuhan Anda.
              </p>
            </div>

            <div className="hidden flex-none items-center gap-3 rounded-2xl border border-line bg-card/80 px-4 py-3 backdrop-blur-sm md:flex">
              <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
                <Icon name="shield" size={18} />
              </span>
              <span className="text-[12.5px] leading-snug text-muted">
                <b className="block text-[13px] font-semibold text-ink">Rincian jelas sejak awal</b>
                Estimasi dikirim sebelum kontrak.
              </span>
            </div>
          </div>
        )}

        {plans.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="text-[14px] text-muted">
              Belum ada paket yang ditampilkan. Hubungi kami untuk penawaran khusus.
            </p>
          </div>
        ) : (
          <>
            {plans.length > 1 && (
              <p className="mb-3 flex items-center gap-2 text-[12px] font-medium text-faint md:hidden">
                <Icon name="arrow" size={13} />
                Geser untuk melihat paket lainnya
              </p>
            )}
            <div className={`pricing-track flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain pb-1 [scrollbar-width:none] md:grid md:gap-4 md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden ${gridLayout}`}>
            {plans.map((plan, index) => {
              const isFeatured = index === featuredIndex;
              const { from, to } = splitPrice(plan.price);
              const chip = isFeatured ? "border-accent-fg/15 bg-accent-fg/10 text-accent-fg/85" : "border-line bg-card/80 text-muted";
              const mutedText = isFeatured ? "text-accent-fg/70" : "text-muted";
              const faintText = isFeatured ? "text-accent-fg/55" : "text-faint";
              const borderLine = isFeatured ? "border-accent-fg/15" : "border-line";

              return (
                <article
                  key={plan.id}
                  className={`group relative flex w-[85%] min-w-0 flex-none snap-start flex-col overflow-hidden rounded-[26px] border p-5 transition-[border-color,box-shadow,transform] duration-300 motion-safe:hover:-translate-y-1 sm:p-6 md:w-auto xl:p-5 2xl:p-6 ${
                    isFeatured
                      ? "border-accent bg-accent text-accent-fg shadow-[0_32px_70px_-38px_rgba(0,0,0,0.65)] hover:shadow-[0_38px_80px_-36px_rgba(0,0,0,0.7)]"
                      : "border-line bg-gradient-to-b from-card to-page hover:border-strong hover:shadow-[0_26px_60px_-34px_rgba(0,0,0,0.4)]"
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`pattern-dots pointer-events-none absolute inset-0 opacity-[0.14] ${isFeatured ? "invert" : ""}`}
                  />
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-16 -top-20 size-44 rounded-full blur-2xl transition-opacity duration-500 ${
                      isFeatured ? "bg-accent-fg/10" : "bg-accent-soft opacity-0 group-hover:opacity-80"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-6 top-0 h-px origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 ${
                      isFeatured ? "bg-accent-fg/50" : "bg-accent"
                    }`}
                  />

                  <div className="relative flex items-center justify-between gap-3">
                    <span className="flex min-w-0 items-center gap-2">
                      <span className={`text-[12px] font-semibold tabular-nums tracking-[0.12em] ${faintText}`}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {isFeatured && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-fg/20 bg-accent-fg/10 px-2.5 py-1 text-[12px] font-semibold leading-none text-accent-fg">
                          <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
                          {plan.highlighted ? "Pilihan populer" : "Dibuat khusus"}
                        </span>
                      )}
                    </span>
                    <span
                      className={`grid size-10 flex-none place-items-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${
                        isFeatured
                          ? "border-accent-fg/15 bg-accent-fg/10 text-accent-fg"
                          : "border-line bg-card text-accent"
                      }`}
                    >
                      <Icon name={planIcons[index % planIcons.length]} size={18} />
                    </span>
                  </div>

                  <h3 className="relative mt-4 text-[19px] font-bold tracking-[-0.03em] md:text-[20px]">
                    {plan.name}
                  </h3>
                  <p className={`relative mt-1 text-[13px] leading-[1.5] md:min-h-[39px] ${mutedText}`}>
                    {plan.audience}
                  </p>

                  <div className={`relative mt-5 border-t border-dashed pt-4 ${borderLine}`}>
                    <p className={`text-[12px] font-semibold uppercase tracking-[0.12em] ${faintText}`}>
                      {to ? "Estimasi proyek" : "Biaya"}
                    </p>
                    <div className="mt-1.5">
                      <b className="block text-[clamp(26px,2.4vw,32px)] font-extrabold leading-[1.05] tracking-[-0.04em] tabular-nums">
                        <Money value={from} />
                      </b>
                      {(to || plan.price_note) && (
                        <span className="mt-1 flex flex-wrap items-baseline gap-x-1.5">
                          {to && (
                            <span className={`text-[17px] font-bold leading-tight tracking-[-0.025em] tabular-nums ${isFeatured ? "text-accent-fg" : "text-ink"}`}>
                              <span className={`mr-1 font-medium ${faintText}`}>–</span>
                              <Money value={to} />
                            </span>
                          )}
                          {plan.price_note && (
                            <span className={`text-[12.5px] font-medium ${faintText}`}>
                              {plan.price_note}
                            </span>
                          )}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Mobile: fitur jadi chips ringkas. Desktop: daftar centang. */}
                  <ul className="relative mt-4 flex flex-wrap gap-1.5 md:hidden">
                    {plan.features.slice(0, 4).map((feature) => (
                      <li
                        key={feature}
                        className={`rounded-full border px-2.5 py-1.5 text-[12px] leading-none ${chip}`}
                      >
                        {feature}
                      </li>
                    ))}
                    {plan.features.length > 4 && (
                      <li className={`rounded-full border px-2.5 py-1.5 text-[12px] leading-none ${chip}`}>
                        +{plan.features.length - 4} lainnya
                      </li>
                    )}
                  </ul>

                  <ul className="relative mt-5 hidden flex-1 content-start gap-2.5 md:grid">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className={`flex items-start gap-2.5 text-[13.5px] leading-[1.45] ${isFeatured ? "text-accent-fg/80" : "text-muted"}`}
                      >
                        <span
                          className={`mt-px grid size-[18px] flex-none place-items-center rounded-full ${
                            isFeatured ? "bg-accent-fg/15 text-accent-fg" : "bg-accent-soft text-accent"
                          }`}
                        >
                          <Icon name="check" size={11} />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="relative mt-auto pt-6">
                    <Link
                      href={`/harga/${plan.slug}`}
                      className={`group/cta flex min-h-12 w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-[12px] font-semibold leading-tight transition-colors sm:px-4 2xl:text-[12.5px] ${
                        isFeatured
                          ? "border-transparent bg-accent-fg text-accent hover:bg-accent-fg/90"
                          : "border-transparent bg-accent text-accent-fg hover:bg-accent-2"
                      }`}
                    >
                      <span className="min-w-0 text-left">{plan.cta_label}</span>
                      <span
                        className={`grid size-7 flex-none place-items-center rounded-full transition-transform duration-300 group-hover/cta:translate-x-0.5 ${
                          isFeatured ? "bg-accent/10 text-accent" : "bg-accent-fg/10 text-accent-fg"
                        }`}
                      >
                        <Icon name="arrow" size={13} />
                      </span>
                    </Link>
                  </div>
                </article>
              );
            })}
            </div>
          </>
        )}

        <div
          className="mt-6 grid overflow-hidden rounded-[22px] border border-line bg-page/70 backdrop-blur-sm md:grid-cols-3"
>
          {assurances.map(([title, description], index) => (
            <div
              key={title}
              className={`flex items-start gap-3 p-4 md:p-5 ${
                index > 0 ? "border-t border-line md:border-l md:border-t-0" : ""
              }`}
            >
              <span className="grid size-9 flex-none place-items-center rounded-xl bg-accent-soft text-accent">
                <Icon name={index === 2 ? "shield" : "check"} size={16} />
              </span>
              <div>
                <h4 className="text-[13.5px] font-semibold md:text-[14px]">{title}</h4>
                <p className="mt-0.5 text-[12px] leading-[1.5] text-muted md:text-[12.5px] md:leading-[1.55]">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-4 text-center text-[12px] text-faint md:mt-5 md:text-[12.5px]">
          Harga di atas perkiraan awal. Penawaran resmi kami kirim setelah diskusi.
        </p>
      </div>
    </section>
  );
}
