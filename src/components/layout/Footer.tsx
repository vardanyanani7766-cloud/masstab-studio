import Link from "next/link";
import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { navItems } from "./navigation";

export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <footer className="overflow-hidden bg-night pb-[max(32px,env(safe-area-inset-bottom))] pt-24 text-chalk">
      <div className="gutter wrap">
        <nav className="flex flex-wrap gap-x-9 gap-y-3 border-t border-chalk/20 pt-6">
          {navItems(locale, t.nav).map((item) => (
            <Link key={item.href} href={item.href} className="label link">{item.label}</Link>
          ))}
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="label link">
            Instagram {site.instagram.handle}
          </a>
        </nav>
        <div aria-hidden className="wordmark mark mt-24 text-center">{site.shortName}</div>
        <div className="label mt-8 flex flex-wrap justify-between gap-4 text-chalk/55">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>{t.common.city}</span>
          <a href="#main" className="link">{t.common.top} ↑</a>
        </div>
      </div>
    </footer>
  );
}
