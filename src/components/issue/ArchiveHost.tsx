"use client";

import { useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { useUIStore } from "@/store/useUIStore";
import { ProjectModal } from "@/components/ProjectModal";
import type { IssueProject } from "@/lib/issue-shared";

/** Keeps ?project=… in the URL in step with the open archive page (deep links + back button). */
export function ArchiveHost({ projects }: { projects: IssueProject[] }) {
  const { activeProjectId, setActiveProject } = useUIStore();

  useEffect(() => {
    const id = new URLSearchParams(location.search).get("project");
    if (id && projects.some((p) => p.id === id)) setActiveProject(id);
    const pop = () => {
      const q = new URLSearchParams(location.search).get("project");
      setActiveProject(q && projects.some((p) => p.id === q) ? q : null);
    };
    window.addEventListener("popstate", pop);
    return () => { window.removeEventListener("popstate", pop); setActiveProject(null); };
  }, [projects, setActiveProject]);

  useEffect(() => {
    const q = new URLSearchParams(location.search);
    if (activeProjectId && q.get("project") !== activeProjectId) {
      q.set("project", activeProjectId);
      history.pushState({}, "", `${location.pathname}?${q}`);
    } else if (!activeProjectId && q.has("project")) {
      q.delete("project");
      history.pushState({}, "", q.toString() ? `${location.pathname}?${q}` : location.pathname);
    }
  }, [activeProjectId]);

  const active = projects.find((p) => p.id === activeProjectId);
  return <AnimatePresence>{active && <ProjectModal key="job" project={active} allProjects={projects} />}</AnimatePresence>;
}
