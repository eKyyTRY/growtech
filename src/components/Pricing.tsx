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

export function Pricing({ plans, showIntro = true }: { plans: Plan[]; showIntro?: boolean }) {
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
            className="mb-5 flex flex-col gap-5 md:mb-8 md:flex-row md:items-end md:justify-between"
            data-reveal="0"
            data-reveal-dir="left"
          >
            <div className="max-w-[680px]">
              <p className="eyebrow">Paket &amp; Harga</p>
              <h2 className="mt-3 text-[clamp(28px,3.6vw,46px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-balance">
                Pilih paket yang paling dekat dengan kebutuhan Anda.
              </h2>
              <p className="mt-3 hidden max-w-[56ch] text-[15.5px] leading-[1.7] text-muted md:block">
                Harga akhir mengikuti cakupan pekerjaan. Angka di bawah adalah perkiraan
                awal dan bisa menyesuaikan kebutuhan Anda.
              </p>
            </div>

            <div className="hidden flex-none items-center gap-3 rounded-2xl border border-line bg-page px-4 py-3 md:flex">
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
          /* Mobile: daftar ramping dengan garis pemisah. Desktop: grid 4 kolom. */
          <div className="border-t border-line md:grid md:grid-cols-2 md:gap-4 md:border-t-0 xl:grid-cols-4">
            {plans.map((plan, index) => (
              <article
                key={plan.id}
                className="group relative flex flex-col border-b border-line py-6 md:rounded-2xl md:border md:border-line md:bg-page md:p-6 md:transition md:duration-300 md:hover:border-strong"
                data-reveal={index + 1}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-5 top-0 hidden h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100 md:block"
                />

                <div className="hidden items-center justify-between md:flex">
                  <span className="text-[12.5px] font-semibold text-faint">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="grid size-9 place-items-center rounded-xl border border-line bg-card text-accent transition-colors group-hover:border-accent/40">
                    <Icon name={planIcons[index % planIcons.length]} size={17} />
                  </span>
                </div>

                <h3 className="text-[17px] font-bold tracking-[-0.025em] md:mt-4 md:text-[19px]">
                  {plan.name}
                </h3>
                <p className="mt-0.5 text-[13px] leading-[1.5] text-muted md:mt-1">
                  {plan.audience}
                </p>

                <div className="mt-3.5 flex flex-wrap items-baseline gap-x-1.5 md:mt-4">
                  <b className="text-[clamp(21px,5.4vw,24px)] font-extrabold leading-[1.12] tracking-[-0.035em] md:text-[clamp(24px,2.2vw,29px)]">
                    {plan.price}
                  </b>
                  {plan.price_note && (
                    <span className="text-[13px] text-faint md:text-[12.5px]">{plan.price_note}</span>
                  )}
                </div>

                {/* Mobile: fitur jadi chips ringkas. Desktop: daftar bullet. */}
                <ul className="mt-4 flex flex-wrap gap-1.5 md:hidden">
                  {plan.features.slice(0, 4).map((feature) => (
                    <li
                      key={feature}
                      className="rounded-full border border-line bg-page px-3 py-1.5 text-[12px] leading-none text-muted"
                    >
                      {feature}
                    </li>
                  ))}
                  {plan.features.length > 4 && (
                    <li className="rounded-full border border-line bg-page px-3 py-1.5 text-[12px] leading-none text-muted">
                      Lainnya...
                    </li>
                  )}
                </ul>

                <ul className="mt-5 hidden flex-1 content-start gap-2.5 md:grid">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-[13.5px] leading-[1.5] text-muted">
                      <Icon name="check" size={15} className="mt-0.5 flex-none text-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5">
                  <Link
                    href="/kontak"
                    className="inline-flex min-h-11 items-center justify-center rounded-full border border-line px-5 text-[13.5px] font-semibold text-ink transition-colors hover:border-strong hover:bg-soft md:hidden"
                  >
                    {plan.cta_label}
                  </Link>
                  <Link href="/kontak" className="btn group/cta hidden w-full md:inline-flex">
                    {plan.cta_label}
                    <Icon
                      name="arrow"
                      size={15}
                      className="transition-transform group-hover/cta:translate-x-1"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        <div
          className="mt-5 grid divide-y divide-line border-y border-line md:mt-6 md:grid-cols-3 md:gap-3 md:divide-y-0 md:border-0"
          data-reveal="0"
        >
          {assurances.map(([title, description], index) => (
            <div
              key={title}
              className="flex items-start gap-3 py-3.5 md:rounded-xl md:border md:border-line md:bg-page md:p-5"
            >
              <span className="grid size-7 flex-none place-items-center rounded-lg bg-accent-soft text-accent md:size-8">
                <Icon name={index === 2 ? "shield" : "check"} size={15} />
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
