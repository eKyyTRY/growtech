"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export function HeroVisual() {
  const frame = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);

  // Parallax ringan: bingkai bergeser dan foto mengecil saat halaman digulir.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const element = frame.current;
      const image = photo.current;
      if (!element || !image) return;
      const rect = element.getBoundingClientRect();
      const progress = Math.min(
        Math.max((window.innerHeight - rect.top) / (window.innerHeight + rect.height), 0),
        1
      );
      element.style.transform = `translate3d(0, ${(progress - 0.5) * 60}px, 0)`;
      image.style.transform = `scale(${1.2 - progress * 0.18})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="animate-rise relative mx-auto w-full max-w-[560px] pb-12 [animation-delay:120ms] sm:pb-16 lg:max-w-none">
      <div ref={frame} className="will-change-transform">
        <div className="laptop-scene relative">
          <div className="laptop-3d">
            <div className="laptop-lid relative rounded-[20px] bg-[conic-gradient(from_140deg,#6a6a6a,#161616_13%,#444_27%,#0c0c0c_42%,#5c5c5c_57%,#121212_72%,#3a3a3a_86%,#6a6a6a)] p-[3px] shadow-[0_30px_60px_-34px_rgba(6,10,4,0.55),0_12px_24px_-16px_rgba(6,10,4,0.4)]">
              <div className="relative rounded-[17px] bg-[#0b0b0b] px-[8px] pb-[9px] pt-[15px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-[7px] size-[5px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#9a9a9a,#222222)] ring-1 ring-black"
                />
                <div className="relative aspect-[3/2] overflow-hidden rounded-[8px] bg-alt">
                  <div ref={photo} className="absolute inset-0 will-change-transform">
                    <Image
                      src="/hero-team-growtech.jpg"
                      alt="Tim GrowTech Innovation berdiskusi di depan laptop"
                      fill
                      priority
                      fetchPriority="high"
                      sizes="(min-width: 1024px) 46vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(3,7,4,0.45),transparent_55%)]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(112deg,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0.03)_24%,transparent_44%,rgba(255,255,255,0.04)_76%,rgba(255,255,255,0.08)_100%)]"
                  />
                </div>
              </div>
            </div>

            <div aria-hidden="true" className="laptop-deck">
              <div className="laptop-deck-surface absolute inset-0 overflow-hidden rounded-[14px] border border-white/10">
                <span className="absolute inset-x-[4%] top-[1px] h-px bg-white/20" />
                <div className="absolute inset-x-[6%] top-[9%] grid gap-[clamp(2px,0.4vw,4px)]">
                  {[12, 12, 12, 10].map((count, row) => (
                    <div key={row} className="flex gap-[clamp(2px,0.4vw,4px)]">
                      {Array.from({ length: count }).map((_, key) => (
                        <span
                          key={key}
                          className="h-[clamp(6px,1.1vw,10px)] flex-1 rounded-[2px] bg-[#080a08] shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_1px_0_rgba(0,0,0,0.5)]"
                        />
                      ))}
                    </div>
                  ))}
                </div>
                <span className="absolute bottom-[9%] left-1/2 h-[17%] w-[30%] -translate-x-1/2 rounded-[5px] border border-white/10 bg-[#202420] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]" />
              </div>
              <span className="absolute left-1/2 top-0 h-[5px] w-[16%] -translate-x-1/2 rounded-b-[6px] bg-[#080808] shadow-[inset_0_-1px_0_rgba(255,255,255,0.08)]" />
            </div>
          </div>
          <div aria-hidden="true" className="laptop-floor-shadow" />
        </div>
      </div>
    </div>
  );
}
