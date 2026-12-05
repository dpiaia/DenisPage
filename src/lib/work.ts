import { getCollection } from "astro:content";
import type { Lang } from "./i18n";

async function getWork(lang: Lang, group: "case" | "builder") {
  const all = await getCollection("work", (e) => e.id.startsWith(`${lang}/work/`) && !e.data.draft && e.data.group === group);
  return all
    .map((e) => ({ ...e, slug: e.id.split("/").pop()! }))
    .sort((a, b) => a.data.order - b.data.order);
}

/** Cases de um idioma, na ordem do carrossel. O slug é o nome do arquivo. */
export const getCases = (lang: Lang) => getWork(lang, "case");

/** Páginas dos projetos da seção Builder (mesma rota /work/<slug>, fora da numeração dos cases). */
export const getBuilderPages = (lang: Lang) => getWork(lang, "builder");
