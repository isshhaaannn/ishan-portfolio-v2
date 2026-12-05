"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import type { Project } from "@/lib/types";
import { useUIStore } from "@/store/useUIStore";

const isVideo = (s: string) => /\.(mp4|webm|mov)$/i.test(s);

/** An archive job opened as a single magazine page: work at true size, captioned. */
export function ProjectModal({ project, allProjects = [] }: { project: Project; allProjects?: Project[] }) {
  const { setActiveProject } = useUIStore();
  const scroller = useRef<HTMLDivElement>(null);
  const i = allProjects.findIndex((p) => p.id === project.id);
  const next = allProjects.length && i !== -1 ? allProjects[(i + 1) % allProjects.length] : null;

  useEffect(() => { scroller.current?.scrollTo(0, 0); }, [project.id]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setActiveProject(null);
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [setActiveProject]);

  return (
    <motion.div
      ref={scroller}
      role="dialog"
      aria-modal="true"
      aria-labelledby="job-title"
      initial={{ clipPath: "inset(100% 0 0 0)" }}
      animate={{ clipPath: "inset(0% 0 0 0)" }}
      exit={{ clipPath: "inset(100% 0 0 0)" }}
      transition={{ duration: 0.42, ease: [0.7, 0, 0.2, 1] }}
      className="fixed inset-x-0 top-14 bottom-0 z-[85] bg-[var(--night)] overflow-y-auto overscroll-contain"
      style={{ backgroundImage: "var(--grain)", backgroundSize: 220 }}
    >
      <div className="px-[var(--gutter)] py-12 md:py-16 max-w-7xl mx-auto">
        <div className="flex justify-between label mb-6">
          <span>From the archive</span>
          <span>{project.buyer ?? project.category_display}</span>
        </div>
        <h1 id="job-title" className="text-5xl sm:text-7xl md:text-8xl font-bold tighter leading-[0.88] mb-8">{project.website_project_name}</h1>
        {project.content_narrative && (
          <p className="f-serif text-2xl md:text-3xl leading-snug max-w-3xl text-[var(--paper-dim)] mb-16">{project.content_narrative}</p>
        )}

        <div className="columns-1 md:columns-2 gap-6">
          {project.asset_locations.map((src, n) => (
            <figure key={src} className="break-inside-avoid mb-6">
              <div className="bg-[var(--mat)] p-2 sm:p-3">
                {isVideo(src) ? (
                  <video src={encodeURI(src)} controls playsInline preload="metadata" className="w-full h-auto block bg-black" />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={encodeURI(src)} alt={`${project.website_project_name}, ${n + 1}`} loading={n < 2 ? "eager" : "lazy"} decoding="async" className="w-full h-auto block" />
                )}
              </div>
              <figcaption className="label mt-2">Fig. {String(n + 1).padStart(2, "0")}</figcaption>
            </figure>
          ))}
        </div>

        {next && (
          <button type="button" data-cursor="next" onClick={() => setActiveProject(next.id)}
            className="group mt-20 w-full text-left border-t border-[var(--paper)] pt-6 flex items-baseline justify-between gap-4">
            <span>
              <span className="label block mb-3">Next in the archive</span>
              <span className="text-4xl sm:text-6xl font-bold tighter group-hover:text-[var(--ink-orange)] transition-colors">{next.website_project_name}</span>
            </span>
            <span className="text-4xl">→</span>
          </button>
        )}
      </div>
    </motion.div>
  );
}
