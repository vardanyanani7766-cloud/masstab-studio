import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const projectSlugs = Array.from(
  { length: 6 },
  (_, index) => `project-${String(index + 1).padStart(2, "0")}`,
);
const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const videoExtensions = new Set([".mp4"]);

function isCover(filename) {
  return path.parse(filename).name.toLowerCase() === "cover";
}

function compareNames(first, second) {
  const firstKey = first.toLowerCase();
  const secondKey = second.toLowerCase();
  return firstKey < secondKey ? -1 : firstKey > secondKey ? 1 : first < second ? -1 : first > second ? 1 : 0;
}

function sortImages(first, second) {
  if (first.toLowerCase() === "cover.jpg") return -1;
  if (second.toLowerCase() === "cover.jpg") return 1;
  if (isCover(first) && !isCover(second)) return -1;
  if (isCover(second) && !isCover(first)) return 1;
  return compareNames(first, second);
}

function encodePathSegment(filename) {
  return encodeURIComponent(filename).replace(/[!'()*]/g, (character) =>
    `%${character.charCodeAt(0).toString(16).toUpperCase()}`,
  );
}

function getMediaType(filename) {
  return videoExtensions.has(path.extname(filename).toLowerCase()) ? "video" : "image";
}

const manifest = {};

for (const slug of projectSlugs) {
  const directory = path.join(root, "public", "images", "projects", slug);
  const entries = await readdir(directory, { withFileTypes: true });
  const files = entries.filter((entry) => entry.isFile()).map((entry) => entry.name);
  const filenames = [
    ...files.filter((filename) => imageExtensions.has(path.extname(filename).toLowerCase())).sort(sortImages),
    ...files.filter((filename) => videoExtensions.has(path.extname(filename).toLowerCase())).sort(compareNames),
  ];
  const gallery = filenames.map((name) => ({
    name,
    src: `/images/projects/${slug}/${encodePathSegment(name)}`,
    type: getMediaType(name),
  }));
  const cover =
    gallery.find((media) => media.type === "image" && media.name.toLowerCase() === "cover.jpg") ??
    gallery.find((media) => media.type === "image" && isCover(media.name)) ??
    null;

  manifest[slug] = { cover, gallery };
  const imageCount = gallery.filter((media) => media.type === "image").length;
  const videoCount = gallery.length - imageCount;
  console.log(`${slug}: ${imageCount} images, ${videoCount} videos`);
}

const outputDirectory = path.join(root, "src", "generated");
await mkdir(outputDirectory, { recursive: true });
const output = [
  'import type { ProjectImageManifest } from "@/content/project-image-types";',
  "",
  `const manifest = ${JSON.stringify(manifest, null, 2)} satisfies ProjectImageManifest;`,
  "",
  "export default manifest;",
  "",
].join("\n");
await writeFile(
  path.join(outputDirectory, "project-image-manifest.ts"),
  output,
  "utf8",
);
