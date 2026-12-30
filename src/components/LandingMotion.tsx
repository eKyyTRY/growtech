"use client";

import { useEffect, type ReactNode } from "react";

function useWheelInertia() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let target = 0;
    let position = 0;
    let lastTime = 0;

    function stop() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    }

    function advance(now: number) {
      frame = 0;
      if (Math.abs(window.scrollY - position) > 2) return;
      const elapsed = Math.max(0, now - lastTime);
      lastTime = now;
      position += (target - position) * (1 - Math.exp(-elapsed / 95));
      if (Math.abs(target - position) < 1) position = target;
      window.scrollTo({ top: position, behavior: "instant" });
      if (position !== target) frame = requestAnimationFrame(advance);
    }

    function wheel(event: WheelEvent) {
      if (
        reduced.matches ||
        !event.cancelable ||
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.deltaX ||
        !(event.target instanceof Element) ||
        !event.target.closest(".landing-page") ||
        event.target.closest('input, textarea, select, dialog, [role="dialog"], [data-no-inertia]')
      ) {
        stop();
        return;
      }
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
      const delta = event.deltaY * unit;
      if (!frame || (target - position) * delta < 0) {
        position = target = window.scrollY;
        lastTime = performance.now();
      }
      const limit = document.documentElement.scrollHeight - window.innerHeight;
      target = Math.max(0, Math.min(limit, target + delta));
      if (target === position) return;
      event.preventDefault();
      if (!frame) frame = requestAnimationFrame(advance);
    }

    window.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("pointerdown", stop);
    window.addEventListener("keydown", stop);
    reduced.addEventListener("change", stop);
    return () => {
      stop();
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("pointerdown", stop);
      window.removeEventListener("keydown", stop);
      reduced.removeEventListener("change", stop);
    };
  }, []);
}

export function LandingMotion({ children }: { children: ReactNode }) {
  useWheelInertia();

  return <main className="landing-page">{children}</main>;
}
