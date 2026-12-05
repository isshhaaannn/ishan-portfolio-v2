"use client";

import { useState } from "react";
import { motion, useAnimationControls } from "framer-motion";
import { useUIStore } from "@/store/useUIStore";
import { ISSUE } from "@/lib/site";
import { sfx } from "@/lib/sfx";

/** Admit-one ticket. Tearing the stub opens the brief, then it reprints. */
export function Ticket({ className = "" }: { className?: string }) {
  const { openBrief } = useUIStore();
  const stub = useAnimationControls();
  const [busy, setBusy] = useState(false);

  const tear = async () => {
    if (busy) return;
    setBusy(true);
    sfx.swish(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) await stub.start({ x: 40, y: 24, rotate: 14, opacity: 0, transition: { duration: 0.32, ease: [0.5, 0, 0.7, 0.4] } });
    openBrief();
    await stub.set({ x: 0, y: 0, rotate: 0, opacity: 0 });
    await stub.start({ opacity: 1, transition: { delay: 0.6, duration: 0.3 } });
    setBusy(false);
  };

  return (
    <button type="button" onClick={tear} data-cursor="tear" aria-label="Book a free 30-minute intro call"
      className={`group relative flex w-full max-w-3xl text-left text-[var(--night)] ${className}`}>
      <span className="ink flex-1 bg-[var(--ink-pink)] p-6 sm:p-9 flex flex-col justify-between min-h-56 rounded-l-[6px]">
        <span className="flex justify-between label !text-[var(--night)]/70">
          <span>Admit one</span><span>Issue {ISSUE.number}</span>
        </span>
        <span>
          <span className="block text-5xl sm:text-7xl font-bold tighter leading-[0.85]">Book a call</span>
          <span className="block mt-3 f-serif text-xl sm:text-2xl">Thirty minutes, free. Tell me what we&rsquo;re cooking.</span>
        </span>
      </span>
      {/* Perforated stub */}
      <motion.span animate={stub} className="ink relative w-24 sm:w-36 bg-[var(--ink-orange)] rounded-r-[6px] flex flex-col items-center justify-center gap-3 border-l-2 border-dashed border-[var(--night)]/50">
        <span className="absolute -left-2 -top-2 w-4 h-4 rounded-full bg-[var(--notch,var(--night))]" />
        <span className="absolute -left-2 -bottom-2 w-4 h-4 rounded-full bg-[var(--notch,var(--night))]" />
        <span className="f-mono text-xs [writing-mode:vertical-rl] rotate-180 tracking-[0.2em] uppercase">tear here · cal.com</span>
        <span className="text-3xl transition-transform group-hover:translate-x-1">→</span>
      </motion.span>
    </button>
  );
}
