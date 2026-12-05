"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BUYERS } from "@/lib/curation";
import { firstImage, type IssueProject } from "@/lib/issue-shared";
import { useUIStore } from "@/store/useUIStore";
import { sfx } from "@/lib/sfx";

/** The back half: every other job, as prints on mats, at true proportions. */
export function Archive({ projects }: { projects: IssueProject[] }) {
  const { setActiveProject } = useUIStore();
  const [filter, setFilter] = useState<string | null>(null);
  const shown = useMemo(() => projects.filter((p) => !filter || p.buyer === filter), [projects, filter]);

  return (
    <section id="archive" aria-labelledby="archive-h" className="px-4 sm:px-6 py-24 md:py-32 scroll-mt-14 border-t border-[var(--rule)]">
      <div className="grid md:grid-cols-12 gap-6 mb-10 md:mb-14 items-end">
        <h2 id="archive-h" className="md:col-span-7 f-head text-6xl sm:text-8xl md:text-[9rem] leading-[0.85]">The archive</h2>
        <p className="md:col-span-5 f-serif text-2xl leading-tight text-[var(--paper-dim)]">
          Everything else off the press: {projects.length} jobs for founders, media, startups and consumer brands.
        </p>
      </div>

      <div role="group" aria-label="Filter by client type" className="flex flex-wrap gap-2 mb-10">
        {[null, ...BUYERS].map((b) => {
          const on = filter === b;
          return (
            <button
              key={b ?? "all"}
              type="button"
              aria-pressed={on}
              onClick={() => { if (!on) { sfx.snap(); setFilter(b); } }}
              className={`h-9 px-4 rounded-full text-sm tight border transition-colors ${on ? "bg-[var(--paper)] text-[var(--night)] border-[var(--paper)]" : "border-[var(--rule)] text-[var(--paper-dim)] hover:text-[var(--paper)] hover:border-[var(--paper-dim)]"}`}
            >
              {(b ?? "All work").toLowerCase()}
              <span className="f-mono text-[10px] ml-1.5 opacity-60">{b ? projects.filter((p) => p.buyer === b).length : projects.length}</span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="columns-2 md:columns-3 xl:columns-4 gap-4 sm:gap-5">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, delay: Math.min(i, 12) * 0.02 }}
              className="break-inside-avoid mb-4 sm:mb-5"
            >
              <button
                type="button"
                data-cursor="open"
                onClick={() => { sfx.open(); setActiveProject(p.id); }}
                className="print-card block w-full text-left"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={encodeURI(firstImage(p))} alt={p.website_project_name} loading="lazy" decoding="async" className="w-full h-auto block bg-[var(--night-2)]" />
                <span className="flex justify-between gap-2 py-2.5">
                  <span className="text-[13px] font-medium tight truncate">{p.website_project_name}</span>
                  <span className="label shrink-0 hidden sm:inline">{p.asset_locations.length} pp.</span>
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}
