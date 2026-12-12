"use client";

import { useParams } from "next/navigation";
import { PagePlaceholder } from "@/components/ui/PagePlaceholder";
import { defaultLocale, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default function NotFound() {
  const raw = String(useParams().locale ?? "");
  const t = getDictionary(isLocale(raw) ? raw : defaultLocale);
  return <PagePlaceholder title={t.common.notFound} note="404" />;
}
