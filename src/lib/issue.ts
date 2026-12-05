import fs from "fs";
import path from "path";
import { curate } from "@/lib/curation";
import { slugify } from "@/lib/site";
import type { Project } from "@/lib/types";

import type { IssueProject } from "@/lib/issue-shared";
export { isVideo, firstImage, type IssueProject } from "@/lib/issue-shared";

/** Server only: the whole issue, read once from the database. */
export function loadIssue() {
  const raw = fs.readFileSync(path.join(process.cwd(), "portfolio_db.json"), "utf-8");
  const { work } = curate(JSON.parse(raw) as (Project & { folder_name?: string })[]);
  const all: IssueProject[] = (work as Project[]).map((p) => ({ ...p, slug: slugify(p.website_project_name) }));
  const features = all.filter((p) => p.case);
  const archive = all.filter((p) => !p.case && p.asset_locations?.length);
  return { features, archive };
}

