import Image from "next/image";
import Link from "next/link";
import { featuredProjects } from "@/content/projects";
import { getProjectCover } from "@/content/project-images";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { Reveal } from "./Reveal";

/** Editorial rhythm: full width, tall left, lower right, wide centre. */
const layout = [
  { cell: "lg:col-span-12", ratio: "aspect-[4/5] sm:aspect-[16/9]", sizes: "100vw" },
  { cell: "lg:col-span-5", ratio: "aspect-[4/5]", sizes: "(min-width: 1024px) 42vw, 100vw" },
  { cell: "lg:col-span-6 lg:col-start-7 lg:mt-64", ratio: "aspect-[4/3]", sizes: "(min-width: 1024px) 50vw, 100vw" },
  { cell: "lg:col-span-10 lg:col-start-2", ratio: "aspect-[4/3] sm:aspect-[16/10]", sizes: "(min-width: 1024px) 84vw, 100vw" },
];

export function FeaturedProjects({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section id="projects" className="bg-stone pb-28 text-ink md:pb-48">
      <div className="gutter wrap">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <h2 className="display text-[clamp(2.4rem,7vw,7rem)] leading-[1.1]">{t.home.featured}</h2>
          <Link href={`/${locale}/projects`} className="label link">{t.home.allProjects} →</Link>
        </div>
        <div className="grid items-start gap-x-8 gap-y-20 lg:grid-cols-12 lg:gap-y-40">
          {featuredProjects.map((project, i) => {
            const { cell, ratio, sizes } = layout[i % layout.length];
            const title = project.title?.[locale] ?? `${t.home.project} ${String(i + 1).padStart(2, "0")}`;
            const cover = getProjectCover(project.slug);
            if (!cover) throw new Error(`Missing project cover image for ${project.slug}`);
            return (
              <Link key={project.slug} href={`/${locale}/projects/${project.slug}`} className={`block min-w-0 ${cell}`}>
                <figure>
                  <Reveal className={ratio}>
                    <Image src={cover.src} alt={title} fill sizes={sizes} className="object-cover" />
                  </Reveal>
                  <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-ink/20 pt-3">
                    <h3 className="display text-2xl md:text-3xl">{title}</h3>
                    {project.category && <span className="label">{t.categories[project.category]}</span>}
                  </figcaption>
                </figure>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
