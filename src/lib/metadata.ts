import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/dictionaries";

export type LocaleParams = { params: Promise<{ locale: string }> };

export async function resolveLocale(params: LocaleParams["params"]): Promise<Locale> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale;
}

/** Title and description for one page. Alternate-language links arrive in Step 5. */
export async function pageMetadata(params: LocaleParams["params"], page: keyof Dictionary["meta"]): Promise<Metadata> {
  const { title, description } = getDictionary(await resolveLocale(params)).meta[page];
  return { title, description };
}
