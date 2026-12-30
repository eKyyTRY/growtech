"use client";

import { useEffect, useState } from "react";
import { whatsappLink, whatsappLinkWithMessage, WHATSAPP_DEFAULT_MESSAGE } from "@/lib/site";
import type { SiteSettings } from "@/lib/settings";
import { Icon } from "./Icon";
import { BrandLogo } from "./BrandLogo";

export function FloatingWhatsApp({ settings }: { settings?: SiteSettings }) {
  const waLink = whatsappLinkWithMessage(WHATSAPP_DEFAULT_MESSAGE, settings?.whatsapp || undefined);
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [nearFooter, setNearFooter] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 140);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setNearFooter(entry.isIntersecting);
        if (entry.isIntersecting) setOpen(false);
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`fixed bottom-5 right-4 z-[100] flex flex-col items-end gap-3 transition-all duration-500 sm:bottom-6 sm:right-6 ${
        visible && !nearFooter
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {open && (
        <div className="animate-drop w-[calc(100vw-32px)] max-w-[330px] overflow-hidden rounded-2xl border border-line bg-card shadow-[0_30px_70px_-30px_rgba(10,12,6,0.45)]">
          <div className="relative overflow-hidden bg-[#0f0f0f] px-4 py-4 text-white">
            <div className="relative flex items-center gap-3">
              <BrandLogo size={40} />
              <div className="min-w-0 flex-1">
                <b className="block text-[13.5px] font-semibold">GrowTech</b>
                <span className="block text-[12px] text-white/90">
                  Konsultasi via WhatsApp
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup chat"
                className="grid size-11 place-items-center rounded-xl text-white/90 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Icon name="x" size={15} />
              </button>
            </div>
          </div>

          <div className="p-4">
            <div className="rounded-xl rounded-tl-sm bg-soft px-3.5 py-2.5 text-[13px] leading-relaxed text-ink">
              Halo, ada yang bisa kami bantu? Ceritakan kebutuhan proyek Anda.
            </div>
            <p className="mt-2 text-[12px] text-faint">
              Konsultasi awal gratis, tidak harus lanjut kerja sama
            </p>
            <a
              href={waLink}
              target="_blank"
              rel="noreferrer"
              className="btn btn-sm mt-4 w-full"
            >
              <Icon name="whatsapp" size={16} />
              Mulai chat
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-label={open ? "Tutup chat WhatsApp" : "Chat WhatsApp"}
        className="group relative grid size-14 place-items-center rounded-full bg-signal text-accent-fg shadow-[0_12px_24px_-16px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:scale-105 active:scale-95"
      >
        <Icon name={open ? "x" : "whatsapp"} size={26} />
      </button>
    </div>
  );
}
