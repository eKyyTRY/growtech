"use client";

import Link from "next/link";
import { useState } from "react";
import type { Faq } from "@/lib/types";
import { Icon } from "./Icon";
import { SectionDecor } from "./SiteBackdrop";

export function FaqSection({ faqs, showIntro = true }: { faqs: Faq[]; showIntro?: boolean }) {
  const [open, setOpen] = useState<number | null>(faqs[0]?.id ?? null);

  return (
    <section
      id="faq"
      className={`relative overflow-x-clip border-y border-line bg-soft ${
        showIntro ? "section-y" : "py-10 md:py-14"
      }`}
    >
      <SectionDecor />
      <div className="container-x relative grid gap-8 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[minmax(0,380px)_minmax(0,1fr)] xl:gap-16">
        <div className="self-start" data-reveal="0" data-sticky-col suppressHydrationWarning>
          {showIntro && (
            <>
              <p className="eyebrow">FAQ</p>
              <h2 className="mt-3 text-[clamp(28px,3.2vw,42px)] font-extrabold leading-[1.08] tracking-[-0.04em] text-balance">
                Pertanyaan yang sering diajukan.
              </h2>
              <p className="mt-3 max-w-[42ch] text-[15px] leading-[1.7] text-muted">
                Belum ada jawaban yang cocok? Tanya langsung, kami balas di hari kerja.
              </p>
            </>
          )}

          <div
            className={`rounded-2xl border border-line bg-card p-5 ${
              showIntro ? "mt-6" : ""
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Icon name="chat" size={18} className="flex-none text-accent" />
              <h3 className="text-[15px] font-bold leading-snug">
                Belum ada jawaban yang cocok?
              </h3>
            </div>
            <p className="mt-2 text-[13px] leading-relaxed text-muted">
              Konsultasi awal gratis untuk memetakan kebutuhan dan estimasi biaya.
            </p>
            <Link
              href="/kontak"
              className="mt-3.5 inline-flex min-h-11 items-center gap-2 text-[13px] font-semibold text-accent hover:underline"
            >
              Tanya lewat kontak
              <Icon name="arrow" size={14} />
            </Link>
          </div>
        </div>

        <div className="self-start overflow-hidden rounded-2xl border border-line bg-card">
          {faqs.length === 0 && (
            <p className="px-5 py-8 text-center text-[14px] text-muted">
              Belum ada pertanyaan yang ditambahkan.
            </p>
          )}
          {faqs.map((faq, index) => {
            const isOpen = open === faq.id;
            return (
              <div
                key={faq.id}
                data-reveal={index + 1}
                suppressHydrationWarning
                className={`border-line transition-colors ${
                  index > 0 ? "border-t" : ""
                } ${isOpen ? "bg-soft/40" : ""}`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  className="flex min-h-[54px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left text-[14.5px] font-semibold leading-snug tracking-[-0.01em] transition-colors hover:bg-soft/50 hover:text-accent md:px-6"
                >
                  {faq.question}
                  <span
                    className={`grid size-7 flex-none place-items-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "rotate-45 border-transparent bg-signal text-accent-fg"
                        : "border-line bg-soft text-muted"
                    }`}
                  >
                    <Icon name="plus" size={14} />
                  </span>
                </button>
                <div
                  id={`faq-panel-${faq.id}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[68ch] px-5 pb-4 text-[13.5px] leading-[1.7] text-muted md:px-6">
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
