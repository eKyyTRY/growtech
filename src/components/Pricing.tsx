import Link from "next/link";
import { Icon } from "./Icon";
import type { Plan } from "@/lib/types";

const assurances = [
  ["Penawaran tertulis", "Ruang lingkup dan biaya jelas sebelum mulai."],
  ["Pembayaran bertahap", "Dibagi per tahap pekerjaan, bukan di muka."],
  ["Garansi perbaikan", "Bug setelah rilis kami tangani tanpa biaya."],
];

export function Pricing({ plans, showIntro = true }: { plans: Plan[]; showIntro?: boolean }) {
  return (
    <section id="harga" className="section-y relative overflow-hidden border-y border-line bg-soft">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 dot-bg opacity-30" />
      </div>

      <div className="container-x relative">
        {showIntro && (
          <div className="mb-12 max-w-[680px]">
            <p className="eyebrow">Paket &amp; Harga</p>
            <h2 className="mt-4 text-[clamp(30px,3.9vw,48px)] font-extrabold leading-[1.08] tracking-[-0.04em] text-balance">
              Pilih paket sesuai tahap bisnis Anda.
            </h2>
            <p className="mt-4 max-w-[56ch] text-[16.5px] leading-[1.75] text-muted">
              Harga final mengikuti cakupan proyek. Angka di bawah adalah perkiraan awal
              yang bisa kami sesuaikan dengan kebutuhan Anda.
            </p>
          </div>
        )}

        <div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan, index) => {
            const highlighted = plan.highlighted;
            return (
              <article
                key={plan.id}
                className={`reveal relative flex h-full flex-col overflow-hidden rounded-3xl p-6 transition-transform duration-300 md:p-7 ${
                  highlighted
                    ? "bg-[linear-gradient(160deg,#111111,#262626_55%,#0a0a0a)] text-white shadow-[0_40px_80px_-40px_rgba(0,0,0,0.5)] lg:-translate-y-3"
                    : "card card-hover"
                }`}
                style={{ animationDelay: `${index * 70}ms` }}
              >
                {highlighted && (
                  <>
                    <div className="pointer-events-none absolute inset-0 grid-bg opacity-[0.06]" />
                    <div className="pointer-events-none absolute -right-10 -top-14 size-44 rounded-full bg-signal opacity-20 blur-3xl" />
                  </>
                )}

                <div className="relative mb-4 flex h-[22px] items-center">
                  {highlighted ? (
                    <span className="inline-flex w-max items-center gap-1.5 rounded-full bg-white/12 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-white">
                      <i className="size-1.5 animate-pulse-dot rounded-full bg-signal" />
                      PALING POPULER
                    </span>
                  ) : (
                    <span aria-hidden="true" className="h-[22px]" />
                  )}
                </div>

                <div className="relative">
                  <h3 className="text-[21px] font-bold tracking-[-0.03em]">{plan.name}</h3>
                  <p
                    className={`mt-1 min-h-[42px] text-[13px] leading-[1.55] ${
                      highlighted ? "text-white/60" : "text-muted"
                    }`}
                  >
                    {plan.audience}
                  </p>

                  <div className="mt-5 flex items-end gap-2">
                    <b className="text-[clamp(26px,2.6vw,32px)] font-extrabold leading-none tracking-[-0.04em]">
                      {plan.price}
                    </b>
                  </div>
                  <p
                    className={`mt-1.5 font-mono text-[10px] uppercase tracking-[0.08em] ${
                      highlighted ? "text-white/50" : "text-faint"
                    }`}
                  >
                    {plan.price_note || "sesuai kebutuhan"}
                  </p>
                </div>

                <ul
                  className={`relative my-6 grid gap-2.5 border-t pt-5 text-[13.5px] ${
                    highlighted ? "border-white/12" : "border-line"
                  }`}
                >
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span
                        className={`mt-0.5 grid size-[18px] flex-none place-items-center rounded-full ${
                          highlighted
                            ? "bg-signal text-[#0a0c05]"
                            : "bg-accent-soft text-accent"
                        }`}
                      >
                        <Icon name="check" size={10} />
                      </span>
                      <span className={highlighted ? "text-white/80" : "text-muted"}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/kontak"
                  className={`btn relative mt-auto w-full ${
                    highlighted ? "" : "btn-ghost"
                  }`}
                >
                  {plan.cta_label}
                </Link>
              </article>
            );
          })}
        </div>

        <div className="mt-14 grid gap-4 border-t border-line pt-8 sm:grid-cols-3">
          {assurances.map(([title, description]) => (
            <div key={title} className="flex items-start gap-3">
              <span className="mt-0.5 grid size-8 flex-none place-items-center rounded-full bg-card text-accent shadow-[0_8px_20px_-14px_rgba(9,11,20,0.5)]">
                <Icon name="check" size={14} />
              </span>
              <div>
                <h4 className="text-[14px] font-semibold">{title}</h4>
                <p className="mt-0.5 text-[12.5px] leading-[1.55] text-muted">{description}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-[12.5px] text-faint">
          Harga contoh untuk gambaran awal — penawaran resmi kami kirim setelah konsultasi.
        </p>
      </div>
    </section>
  );
}
