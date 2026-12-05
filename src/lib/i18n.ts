export const langs = ["pt", "en", "es"] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = "pt";

/** Subpasta onde o site é publicado (ex.: "/DenisPage"), sem barra no fim; "" na raiz. */
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Caminho interno com a subpasta do site na frente. Âncoras e links externos passam direto. */
export const withBase = (path: string) => (path.startsWith("/") && !path.startsWith("//") ? `${BASE}${path}` : path);

/** Prefixo da rota, já com a subpasta: "/DenisPage" no idioma padrão, "/DenisPage/en" nos demais. */
export const langPrefix = (lang: Lang) => `${BASE}${lang === defaultLang ? "" : `/${lang}`}`;

export const htmlLang: Record<Lang, string> = { pt: "pt-BR", en: "en", es: "es" };
