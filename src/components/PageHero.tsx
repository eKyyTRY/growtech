import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";
import { SectionDecor } from "./SiteBackdrop";

type Crumb = { label: string; href?: string };

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  actions,
  meta,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  crumbs: Crumb[];
  actions?: ReactNode;
  meta?: string[];
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="pattern-grid grid-fade-soft pointer-events-none absolute inset-0"
      />
      <SectionDecor />
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute inset-x-0 -top-28 h-72 opacity-70"
      />

      <div className="container-x relative pb-14 pt-10 md:pb-20 md:pt-14">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[13px] text-faint">
          {crumbs.map((crumb, index) => (
            <span key={`${crumb.label}-${index}`} className="inline-flex items-center gap-2">
              {index > 0 && <span className="text-faint">/</span>}
              {crumb.href ? (
                <Link href={crumb.href} className="inline-flex min-h-11 items-center transition-colors hover:text-ink">
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-medium text-muted">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="mt-6 grid items-end gap-10 xl:grid-cols-[minmax(0,820px)_auto] xl:justify-between">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-3 text-[clamp(34px,4.8vw,60px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-balance">
              {title}
            </h1>
            <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.75] text-muted">
              {description}
            </p>

            {actions && <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>}

            {meta && meta.length > 0 && (
              <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5 text-[13px] text-muted">
                {meta.map((item) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <Icon name="check" size={14} className="text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div
            aria-hidden="true"
            className="relative hidden h-[228px] w-[272px] flex-none rounded-2xl border border-line bg-card/80 p-5 shadow-[0_24px_48px_-40px_rgba(6,19,11,0.45)] backdrop-blur-sm xl:block"
          >
            <span className="spec-mark -left-[6px] -top-[6px]" />
            <span className="spec-mark -right-[6px] -top-[6px]" />
            <span className="spec-mark -bottom-[6px] -left-[6px]" />
            <span className="spec-mark -bottom-[6px] -right-[6px]" />
            <div className="pattern-dots absolute inset-0 rounded-2xl opacity-30" />

            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-center justify-between text-[12px] text-faint">
                <span className="inline-flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-accent" />
                  GrowTech
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-px w-4 bg-strong" />
                  <span className="h-px w-2 bg-line" />
                </span>
              </div>

              <svg viewBox="0 0 220 86" fill="none" className="relative w-full">
                <path d="M2 70 C 50 70, 52 30, 96 30 S 150 56, 218 14" stroke="var(--line)" strokeWidth="1.2" />
                <path d="M2 56 C 44 56, 58 66, 96 30" stroke="var(--strong)" strokeWidth="1.2" strokeDasharray="4 5" />
                <circle cx="96" cy="30" r="4.5" fill="var(--card)" stroke="var(--accent)" strokeWidth="1.6" />
                <circle cx="96" cy="30" r="1.6" fill="var(--accent)" />
                <circle cx="170" cy="34" r="3" fill="var(--card)" stroke="var(--strong)" strokeWidth="1.4" />
                <rect x="204" y="4" width="14" height="14" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
              </svg>

              <div className="flex items-center gap-2">
                <span className="h-1.5 flex-1 rounded-full bg-accent/70" />
                <span className="h-1.5 flex-1 rounded-full bg-soft" />
                <span className="h-1.5 w-8 rounded-full bg-soft" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
