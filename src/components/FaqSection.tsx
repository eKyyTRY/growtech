"use client";

import Link from "next/link";
import { useState } from "react";
import type { Faq } from "@/lib/types";
import { Icon } from "./Icon";
import { SectionDecor } from "./SiteBackdrop";

function FaqBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="faq-side-col absolute left-[clamp(24px,4.6vw,64px)] top-1/2 hidden -translate-y-1/2 xl:block">
        <div className="faq-aura absolute left-1/2 top-1/2 aspect-square w-[150%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" />
        <svg viewBox="0 0 220 300" fill="none" className="relative w-full">
          <circle cx="110" cy="150" r="104" stroke="var(--line)" strokeWidth="1" />
          <circle
            cx="110"
            cy="150"
            r="76"
            stroke="var(--strong)"
            strokeWidth="1"
            strokeDasharray="2 10"
            opacity="0.55"
            className="orbit-spin orbit-spin-a"
            style={{ transformOrigin: "110px 150px" }}
          />
          <circle cx="110" cy="150" r="46" stroke="var(--line)" strokeWidth="1" />
          <circle cx="214" cy="150" r="4" fill="var(--card)" stroke="var(--strong)" strokeWidth="1.4" />
          <circle cx="110" cy="46" r="3" fill="var(--accent)" opacity="0.7" />
          <text
            x="110"
            y="184"
            textAnchor="middle"
            fontSize="96"
            fontWeight="800"
            letterSpacing="-4"
            fill="var(--strong)"
            opacity="0.26"
          >
            ?
          </text>
          <g className="faq-float">
            <rect
              x="6"
              y="28"
              width="34"
              height="34"
              rx="10"
              transform="rotate(-10 23 45)"
              stroke="var(--strong)"
              strokeWidth="1.2"
              opacity="0.5"
            />
          </g>
          <g className="faq-float" style={{ animationDelay: "-3s" }}>
            <rect
              x="176"
              y="232"
              width="22"
              height="22"
              rx="7"
              transform="rotate(14 187 243)"
              stroke="var(--line)"
              strokeWidth="1.2"
            />
            <circle cx="187" cy="243" r="3" fill="var(--accent)" opacity="0.5" />
          </g>
          <path d="M172 76h16M180 68v16" stroke="var(--strong)" strokeWidth="1" opacity="0.5" />
        </svg>
      </div>

      <div className="faq-side-col absolute right-[clamp(24px,4.6vw,64px)] top-1/2 hidden -translate-y-1/2 xl:block">
        <div className="faq-aura-blue absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" />
        <svg viewBox="0 0 220 300" fill="none" className="relative w-full">
          <path
            d="M58 62h104a28 28 0 0 1 28 28v62a28 28 0 0 1-28 28h-42l-30 26v-26H58a28 28 0 0 1-28-28V90a28 28 0 0 1 28-28z"
            stroke="var(--strong)"
            strokeWidth="1.2"
            opacity="0.45"
          />
          <circle cx="84" cy="122" r="6" fill="var(--strong)" opacity="0.55" />
          <circle cx="110" cy="122" r="6" fill="var(--strong)" opacity="0.35" />
          <circle cx="136" cy="122" r="6" fill="var(--strong)" opacity="0.2" />
          <circle cx="152" cy="236" r="54" stroke="var(--line)" strokeWidth="1" />
          <circle
            cx="152"
            cy="236"
            r="34"
            stroke="var(--strong)"
            strokeWidth="1"
            strokeDasharray="2 9"
            opacity="0.5"
            className="orbit-spin orbit-spin-d"
            style={{ transformOrigin: "152px 236px" }}
          />
          <circle cx="206" cy="236" r="3.5" fill="var(--card)" stroke="var(--strong)" strokeWidth="1.2" />
          <g className="faq-float" style={{ animationDelay: "-2s" }}>
            <circle cx="26" cy="206" r="12" stroke="var(--line)" strokeWidth="1.2" />
            <circle cx="26" cy="206" r="4" fill="var(--accent)" opacity="0.45" />
          </g>
          <path d="M186 40h14M193 33v14" stroke="var(--strong)" strokeWidth="1" opacity="0.5" />
        </svg>
      </div>
    </div>
  );
}

