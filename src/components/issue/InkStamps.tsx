"use client";

import { useEffect, useState } from "react";

type Stamp = { id: number; x: number; y: number; shape: number; color: string; r: number };
const INKS = ["var(--ink-pink)", "var(--ink-orange)", "var(--ink-blue)"];
const KEYS = "asdfghjkl";

function Shape({ s }: { s: number }) {
  switch (s) {
    case 0: return <circle cx="50" cy="50" r="42" />;
    case 1: return <path d="M50 4 61 36 96 36 68 57 79 92 50 70 21 92 32 57 4 36 39 36Z" />; // burst
    case 2: return <path d="M6 60 Q20 20 34 60 T62 60 T94 60" fill="none" strokeWidth="12" stroke="currentColor" />; // squiggle
    case 3: return <rect x="14" y="14" width="72" height="72" rx="4" />;
    default: return <path d="M50 6 94 94 6 94Z" />;
  }
}

/** Drum hits (keys A–L) leave a fading ink stamp on the page. */
export function InkStamps() {
  const [stamps, setStamps] = useState<Stamp[]>([]);

  useEffect(() => {
    let n = 0;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      const k = KEYS.indexOf(e.key.toLowerCase());
      if (k < 0) return;
      const id = ++n;
      const s: Stamp = {
        id,
        x: 8 + ((k / 8) * 84) + (Math.random() * 6 - 3),
        y: 20 + Math.random() * 60,
        shape: k % 5,
        color: INKS[k % 3],
        r: Math.round(Math.random() * 40 - 20),
      };
      setStamps((all) => [...all.slice(-12), s]);
      setTimeout(() => setStamps((all) => all.filter((x) => x.id !== id)), 900);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div aria-hidden="true" className="fixed inset-0 z-[80] pointer-events-none overflow-hidden">
      {stamps.map((s) => (
        <svg
          key={s.id}
          viewBox="0 0 100 100"
          className="absolute w-24 h-24 -translate-x-1/2 -translate-y-1/2 overprint motion-reduce:hidden"
          style={{ left: `${s.x}%`, top: `${s.y}%`, color: s.color, fill: s.color, animation: "ink-stamp .9s ease-out forwards", ["--r" as string]: `${s.r}deg` }}
        >
          <Shape s={s.shape} />
        </svg>
      ))}
    </div>
  );
}
