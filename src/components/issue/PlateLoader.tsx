"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const PLATES = [
  { c: "var(--ink-blue)", x: -14, y: 10 },
  { c: "var(--ink-orange)", x: 12, y: -8 },
  { c: "var(--ink-pink)", x: -6, y: -14 },
];

/** First visit: three ink plates run through the press and snap into register. */
export function PlateLoader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("printed") === "1"; sessionStorage.setItem("printed", "1"); } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setShow(false), seen || reduce ? 0 : 1250);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="press"
          data-loader
          aria-hidden="true"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.45, ease: [0.7, 0, 0.2, 1] }}
          className="fixed inset-0 z-[200] bg-[var(--night)] flex items-center justify-center"
        >
          <div className="crops relative w-40 h-40">
            {PLATES.map((p, i) => (
              <motion.span
                key={i}
                className="ink overprint absolute inset-6 rounded-full"
                style={{ background: p.c }}
                initial={{ x: p.x * 6, y: p.y * 6, opacity: 0 }}
                animate={{ x: [p.x * 6, p.x * 0.4, 0], y: [p.y * 6, p.y * 0.4, 0], opacity: 1 }}
                transition={{ duration: 0.75, delay: i * 0.14, ease: [0.2, 1.3, 0.4, 1] }}
              />
            ))}
            <span className="absolute left-1/2 -bottom-10 -translate-x-1/2 label whitespace-nowrap">printing issue 01</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
