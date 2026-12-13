import { categories } from "@/content/categories";
import type { Dictionary } from "@/i18n/dictionaries";
import { ServicesList } from "./ServicesList";

export function Services({ t }: { t: Dictionary }) {
  const items = categories.map((key) => ({
    key,
    title: t.categories[key],
    text: t.categoryText[key],
  }));
  return (
    <section id="services" className="scroll-mt-16 bg-white py-28 text-chalk md:py-44">
      <ServicesList heading={t.home.servicesTitle} items={items} />
    </section>
  );
}
