import Image from "next/image";
import { resolveLocale, type LocaleParams, pageMetadata } from "@/lib/metadata";
export const generateMetadata = ({ params }: LocaleParams) => pageMetadata(params, "projects");
const items = [
 {slug:"project-01",image:"/images/projects/project-01/cover.jpg",n:"01"},
 {slug:"project-02",image:"/images/projects/project-02/cover.jpg",n:"02"},
 {slug:"project-03",image:"/images/projects/project-03/cover.jpg",n:"03"},
 {slug:"project-04",image:"/images/projects/project-04/cover.jpg",n:"04"},
 {slug:"project-05",image:"/images/projects/project-05/cover.jpg",n:"05"},
 {slug:"project-06",image:"/images/projects/project-06/cover.jpg",n:"06"}
];
const copy = {
 en:{title:"Selected work",note:"A selection of physical models made by MASSTAB Studio."},
 hy:{title:"Ընտրված աշխատանքներ",note:"MASSTAB Studio-ի պատրաստած ճարտարապետական մակետների ընտրանի։"},
 ru:{title:"Избранные работы",note:"Подборка архитектурных макетов MASSTAB Studio."}
};
export default async function ProjectsPage({params}:LocaleParams){
 const locale=await resolveLocale(params); const t=copy[locale];
 return <main id="main" className="min-h-screen bg-night pb-24 pt-32 text-chalk"><div className="gutter wrap"><p className="label mb-5">MASSTAB STUDIO / PORTFOLIO</p><h1 className="display mb-6 text-[clamp(3rem,9vw,8rem)]">{t.title}</h1><p className="mb-20 max-w-xl text-base/7 opacity-70">{t.note}</p><div className="grid grid-cols-1 gap-x-8 gap-y-20 md:grid-cols-2">{items.map((item,i)=><article key={item.slug} className={i%2===1?"md:mt-32":""}><div className="relative aspect-[4/5] overflow-hidden bg-stone/10"><Image src={item.image} alt="Architectural model by MASSTAB Studio" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-1000 hover:scale-[1.035]" /></div><p className="label mt-4 opacity-60">VISUAL PROJECT GROUP {item.n}</p></article>)}</div></div></main>;
}
