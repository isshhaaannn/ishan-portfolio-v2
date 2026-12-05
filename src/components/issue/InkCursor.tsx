"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Over anything marked data-cursor="label", two ink discs follow the pointer
 * slightly out of register and print the label. Fine pointers only.
 */
export function InkCursor() {
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = 0, y = 0, ax = 0, ay = 0, bx = 0, by = 0, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      const el = (e.target as Element | null)?.closest?.("[data-cursor]");
      setLabel(el ? el.getAttribute("data-cursor") : null);
    };
    const tick = () => {
      ax += (x - ax) * (reduce ? 1 : 0.35); ay += (y - ay) * (reduce ? 1 : 0.35);
      bx += (x - bx) * (reduce ? 1 : 0.18); by += (y - by) * (reduce ? 1 : 0.18);
      if (a.current) a.current.style.transform = `translate(${ax}px, ${ay}px)`;
      if (b.current) b.current.style.transform = `translate(${bx}px, ${by}px)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => { window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);

  const on = !!label;
  return (
    <div aria-hidden="true" className="fixed inset-0 z-[95] pointer-events-none">
      <div ref={b} className="absolute left-0 top-0">
        <span className={`ink overprint absolute -left-9 -top-9 w-18 h-18 rounded-full bg-[var(--ink-blue)] transition-[scale,opacity] duration-200 ${on ? "scale-100 opacity-100" : "scale-0 opacity-0"}`} />
      </div>
      <div ref={a} className="absolute left-0 top-0">
        <span className={`ink overprint absolute -left-9 -top-9 w-18 h-18 rounded-full bg-[var(--ink-pink)] transition-[scale,opacity] duration-200 ${on ? "scale-100 opacity-100" : "scale-0 opacity-0"}`} />
        <span className={`absolute -translate-x-1/2 -translate-y-1/2 text-[13px] font-bold tight text-[var(--night)] whitespace-nowrap transition-opacity ${on ? "opacity-100" : "opacity-0"}`}>{label}</span>
      </div>
    </div>
  );
}
