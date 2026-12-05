"use client";

import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useUIStore } from "@/store/useUIStore";
import { AudioPlayer } from "@/components/AudioPlayer";
import { ISSUE } from "@/lib/site";
import { sfx } from "@/lib/sfx";

const NAV = [
  { href: "/#contents", label: "Contents", page: "02" },
  { href: "/#archive", label: "Archive", page: "09" },
  { href: "/about", label: "Colophon", page: "10" },
];

/** The running head: folio, sections, booking ticket and sound. */
export function Masthead() {
  const { openBrief, activeProjectId, setActiveProject, setFreebieOpen } = useUIStore();
  const [open, setOpen] = useState(false);
  const taps = useRef<number[]>([]);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  // Phones can't type the secret word: five quick taps on the folio open the insert.
  const onFolio = () => {
    const now = Date.now();
    taps.current = [...taps.current.filter((t) => now - t < 1800), now];
    if (taps.current.length >= 5) { taps.current = []; sfx.sparkle(); setFreebieOpen(true); }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-[90] pointer-events-none">
      <div className="flex items-center justify-between gap-3 px-[var(--gutter)] h-14 border-b border-[var(--rule)] bg-[var(--night)]/80 backdrop-blur-[2px] pointer-events-auto">
        <div className="flex items-baseline gap-3 min-w-0">
          <Link href="/" className="text-lg font-bold tighter leading-none" aria-label="Ishan Mitra, home">ishan.</Link>
          <button type="button" onClick={onFolio} className="label truncate cursor-default outline-none" aria-hidden="true" tabIndex={-1}>
            <span className="sm:hidden">No. {ISSUE.number}</span>
            <span className="hidden sm:inline">Issue {ISSUE.number} · {ISSUE.date}</span>
          </button>
        </div>

        <nav aria-label="Sections" className="hidden md:flex items-center gap-7">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="text-sm tight text-[var(--paper-dim)] hover:text-[var(--paper)] transition-colors">
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {activeProjectId ? (
            <button type="button" onClick={() => setActiveProject(null)} className="h-9 px-4 rounded-full bg-[var(--paper)] text-[var(--night)] text-sm font-medium">
              close ×
            </button>
          ) : (
            <button
              type="button"
              onClick={openBrief}
              aria-label="Book a 30-minute intro call"
              className="ink perf h-9 pl-4 pr-5 bg-[var(--ink-orange)] text-[var(--night)] text-sm font-bold tight hover:bg-[var(--ink-pink)] transition-colors"
            >
              book a call
            </button>
          )}
          <AudioPlayer />
          <button
            type="button"
            className="md:hidden h-9 px-3 text-sm border border-[var(--rule)] rounded-full"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => { sfx.swish(!open); setOpen((o) => !o); }}
          >
            {open ? "close" : "menu"}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Sections"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.28, ease: [0.2, 1, 0.3, 1] }}
            className="md:hidden pointer-events-auto bg-[var(--night)] border-b border-[var(--rule)] px-4 pb-6"
          >
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="flex items-baseline justify-between py-4 border-b border-[var(--rule)]">
                <span className="text-4xl font-bold tighter">{n.label}</span>
                <span className="label">p. {n.page}</span>
              </Link>
            ))}
            <p className="label mt-5">Open for new projects right now</p>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
