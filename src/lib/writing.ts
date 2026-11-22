import { getCollection } from "astro:content";
import type { Lang } from "./i18n";

/** Textos publicados de um idioma, do mais novo para o mais antigo. */
export async function getPosts(lang: Lang) {
  const posts = await getCollection(
    "writing",
    (p) => p.id.startsWith(`${lang}/`) && !p.data.draft,
  );
  return posts
    .map((p) => ({ ...p, slug: p.id.split("/").pop()! }))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
