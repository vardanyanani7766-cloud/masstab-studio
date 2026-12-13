import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { featuredProjects } from "@/content/projects";
import { getProjectMedia } from "@/content/project-images";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

type ProjectRouteParams = {
  params: Promise<{ locale: string; slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return featuredProjects.map((project) => ({ slug: project.slug }));
}

async function getProjectPageData(params: ProjectRouteParams["params"]) {
  const { locale: localeParam, slug } = await params;
  if (!isLocale(localeParam)) notFound();

  const project = featuredProjects.find((item) => item.slug === slug);
  if (!project) notFound();

  const media = getProjectMedia(project.slug);
  if (media.length === 0) notFound();

  return { locale: localeParam, project, media, t: getDictionary(localeParam) };
}

export async function generateMetadata({ params }: ProjectRouteParams): Promise<Metadata> {
  const { locale, project, t } = await getProjectPageData(params);
  const number = project.slug.slice(-2);
  return { title: `${t.home.project} ${number}` };
}

export default async function ProjectPage({ params }: ProjectRouteParams) {
  const { locale, project, media, t } = await getProjectPageData(params);
  const number = project.slug.slice(-2);
  const title = project.title?.[locale] ?? `${t.home.project} ${number}`;

  return (
    <section className="min-h-screen bg-night pb-24 pt-32 text-chalk md:pb-40">
      <div className="gutter wrap">
        <Link href={`/${locale}/projects`} className="label link inline-flex items-center gap-2">
          <span aria-hidden="true">←</span>
          {t.projects.backToProjects}
        </Link>
        <header className="mb-10 mt-12 border-b border-chalk/20 pb-8 md:mb-14 md:mt-16 md:pb-12">
          <p className="label mb-5">MASSTAB STUDIO / {project.slug.toUpperCase()}</p>
          <h1 className="display text-[clamp(3rem,9vw,8rem)] leading-[1.05]">{title}</h1>
        </header>
        <ProjectGallery media={media} title={title} />
      </div>
    </section>
  );
}
