"use client";

import { useEffect, useRef, useState } from "react";

const words = ["siap tumbuh", "bergerak cepat", "naik kelas", "siap rilis"];

export function RotatingWord() {
  const [text, setText] = useState(words[0]);
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (reduced.current) return;

    const word = words[index];
    const delay = !deleting && text === word ? 2200 : deleting ? 40 : 85;

    const timer = window.setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((current) => (current + 1) % words.length);
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, deleting, index]);

  return (
    <span className="inline-flex items-baseline font-mono text-[0.72em] font-semibold uppercase tracking-[-0.02em]">
      <span className="term-glow grad-text">{text}</span>
      <span
        aria-hidden="true"
        className="ml-2 inline-block h-[0.66em] w-[0.42ch] animate-blink bg-signal"
      />
    </span>
  );
}
