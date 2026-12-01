import { getCollection, getEntry } from "astro:content";
import { splitHomeSections } from "./home";
import type { Lang } from "./i18n";
import { stripMarkers } from "./markdown";

/** Páginas de um tipo (home, writing…) e os idiomas em que existem. */
export async function getPages(page: string) {
  const entries = await getCollection("pages", (e) => e.data.page === page);
  return { entries, available: entries.map((e) => e.data.lang as Lang) };
}

/**
 * Lido da abertura da home de cada idioma (cai no PT se faltar):
 * nome (# ), função (**…**), título (## ) e a frase logo abaixo do título.
 * Tudo sem as marcações do mural.
 */
export async function getIdentity(lang: Lang) {
  const home = (await getEntry("pages", `${lang}/home`)) ?? (await getEntry("pages", "pt/home"));
  const opening = splitHomeSections(home?.body ?? "").find((s) => s.number === 1)?.markdown ?? "";
  const afterHeadline = opening.split(/^##\s+.+$/m)[1] ?? "";
  const thesis = afterHeadline
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .find((p) => p && !p.startsWith(">") && !p.startsWith("[") && !p.startsWith("!"));
  return {
    name: stripMarkers(opening.match(/^#\s+(.+)$/m)?.[1] ?? ""),
    role: stripMarkers(opening.match(/^\*\*(.+)\*\*$/m)?.[1] ?? ""),
    headline: stripMarkers(opening.match(/^##\s+(.+)$/m)?.[1] ?? ""),
    thesis: stripMarkers(thesis ?? ""),
    photo: home?.data.photo,
  };
}

export async function getUi(lang: Lang): Promise<Record<string, string>> {
  return (await getEntry("ui", `${lang}/ui`))?.data ?? {};
}

/** Caminho da imagem de preview gerada em /og/. */
export const ogPath = (lang: Lang, key: string) => `/og/${lang}/${key}.png`;
