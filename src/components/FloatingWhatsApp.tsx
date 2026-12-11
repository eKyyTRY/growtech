"use client";

import { useEffect, useState } from "react";
import { SITE, whatsappLink } from "@/lib/site";
import { Icon } from "./Icon";

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);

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

  return (
    <div
      className={`fixed bottom-5 right-4 z-[100] flex flex-col items-end gap-3 transition-all duration-500 sm:bottom-6 sm:right-6 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {open && (
        <div className="animate-drop w-[calc(100vw-32px)] max-w-[330px] overflow-hidden rounded-2xl border border-line bg-card shadow-[0_30px_70px_-30px_rgba(10,12,6,0.45)]">
          <div className="relative overflow-hidden bg-[#0a0c06] px-4 py-4 text-white">
            <div className="pointer-events-none absolute -right-8 -top-10 size-28 rounded-full bg-signal opacity-20 blur-2xl" />
            <div className="relative flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-signal text-[14px] font-bold text-[#0a0c05]">
                G
              </span>
              <div className="min-w-0 flex-1">
                <b className="block text-[13.5px] font-semibold">GrowTech</b>
                <span className="flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-white/50">
                  <i className="size-1.5 animate-pulse-dot rounded-full bg-signal" />
                  Online · balas cepat
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup chat"
                className="grid size-7 place-items-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Icon name="x" size={15} />
              </button>
            </div>
          </div>

          <div className="p-4">
            <div className="rounded-xl rounded-tl-sm bg-soft px-3.5 py-2.5 text-[13px] leading-relaxed text-ink">
              Halo, ada yang bisa kami bantu? Ceritakan kebutuhan proyek Anda.
            </div>
            <p className="mt-2 font-mono text-[9.5px] uppercase tracking-[0.06em] text-faint">
              Konsultasi awal gratis · tanpa komitmen
            </p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="btn btn-sm mt-4 w-full"
            >
              <Icon name="whatsapp" size={16} />
              Mulai Chat
            </a>
            <p className="mt-2 text-center font-mono text-[9.5px] text-faint">
              {SITE.whatsappDisplay}
            </p>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-label={open ? "Tutup chat WhatsApp" : "Chat WhatsApp"}
        className="group relative grid size-14 place-items-center rounded-full bg-signal text-[#0a0c05] shadow-[0_20px_45px_-18px_var(--glow)] transition-transform duration-300 hover:scale-105 active:scale-95"
      >
        {!open && (
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 animate-ping rounded-full bg-signal opacity-20 [animation-duration:2.8s]"
          />
        )}
        <Icon name={open ? "x" : "whatsapp"} size={26} />
        {!open && (
          <span className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-ink text-[10px] font-bold text-surface ring-2 ring-surface">
            1
          </span>
        )}
      </button>
    </div>
  );
}
