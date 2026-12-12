import Image from "next/image";
import { findImage } from "@/lib/images";

type Props = {
  folder: string;
  name: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  position?: string;
  tone?: "light" | "dark";
};

/** A photograph filling its parent, or an empty frame naming the file to add. */
export function Photo({ folder, name, alt, sizes, priority, position = "50% 50%", tone = "dark" }: Props) {
  const src = findImage(folder, name);
  if (src) {
    return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" style={{ objectPosition: position }} />;
  }
  return (
    <div role="img" aria-label={alt} className={`frame absolute inset-0 flex items-center justify-center p-4 ${tone === "light" ? "bg-ink/5 text-ink" : "bg-chalk/5 text-chalk"}`}>
      <span aria-hidden className="max-w-full break-all text-center font-mono text-[11px] opacity-60">
        images/{folder}/{name}.jpg
      </span>
    </div>
  );
}
