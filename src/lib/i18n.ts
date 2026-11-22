export const langs = ["pt", "en"] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = "pt";

/** Prefixo da rota: "" para o idioma padrão, "/en" para os demais. */
export const langPrefix = (lang: Lang) => (lang === defaultLang ? "" : `/${lang}`);

export const htmlLang: Record<Lang, string> = { pt: "pt-BR", en: "en" };
