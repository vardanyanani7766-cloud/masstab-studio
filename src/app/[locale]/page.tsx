import { ContactSection } from "@/components/home/ContactSection";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { Services } from "@/components/home/Services";
import { Photo } from "@/components/media/Photo";
import { site } from "@/content/site";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/metadata";

export const generateMetadata = ({ params }: LocaleParams) => pageMetadata(params, "home");

export default async function HomePage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  return (
    <>
      <Hero
        image={<Photo folder="site" name="hero" alt={t.home.heroAlt} sizes="105vw" priority position={site.focus.hero} />}
        name={site.name}
        srTitle={t.home.srTitle}
        line={t.home.heroLine}
        city={t.common.city}
        scroll={t.common.scroll}
      />
      <Intro locale={locale} t={t} />
      <FeaturedProjects locale={locale} t={t} />
      <Services t={t} />
      <ContactSection locale={locale} t={t} />
    </>
  );
}
