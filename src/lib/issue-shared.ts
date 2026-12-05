import type { Project } from "@/lib/types";

/** dims: intrinsic [width, height] per still, read at build so the layout never jumps. */
export type IssueProject = Project & { slug: string; dims: Record<string, [number, number]> };

/** width/height attributes for an <img>, when known. */
export const wh = (p: IssueProject, src: string) => {
  const d = p.dims[src];
  return d ? { width: d[0], height: d[1] } : {};
};
export const isVideo = (s: string) => /\.(mp4|webm|mov)$/i.test(s);
export const firstImage = (p: Project) => p.asset_locations.find((s) => !isVideo(s)) ?? p.asset_locations[0];
