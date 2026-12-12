export const locales = ["en", "hy", "ru"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const localeLabels: Record<Locale, { short: string; name: string }> = {
  en: { short: "EN", name: "English" },
  hy: { short: "ՀՅ", name: "Հայերեն" },
  ru: { short: "RU", name: "Русский" },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Same page in another language: /en/studio -> /ru/studio */
export function switchLocale(pathname: string, next: Locale): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] && isLocale(parts[0])) parts.shift();
  return "/" + [next, ...parts].join("/");
}

/** First supported language in an Accept-Language header. */
export function matchLocale(header: string | null): Locale {
  const wanted = (header ?? "")
    .split(",")
    .map((item) => {
      const [tag, ...params] = item.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q.trim().slice(2)) : 1 };
    })
    .filter((item) => item.q > 0)
    .sort((a, b) => b.q - a.q);
  return wanted.map((item) => item.lang).find(isLocale) ?? defaultLocale;
}
