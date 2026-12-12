import { Photo } from "@/components/media/Photo";
import { categories } from "@/content/categories";
import type { Dictionary } from "@/i18n/dictionaries";
import { ServicesList } from "./ServicesList";

export function Services({ t }: { t: Dictionary }) {
  const items = categories.map((key) => ({
    key,
    title: t.categories[key],
    text: t.categoryText[key],
    image: <Photo folder="services" name={key} alt={t.categories[key]} sizes="(min-width: 1024px) 50vw, 100vw" />,
  }));
  return (
    <section id="services" className="scroll-mt-16 bg-ink py-28 text-chalk md:py-44">
      <ServicesList heading={t.home.servicesTitle} items={items} />
    </section>
  );
}
