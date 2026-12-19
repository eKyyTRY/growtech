import Link from "next/link";
import { Icon } from "./Icon";
import type { Plan } from "@/lib/types";

const assurances = [
  ["Penawaran tertulis", "Ruang lingkup dan biaya jelas sebelum mulai."],
  ["Pembayaran bertahap", "Dibagi per tahap pekerjaan, bukan di muka."],
  ["Garansi perbaikan", "Bug dalam ruang lingkup ditangani sesuai periode garansi di penawaran."],
];

export function Pricing({ plans, showIntro = true }: { plans: Plan[]; showIntro?: boolean }) {
  return (
    <section id="harga" className="section-y relative overflow-hidden border-y border-line bg-soft">
      <div className="container-x relative">
        {showIntro && (
          <div className="mb-12 max-w-[680px]" data-reveal="0" data-reveal-dir="left">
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

        {plans.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="text-[14px] text-muted">
              Belum ada paket yang ditampilkan. Hubungi kami untuk penawaran khusus.
            </p>
          </div>
        ) : (
        <div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan, index) => {
            const highlighted = plan.highlighted;
            return (
              <article
                key={plan.id}
                className={`relative flex h-full flex-col overflow-hidden rounded-3xl p-6 transition-transform duration-300 md:p-7 ${
                  highlighted
                    ? "bg-[linear-gradient(160deg,#111111,#262626_55%,#0a0a0a)] text-white shadow-[0_24px_48px_-30px_rgba(0,0,0,0.45)] lg:-translate-y-3"
                    : "card card-hover"
                }`}
                data-reveal={index + 1}
                data-reveal-dir={highlighted ? "pop" : "up"}
              >
                <div className="relative mb-4 flex h-[22px] items-center">
                  {highlighted ? (
                    <span className="inline-flex w-max items-center rounded-full bg-white/12 px-2.5 py-1 font-mono text-[12px] font-semibold uppercase tracking-[0.1em] text-white">
                      DIREKOMENDASIKAN
                    </span>
                  ) : (
                    <span aria-hidden="true" className="h-[22px]" />
                  )}
                </div>

                <div className="relative">
                  <h3 className="text-[21px] font-bold tracking-[-0.03em]">{plan.name}</h3>
                  <p
                    className={`mt-1 min-h-[42px] text-[13px] leading-[1.55] ${
                      highlighted ? "text-white/75" : "text-muted"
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
                    className={`mt-1.5 font-mono text-[12px] uppercase tracking-[0.08em] ${
                      highlighted ? "text-white/75" : "text-faint"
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
                            ? "bg-signal text-accent-fg"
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
        )}

        <div className="mt-14 grid gap-4 border-t border-line pt-8 sm:grid-cols-3" data-reveal="0">
          {assurances.map(([title, description]) => (
            <div key={title} className="flex items-start gap-3">
              <span className="mt-0.5 grid size-8 flex-none place-items-center rounded-full bg-card text-accent">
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
          Harga contoh untuk gambaran awal. Penawaran resmi kami kirim setelah konsultasi.
        </p>
      </div>
    </section>
  );
}
