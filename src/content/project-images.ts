import manifest from "@/generated/project-image-manifest";
import type { ProjectImage, ProjectMedia } from "./project-image-types";

export type { ProjectImage, ProjectMedia, ProjectVideo } from "./project-image-types";

function isProjectSlug(slug: string): slug is keyof typeof manifest {
  return Object.hasOwn(manifest, slug);
}

export function getProjectMedia(slug: string): ProjectMedia[] {
  return isProjectSlug(slug) ? manifest[slug].gallery : [];
}

export function getProjectCover(slug: string): ProjectImage | null {
  const project = isProjectSlug(slug) ? manifest[slug] : undefined;
  return project?.cover ?? project?.gallery.find((media) => media.type === "image") ?? null;
}
