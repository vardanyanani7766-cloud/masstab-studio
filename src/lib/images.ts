import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

const extensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

/**
 * Looks for public/images/<folder>/<name>.<jpg|jpeg|png|webp|avif>.
 * Returns its public address, or null while the photograph has not been added.
 * Server only. Original files are read, never changed.
 */
export function findImage(folder: string, name: string): string | null {
  const dir = path.join(process.cwd(), "public", "images", folder);
  if (!existsSync(dir)) return null;
  const file = readdirSync(dir).find((entry) => {
    const { name: base, ext } = path.parse(entry);
    return base === name && extensions.has(ext.toLowerCase());
  });
  return file ? `/images/${folder}/${file}` : null;
}
