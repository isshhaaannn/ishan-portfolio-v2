"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { firstImage, type IssueProject } from "@/lib/issue-shared";
import { sfx } from "@/lib/sfx";

/** Page 02: table of contents. Hovering a feature floats its cover print. */
export function Contents({ features }: { features: IssueProject[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  return (
    <section id="contents" aria-labelledby="contents-h" className="block-ink bg-pink relative px-[var(--gutter)] py-[var(--sec)] scroll-mt-14"
      onPointerMove={(e) => {
        const r = box.current?.getBoundingClientRect();
        if (r) setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
      }}
      ref={box}
    >
      <div className="flex items-end justify-between gap-6 mb-8 md:mb-14">
        <h2 id="contents-h" className="f-head text-6xl sm:text-8xl md:text-[9rem] leading-[0.85]">Contents</h2>
        <p className="label text-right hidden sm:block">Five features<br />p. 04 – 08</p>
      </div>

      <ol className="border-t-2 border-[var(--night)]">
        {features.map((f, i) => (
          <li key={f.id}>
            <Link
              href={`/feature/${f.slug}`}
              data-cursor="read"
              onPointerEnter={() => { setHover(i); sfx.tick(); }}
              onPointerLeave={() => setHover(null)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              className="group grid grid-cols-[3rem_1fr] md:grid-cols-[6rem_1.3fr_1fr_6rem] gap-x-4 md:gap-x-[var(--gutter)] gap-y-1.5 items-baseline py-5 md:py-8 border-b border-[var(--rule)] transition-colors hover:bg-[var(--night)] hover:text-[var(--paper)] focus-visible:bg-[var(--night)] focus-visible:text-[var(--paper)] px-2 -mx-2"
            >
              <span className="f-mono text-sm text-[var(--paper-dim)] group-hover:text-[var(--ink-pink)]">{String(i + 4).padStart(2, "0")}</span>
              <span className="text-4xl sm:text-5xl md:text-6xl font-bold tighter leading-[0.95] transition-colors group-hover:text-[var(--ink-yellow)]">
                {f.website_project_name}
              </span>
              <span className="col-start-2 md:col-start-auto f-serif text-lg md:text-xl leading-snug text-[var(--paper-dim)] group-hover:text-[var(--paper)]/70 max-w-md">
                {f.case?.brief}
              </span>
              <span className="hidden md:block label text-right group-hover:!text-[var(--paper)]/70">{f.case?.result ? f.case.result.replace(/\.$/, "") : "Feature"} →</span>
              {/* Phones: show the print inline, since there's no hover. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={encodeURI(firstImage(f))} alt="" loading="lazy" className="md:hidden col-start-2 mt-2 w-2/5 h-auto print-card !p-1" />
            </Link>
          </li>
        ))}
      </ol>

      <AnimatePresence>
        {hover !== null && (
          <motion.div
            key={hover}
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute z-20 w-[260px] lg:w-[300px]"
            style={{ left: pos.x + 28, top: pos.y - 160 }}
            initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.18 }}
          >
            <div className="print-card !pb-2.5" style={{ boxShadow: "8px 8px 0 var(--night)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={encodeURI(firstImage(features[hover]))} alt="" className="w-full h-auto block" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
