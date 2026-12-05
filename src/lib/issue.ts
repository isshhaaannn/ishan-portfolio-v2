import fs from "fs";
import path from "path";
import { curate } from "@/lib/curation";
import { slugify } from "@/lib/site";
import { imageSize } from "image-size";
import type { Project } from "@/lib/types";

import type { IssueProject } from "@/lib/issue-shared";
import { isVideo } from "@/lib/issue-shared";
export { isVideo, firstImage, type IssueProject } from "@/lib/issue-shared";

function dimsOf(p: Project, every: boolean) {
  const out: Record<string, [number, number]> = {};
  const srcs = every ? p.asset_locations : p.asset_locations.filter((s) => !isVideo(s)).slice(0, 1);
  for (const src of srcs) {
    if (isVideo(src)) continue;
    try {
      const d = imageSize(path.join(process.cwd(), "public", decodeURI(src)));
      if (d.width && d.height) out[src] = [d.width, d.height];
    } catch {}
  }
  return out;
}

/** Server only: the whole issue, read once from the database. */
export function loadIssue() {
  const raw = fs.readFileSync(path.join(process.cwd(), "portfolio_db.json"), "utf-8");
  const { work } = curate(JSON.parse(raw) as (Project & { folder_name?: string })[]);
  const all: IssueProject[] = (work as Project[]).map((p) => ({ ...p, slug: slugify(p.website_project_name), dims: dimsOf(p, !!p.case) }));
  const features = all.filter((p) => p.case);
  const archive = all.filter((p) => !p.case && p.asset_locations?.length);
  return { features, archive };
}

