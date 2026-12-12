import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { site } from "@/content/site";
import { locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { fontVariables } from "@/lib/fonts";
import { resolveLocale, type LocaleParams } from "@/lib/metadata";
import "../globals.css";

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  robots: { index: site.indexable, follow: site.indexable },
};

export const viewport: Viewport = { themeColor: "#12110f", viewportFit: "cover" };

export default async function LocaleLayout({ children, params }: LocaleParams & { children: React.ReactNode }) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  return (
    <html lang={locale} className={fontVariables}>
      <body className="flex min-h-svh flex-col font-sans antialiased">
        <MotionProvider>
          <a href="#main" className="label sr-only bg-chalk text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:p-4">
            {t.a11y.skip}
          </a>
          <Header locale={locale} nav={t.nav} languageLabel={t.a11y.language} />
          <main id="main" className="flex-1">{children}</main>
          <Footer locale={locale} t={t} />
        </MotionProvider>
      </body>
    </html>
  );
}
