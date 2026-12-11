import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";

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
    <section className="relative isolate overflow-hidden border-b border-line">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 hero-glow opacity-80" />
        <div className="absolute inset-0 grid-bg mask-fade opacity-50" />
      </div>

      <div className="container-x pb-14 pt-10 md:pb-20 md:pt-14">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-faint">
          {crumbs.map((crumb, index) => (
            <span key={`${crumb.label}-${index}`} className="inline-flex items-center gap-2">
              {index > 0 && <span className="text-line">/</span>}
              {crumb.href ? (
                <Link href={crumb.href} className="transition-colors hover:text-ink">
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-medium text-muted">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="mt-8 max-w-[820px]">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 text-[clamp(34px,4.8vw,60px)] font-extrabold leading-[1.04] tracking-[-0.045em] text-balance">
            {title}
          </h1>
          <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.75] text-muted">
            {description}
          </p>

          {actions && <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>}

          {meta && meta.length > 0 && (
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5 font-mono text-[10.5px] uppercase tracking-[0.06em] text-muted">
              {meta.map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <span className="grid size-4 place-items-center rounded-full bg-accent-soft text-accent">
                    <Icon name="check" size={9} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
