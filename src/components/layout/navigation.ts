import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export const navItems = (locale: Locale, nav: Dictionary["nav"]) => [
  { href: `/${locale}/projects`, label: nav.work },
  { href: `/${locale}#services`, label: nav.services },
  { href: `/${locale}/studio`, label: nav.studio },
  { href: `/${locale}/contact`, label: nav.contact },
];
