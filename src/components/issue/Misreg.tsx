"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A headline printed in three plates (paper, pink, blue). The colour plates
 * arrive out of register and snap in; on fine pointers they drift a touch with
 * the mouse. Use once per page.
 */
export function Misreg({ children, className = "" }: { children: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [inreg, setInreg] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setInreg(true), 1500);
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => clearTimeout(t);
    }
    const move = (e: PointerEvent) => {
      const dx = (e.clientX / window.innerWidth - 0.5) * 6;
      const dy = (e.clientY / window.innerHeight - 0.5) * 4;
      el.style.setProperty("--mx", `${dx.toFixed(1)}px`);
      el.style.setProperty("--my", `${dy.toFixed(1)}px`);
      setInreg(false);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => { clearTimeout(t); window.removeEventListener("pointermove", move); };
  }, []);

  return (
    <span ref={ref} className={`misreg ${inreg ? "inreg" : ""} ${className}`}>
      <span className="relative">{children}</span>
      <span className="plate p1" aria-hidden="true">{children}</span>
      <span className="plate p2" aria-hidden="true">{children}</span>
    </span>
  );
}
