"use client";

import { useEffect } from "react";

const REVEAL_SELECTOR = "[data-reveal], .reveal";
const GROUP_SELECTOR = "[data-reveal-group]";
const STAGGER_MS = 70;
const MAX_STAGGER_STEPS = 8;
const MAX_HYDRATION_FRAMES = 300;

function delayIndex(el: HTMLElement): number {
  if (el.dataset.reveal !== undefined) {
    const value = Number(el.dataset.reveal);
    return Number.isFinite(value) ? Math.max(0, value) : 0;
  }
  const parent = el.parentElement;
  if (!parent) return 0;
  const siblings = Array.from(parent.children).filter((child) =>
    child.matches(REVEAL_SELECTOR)
  );
  return Math.max(0, siblings.indexOf(el));
}

function isHydrated(el: Element): boolean {
  for (const key of Object.keys(el)) {
    if (key.startsWith("__reactFiber$") || key.startsWith("__reactProps$")) {
      return true;
    }
  }
  return false;
}

function show(el: HTMLElement, index: number) {
  if (el.hasAttribute("data-shown")) return;
  el.style.setProperty(
    "--reveal-delay",
    `${Math.min(index, MAX_STAGGER_STEPS) * STAGGER_MS}ms`
  );
  el.dataset.shown = "";
}

function mountObserver(): () => void {
  const root = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (reduced.matches || !("IntersectionObserver" in window)) {
    root.dataset.reveal = "off";
    return () => {};
  }

  root.dataset.reveal = "on";

  let active = true;
  const retries = new Set<number>();
  const groups = new Set<Element>();
  const observed = new WeakSet<Element>();

  function reveal(el: HTMLElement, index: number, attempt = 0) {
    if (!active || el.hasAttribute("data-shown")) return;
    if (isHydrated(el) || attempt >= MAX_HYDRATION_FRAMES) {
      show(el, index);
      return;
    }
    const frame = requestAnimationFrame(() => {
      retries.delete(frame);
      reveal(el, index, attempt + 1);
    });
    retries.add(frame);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const target = entry.target as HTMLElement;
        observer.unobserve(target);

        if (groups.has(target)) {
          const items = Array.from(
            target.querySelectorAll<HTMLElement>(REVEAL_SELECTOR)
          );
          items.forEach((item, index) => reveal(item, index));
        } else {
          reveal(target, delayIndex(target));
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );

  function observe(el: Element) {
    if (observed.has(el) || el.hasAttribute("data-shown")) return;
    observed.add(el);
    observer.observe(el);
  }

  function collect(container: Element) {
    const candidates = [
      ...(container.matches(GROUP_SELECTOR) ? [container] : []),
      ...Array.from(container.querySelectorAll(GROUP_SELECTOR)),
    ];

    for (const group of candidates) {
      if (groups.has(group)) continue;
      if (group.scrollWidth > group.clientWidth + 8) {
        groups.add(group);
        observe(group);
      }
    }

    const elements = [
      ...(container.matches(REVEAL_SELECTOR) ? [container] : []),
      ...Array.from(container.querySelectorAll(REVEAL_SELECTOR)),
    ];

    for (const el of elements) {
      const group = el.closest(GROUP_SELECTOR);
      if (group && groups.has(group)) continue;
      observe(el);
    }
  }

  collect(document.body);

  const mutation = new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node instanceof Element) collect(node);
      }
    }
  });

  mutation.observe(document.body, { childList: true, subtree: true });

  function onReducedChange() {
    if (!reduced.matches) return;
    root.dataset.reveal = "off";
  }

  reduced.addEventListener("change", onReducedChange);

  return () => {
    active = false;
    for (const frame of retries) cancelAnimationFrame(frame);
    retries.clear();
    mutation.disconnect();
    observer.disconnect();
    reduced.removeEventListener("change", onReducedChange);
    root.dataset.reveal = "off";
  };
}

export function RevealObserver() {
  useEffect(() => {
    let cleanup: (() => void) | null = null;
    let cancelled = false;
    let frame = 0;
    let removed = false;

    const boot = () => {
      if (cancelled) return;
      cleanup = mountObserver();
    };

    const schedule = () => {
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(boot);
      });
    };

    const onLoad = () => {
      removed = true;
      schedule();
    };

    if (document.readyState === "complete") {
      schedule();
    } else {
      window.addEventListener("load", onLoad, { once: true });
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      if (!removed) window.removeEventListener("load", onLoad);
      cleanup?.();
    };
  }, []);

  return null;
}