export function FaqSection({ faqs, showIntro = true }: { faqs: Faq[]; showIntro?: boolean }) {
  const [open, setOpen] = useState<number | null>(faqs[0]?.id ?? null);

  return (
    <section
      id="faq"
      className={`relative overflow-x-clip border-y border-line bg-soft ${
        showIntro ? "section-y" : "py-8 md:py-10"
      }`}
    >
      <SectionDecor />
      <div className="container-x relative">
        <FaqBackdrop />
        <div className="mx-auto max-w-[920px]">
          {showIntro && (
            <div className="mb-7 max-w-[600px]" data-reveal="0">
              <p className="eyebrow inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-accent" />
                FAQ
              </p>
              <h2 className="mt-3 text-[clamp(28px,3.2vw,42px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-balance">
                Pertanyaan yang sering diajukan.
              </h2>
              <p className="mt-3 max-w-[48ch] text-[15px] leading-[1.7] text-muted">
                Belum ada jawaban yang cocok? Tanya langsung, kami balas di hari kerja.
              </p>
            </div>
          )}

          <div
            className="relative overflow-hidden rounded-[22px] border border-line bg-card shadow-[0_24px_60px_-50px_rgba(0,0,0,0.4)]"
            data-reveal="1"
          >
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
                  className={`relative border-line transition-colors ${
                    index > 0 ? "border-t" : ""
                  } ${isOpen ? "bg-soft/50" : ""}`}
                >
                  {isOpen && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-accent"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    className="group grid min-h-[52px] w-full grid-cols-[20px_minmax(0,1fr)_32px] items-start gap-x-3 px-4 py-3.5 text-left transition-colors hover:bg-soft/50 md:gap-x-4 md:px-5"
                  >
                    <span
                      className={`pt-0.5 text-[12px] font-semibold tabular-nums tracking-[0.04em] transition-colors ${
                        isOpen ? "text-accent" : "text-faint"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`text-[14.5px] font-semibold leading-snug tracking-[-0.015em] transition-colors md:text-[15px] ${
                        isOpen ? "text-ink" : "text-ink group-hover:text-accent"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <span
                      className={`grid size-8 flex-none place-items-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 border-transparent bg-accent text-accent-fg"
                          : "border-line bg-card text-muted group-hover:border-accent-2"
                      }`}
                    >
                      <Icon name="plus" size={13} />
                    </span>
                  </button>
                  <div
                    id={`faq-panel-${faq.id}`}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="grid grid-cols-[20px_minmax(0,1fr)_32px] gap-x-3 px-4 pb-4 md:gap-x-4 md:px-5">
                        <span aria-hidden="true" />
                        <p className="max-w-[68ch] text-[13.5px] leading-[1.7] text-muted">
                          {faq.answer}
                        </p>
                        <span aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            className="mt-4 flex flex-col gap-3 rounded-2xl border border-line bg-card px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between md:px-5"
            data-reveal="2"
          >
            <div className="flex items-center gap-3">
              <span className="grid size-9 flex-none place-items-center rounded-xl bg-accent-soft text-accent">
                <Icon name="chat" size={16} />
              </span>
              <p className="text-[13px] leading-snug text-muted">
                <span className="font-semibold text-ink">
                  Belum ada jawaban yang cocok?
                </span>{" "}
                Konsultasi awal gratis untuk memetakan kebutuhan dan estimasi biaya.
              </p>
            </div>
            <Link href="/kontak" className="link-arrow group shrink-0">
              Tanya lewat kontak
              <span className="arrow-dot">
                <Icon name="arrow" size={14} />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
