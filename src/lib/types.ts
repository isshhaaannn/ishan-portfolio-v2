export type Project = {
  id: string;
  website_project_name: string;
  category_display: string;
  asset_locations: string[];
  /** Who the work was made for (see src/lib/curation.ts). */
  buyer?: string;
  /** Present on featured case studies (see src/lib/featured.ts). */
  case?: { brief: string; thinking: string; idea: string; result: string };
  content_narrative?: string;
};
