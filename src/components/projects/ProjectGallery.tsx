import Image from "next/image";
import type { ProjectMedia } from "@/content/project-images";

export function ProjectGallery({ media, title }: { media: ProjectMedia[]; title: string }) {
  return (
    <div className="mt-12 grid grid-cols-1 items-start gap-x-8 gap-y-12 md:grid-cols-12 md:gap-y-16">
      {media.map((item, index) => (
        <figure key={item.name} className={index === 0 ? "md:col-span-12" : "md:col-span-6"}>
          <div className={`relative w-full overflow-hidden bg-white ${item.type === "video" ? "aspect-video" : index === 0 ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
            {item.type === "video" ? (
              <video
                src={item.src}
                aria-label={title}
                controls
                playsInline
                preload="metadata"
                className="absolute inset-0 h-full w-full object-contain"
              />
            ) : (
              <Image
                src={item.src}
                alt={title}
                fill
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
                sizes={index === 0 ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                className="object-contain"
              />
            )}
          </div>
          <figcaption className="label mt-3">{String(index + 1).padStart(2, "0")}</figcaption>
        </figure>
      ))}
    </div>
  );
}
