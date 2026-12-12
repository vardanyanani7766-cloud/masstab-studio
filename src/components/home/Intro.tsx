import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { ScrollText } from "./ScrollText";

export function Intro({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section id="intro" className="bg-stone py-28 text-ink md:py-48">
      <div className="gutter wrap grid gap-12 lg:grid-cols-12">
        <p className="flex items-baseline gap-4 lg:col-span-3 lg:flex-col">
          <span className="display text-7xl leading-none md:text-8xl">20+</span>
          <span className="label">{t.home.count}</span>
        </p>
        <div className="min-w-0 lg:col-span-9">
          <ScrollText text={t.home.intro} className="display text-[clamp(1.6rem,3.8vw,3.9rem)] leading-[1.3]" />
          <Link href={`/${locale}/studio`} className="label link mt-12 inline-block">{t.home.more} →</Link>
        </div>
      </div>
      <div className="gutter wrap mt-24"><div className="ruler" aria-hidden /></div>
    </section>
  );
}
