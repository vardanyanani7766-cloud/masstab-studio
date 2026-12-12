import { PagePlaceholder } from "@/components/ui/PagePlaceholder";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/metadata";

export const generateMetadata = ({ params }: LocaleParams) => pageMetadata(params, "studio");

export default async function StudioPage({ params }: LocaleParams) {
  const t = getDictionary(await resolveLocale(params));
  return <PagePlaceholder title={t.nav.studio} note={t.common.inProgress} />;
}
