"use client";

import Link from "next/link";
import { useState } from "react";
import type { Faq } from "@/lib/types";
import { Icon } from "./Icon";

export function FaqSection({ faqs, showIntro = true }: { faqs: Faq[]; showIntro?: boolean }) {
  const [open, setOpen] = useState<number | null>(faqs[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="section-y relative overflow-hidden border-y border-line bg-soft"
    >
      <div className="container-x relative grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start" data-reveal="0" data-reveal-dir="left">
          {showIntro && (
            <>
              <p className="eyebrow">FAQ</p>
              <h2 className="mt-4 text-[clamp(30px,3.9vw,48px)] font-extrabold leading-[1.08] tracking-[-0.04em] text-balance">
                Pertanyaan yang sering diajukan.
              </h2>
              <p className="mt-4 max-w-[44ch] text-[16px] leading-[1.75] text-muted">
                Belum menemukan jawabannya? Tanya langsung, kami balas pada hari kerja.
              </p>
            </>
          )}

          <div
            className={`relative overflow-hidden rounded-3xl bg-[linear-gradient(150deg,#111111,#262626_60%,#0a0a0a)] p-6 text-white ${
              showIntro ? "mt-8" : ""
            }`}
          >
            <span className="relative grid size-10 place-items-center rounded-xl bg-white/10">
              <Icon name="chat" size={18} />
            </span>
            <h3 className="relative mt-4 text-[17px] font-bold leading-snug">
              Masih ada yang ingin ditanyakan?
            </h3>
            <p className="relative mt-1.5 text-[13px] leading-relaxed text-white/75">
              Konsultasi awal gratis untuk memetakan kebutuhan dan estimasi biaya.
            </p>
            <Link
              href="/kontak"
              className="relative mt-5 inline-flex min-h-11 items-center gap-2 text-[13px] font-semibold"
            >
              Diskusikan kebutuhan
              <Icon name="arrow" size={14} />
            </Link>
          </div>
        </div>

        <div className="grid gap-3">
          {faqs.length === 0 && (
            <div className="card p-8 text-center">
              <p className="text-[14px] text-muted">Belum ada pertanyaan yang ditambahkan.</p>
            </div>
          )}
          {faqs.map((faq, index) => {
            const isOpen = open === faq.id;
            return (
              <div
                key={faq.id}
                data-reveal={index + 1}
                className={`overflow-hidden rounded-2xl border bg-card transition-colors ${
                  isOpen ? "border-[color-mix(in_srgb,var(--accent)_38%,var(--line))]" : "border-line"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  className="flex w-full items-center justify-between gap-5 px-5 py-[18px] text-left text-[15.5px] font-semibold tracking-[-0.015em] transition-colors hover:text-accent md:px-6"
                >
                  {faq.question}
                  <span
                    className={`grid size-8 flex-none place-items-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "rotate-45 border-transparent bg-signal text-accent-fg"
                        : "border-line bg-soft text-muted"
                    }`}
                  >
                    <Icon name="plus" size={15} />
                  </span>
                </button>
                <div
                  id={`faq-panel-${faq.id}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[62ch] px-5 pb-5 text-[14px] leading-[1.75] text-muted md:px-6">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
