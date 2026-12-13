import Image from "next/image";
import Link from "next/link";
import { resolveLocale, type LocaleParams, pageMetadata } from "@/lib/metadata";
import { featuredProjects } from "@/content/projects";
import { getProjectCover } from "@/content/project-images";
export const generateMetadata = ({ params }: LocaleParams) => pageMetadata(params, "projects");
const copy = {
 en:{title:"Selected work",note:"A selection of physical models made by MASSTAB Studio."},
 hy:{title:"Ընտրված աշխատանքներ",note:"MASSTAB Studio-ի պատրաստած ճարտարապետական մակետների ընտրանի։"},
 ru:{title:"Избранные работы",note:"Подборка архитектурных макетов MASSTAB Studio."}
};
export default async function ProjectsPage({params}:LocaleParams){
 const locale=await resolveLocale(params); const t=copy[locale];
 return <main id="main" className="min-h-screen bg-white pb-24 pt-32 text-chalk"><div className="gutter wrap"><p className="label mb-5">MASSTAB STUDIO / PORTFOLIO</p><h1 className="display mb-6 text-[clamp(3rem,9vw,8rem)]">{t.title}</h1><p className="mb-20 max-w-xl text-base/7">{t.note}</p><div className="grid grid-cols-1 gap-x-8 gap-y-20 md:grid-cols-2">{featuredProjects.map((project,i)=>{const cover=getProjectCover(project.slug);if(!cover)throw new Error(`Missing project cover image for ${project.slug}`);const number=String(i+1).padStart(2,"0");return <article key={project.slug} className={i%2===1?"md:mt-32":""}><Link href={`/${locale}/projects/${project.slug}`} className="block"><div className="relative aspect-[4/5] overflow-hidden bg-white"><Image src={cover.src} alt={`${t.title} ${number}`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-1000 hover:scale-[1.035]" /></div><p className="label mt-4">VISUAL PROJECT GROUP {number}</p></Link></article>})}</div></div></main>;
}
