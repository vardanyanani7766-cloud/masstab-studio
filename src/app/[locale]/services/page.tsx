import { resolveLocale, type LocaleParams, pageMetadata } from "@/lib/metadata";
export const generateMetadata = ({params}:LocaleParams) => pageMetadata(params,"home");
const data={
 en:{title:"Services",intro:"Physical models that make architectural ideas tangible.",rows:["Architectural models","Urban planning models","Interior models","Landscape models","Industrial models","Exhibition models"]},
 hy:{title:"Ծառայություններ",intro:"Ֆիզիկական մակետներ, որոնք ճարտարապետական գաղափարները դարձնում են շոշափելի։",rows:["Ճարտարապետական մակետներ","Քաղաքաշինական մակետներ","Ինտերիերի մակետներ","Լանդշաֆտային մակետներ","Արդյունաբերական մակետներ","Ցուցադրական մակետներ"]},
 ru:{title:"Услуги",intro:"Физические макеты, воплощающие архитектурные идеи.",rows:["Архитектурные макеты","Градостроительные макеты","Макеты интерьеров","Ландшафтные макеты","Промышленные макеты","Выставочные макеты"]}
};
export default async function ServicesPage({params}:LocaleParams){const l=await resolveLocale(params);const t=data[l];return <main id="main" className="min-h-screen bg-stone text-ink pt-36 pb-28"><div className="gutter wrap"><p className="label mb-6">MASSTAB / CAPABILITIES</p><h1 className="display text-[clamp(3rem,9vw,8rem)] mb-8">{t.title}</h1><p className="max-w-2xl text-xl/8 mb-20">{t.intro}</p><div className="border-t border-ink/30">{t.rows.map((r,i)=><div key={r} className="grid grid-cols-[3rem_1fr] items-baseline border-b border-ink/30 py-7 md:grid-cols-[5rem_1fr]"><span className="label">0{i+1}</span><h2 className="display text-3xl md:text-5xl">{r}</h2></div>)}</div></div></main>}
