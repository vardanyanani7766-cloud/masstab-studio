"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeLabels, locales, switchLocale, type Locale } from "@/i18n/config";

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const remember = (next: Locale) => {
    document.cookie = `locale=${next}; path=/; max-age=31536000; samesite=lax`;
  };
  return (
    <nav aria-label={label} className="flex">
      {locales.map((item) => (
        <Link
          key={item}
          href={switchLocale(pathname, item)}
          hrefLang={item}
          lang={item}
          aria-label={localeLabels[item].name}
          aria-current={item === locale ? "true" : undefined}
          onClick={() => remember(item)}
          className={`label flex min-h-11 min-w-11 items-center justify-center ${
            item === locale ? "underline underline-offset-8" : "opacity-55 hover:opacity-100"
          }`}
        >
          {localeLabels[item].short}
        </Link>
      ))}
    </nav>
  );
}
