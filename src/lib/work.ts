import { getCollection } from "astro:content";
import type { Lang } from "./i18n";

/** Cases de um idioma, na ordem do carrossel. O slug é o nome do arquivo. */
export async function getCases(lang: Lang) {
  const all = await getCollection("work", (e) => e.id.startsWith(`${lang}/work/`) && !e.data.draft);
  return all
    .map((e) => ({ ...e, slug: e.id.split("/").pop()! }))
    .sort((a, b) => a.data.order - b.data.order);
}
