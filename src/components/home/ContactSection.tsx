import Link from "next/link";
import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { CopyHandle } from "./CopyHandle";

export function ContactSection({ locale, t }: { locale: Locale; t: Dictionary }) {
  const messengers = [
    site.whatsapp && { label: "WhatsApp", href: `https://wa.me/${site.whatsapp}` },
    site.telegram && { label: "Telegram", href: `https://t.me/${site.telegram}` },
  ].filter((item) => !!item);
  return (
    <section className="bg-night pt-28 text-chalk md:pt-48">
      <div className="gutter wrap">
        <h2 className="display max-w-[16ch] text-[clamp(2.1rem,6vw,6rem)] leading-[1.15]">{t.contact.title}</h2>
        <p className="mt-8 max-w-md text-chalk/70">{t.contact.text}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href={`/${locale}/contact`} className="label flex min-h-14 items-center bg-chalk px-8 text-ink transition-colors hover:bg-timber">
            {t.home.inquiry}
          </Link>
          {messengers.map((item) => (
            <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className="label flex min-h-14 items-center border border-chalk/30 px-8 hover:border-chalk">
              {item.label}
            </a>
          ))}
        </div>
        <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="group mt-16 flex items-center justify-between gap-4 border-y border-chalk/20 py-8">
          <span className="display text-[clamp(2rem,9vw,8rem)] leading-none">{site.instagram.handle}</span>
          <span aria-hidden className="text-3xl transition-transform duration-500 group-hover:-translate-y-2 group-hover:translate-x-2 md:text-6xl">↗</span>
        </a>
        <div className="mt-5 flex flex-wrap items-center gap-8">
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="label link">{t.contact.instagram}</a>
          <CopyHandle value={site.instagram.handle} label={t.contact.copy} done={t.contact.copied} />
        </div>
      </div>
    </section>
  );
}
