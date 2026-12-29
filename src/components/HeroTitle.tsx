"use client";

import { useEffect, useState, type CSSProperties } from "react";

const slides = [
  {
    words: ["Website,", "aplikasi", "&", "cloud"],
    subtitle: "Kami buat website, aplikasi mobile, dan server untuk bisnis di Indonesia.",
  },
  {
    words: ["Website,", "toko", "online", "&", "sistem"],
    subtitle:
      "Toko online cepat dan rapi, lengkap dengan sistem yang siap membantu bisnis Anda.",
  },
  {
    words: ["Aplikasi", "mobile", "&", "server"],
    subtitle:
      "Aplikasi mobile yang nyaman, didukung server stabil untuk bisnis yang terus tumbuh.",
  },
];

const SWAP_INTERVAL = 1500;

export function HeroTitle() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setActive((index) => (index + 1) % slides.length);
    }, SWAP_INTERVAL);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <h1
        id="hero-title"
        className="mx-auto mt-4 max-w-[900px] text-[clamp(30px,8.2vw,36px)] font-bold leading-[1.08] tracking-[-0.035em] text-balance sm:mt-6 sm:text-[clamp(34px,5vw,64px)] sm:leading-[1.12]"
      >
        <span className="hero-rotator">
          {slides.map((slide, phraseIndex) => (
            <span
              key={slide.words.join(" ")}
              aria-hidden={phraseIndex !== active}
              className={`hero-rotator-phrase ${phraseIndex === active ? "is-active" : ""}`}
            >
              {slide.words.map((word, wordIndex) => (
                <span
                  key={word}
                  className="hero-rotator-word"
                  style={{ "--i": wordIndex } as CSSProperties}
                >
                  {word}
                </span>
              ))}
            </span>
          ))}
        </span>
        <span className="block">
          untuk bisnis <span className="text-accent">Anda.</span>
        </span>
      </h1>
      <span aria-hidden="true" className="mt-3 flex items-center justify-center gap-1.5 sm:mt-5">
        {slides.map((slide, index) => (
          <span
            key={slide.words.join(" ")}
            className={`hero-rotator-dot ${index === active ? "is-active" : ""}`}
          />
        ))}
      </span>
      <div className="hero-sub-rotator animate-rise mt-4 max-w-[44ch] text-balance text-[14.5px] leading-[1.65] text-muted [animation-delay:240ms] sm:mt-6 sm:max-w-[52ch] sm:text-[17px] sm:leading-[1.75]">
        {slides.map((slide, index) => (
          <p
            key={slide.words.join(" ")}
            aria-hidden={index !== active}
            className={`hero-sub-phrase ${index === active ? "is-active" : ""}`}
          >
            {slide.subtitle}
          </p>
        ))}
      </div>
    </>
  );
}
