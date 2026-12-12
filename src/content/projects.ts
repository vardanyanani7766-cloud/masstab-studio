import type { Locale } from "@/i18n/config";
import type { Category } from "./categories";

export type Project = {
  /** Folder name in public/images/projects/ */
  slug: string;
  /** Leave out anything you have not confirmed. Empty fields are not shown. */
  title?: Record<Locale, string>;
  category?: Category;
};

/** Featured on the homepage, in this order. */
export const featuredProjects: Project[] = [
  { slug: "project-01" },
  { slug: "project-02" },
  { slug: "project-03" },
  { slug: "project-04" },
  { slug: "project-05" },
  { slug: "project-06" },
];
