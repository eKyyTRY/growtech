"use client";

import { Icon } from "./Icon";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="group inline-flex min-h-11 items-center gap-2 text-[12.5px] text-white/75 transition-colors hover:text-white"
    >
      Kembali ke atas
      <span className="grid size-9 place-items-center rounded-full border border-white/30 transition-colors group-hover:border-white/60 group-hover:bg-white/10">
        <Icon name="arrow" size={13} className="-rotate-90" />
      </span>
    </button>
  );
}
