import { getCollection, getEntry } from "astro:content";
import { splitHomeSections } from "./home";
import type { Lang } from "./i18n";

/** Páginas de um tipo (home, writing…) e os idiomas em que existem. */
export async function getPages(page: string) {
  const entries = await getCollection("pages", (e) => e.data.page === page);
  return { entries, available: entries.map((e) => e.data.lang as Lang) };
}

/** Nome, título e tese, lidos da abertura da home de cada idioma (cai no PT se faltar). */
export async function getIdentity(lang: Lang) {
  const home = (await getEntry("pages", `${lang}/home`)) ?? (await getEntry("pages", "pt/home"));
  const opening = splitHomeSections(home?.body ?? "").find((s) => s.number === 1)?.markdown ?? "";
  return {
    name: opening.match(/^#\s+(.+)$/m)?.[1] ?? "",
    role: opening.match(/^\*\*(.+)\*\*$/m)?.[1] ?? "",
    thesis: opening.match(/^##\s+(.+)$/m)?.[1] ?? "",
  };
}

export async function getUi(lang: Lang): Promise<Record<string, string>> {
  return (await getEntry("ui", `${lang}/ui`))?.data ?? {};
}

/** Caminho da imagem de preview gerada em /og/. */
export const ogPath = (lang: Lang, key: string) => `/og/${lang}/${key}.png`;
