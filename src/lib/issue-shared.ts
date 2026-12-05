import type { Project } from "@/lib/types";

export type IssueProject = Project & { slug: string };
export const isVideo = (s: string) => /\.(mp4|webm|mov)$/i.test(s);
export const firstImage = (p: Project) => p.asset_locations.find((s) => !isVideo(s)) ?? p.asset_locations[0];
