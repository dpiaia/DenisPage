import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import type { Loader } from "astro/loaders";

/**
 * Igual ao glob, mas começa do zero a cada carga. Sem isso, quando a pasta fica vazia
 * o glob só avisa e o último texto apagado continua no cache local.
 */
function freshGlob(options: Parameters<typeof glob>[0]): Loader {
  const loader = glob(options);
  return {
    ...loader,
    load: async (context) => {
      context.store.clear();
      return loader.load(context);
    },
  };
}

/** Páginas em Markdown: content/<lang>/<página>.md (id = "<lang>/<página>"). */
const pages = defineCollection({
  loader: glob({ base: "./content", pattern: "*/*.md" }),
  schema: ({ image }) => z.object({
    /** Foto da capa (polaroide), caminho relativo ao arquivo .md. */
    photo: image().optional(),
    lang: z.enum(["pt", "en", "es"]),
    page: z.string(),
    title: z.string().optional(),
    description: z.string().optional(),
    /** Texto exibido quando a lista da página está vazia (ex.: /writing sem textos). */
    empty: z.string().optional(),
  }),
});

/** Textos de interface (link de pular, nome do idioma etc.), um arquivo por idioma. */
const ui = defineCollection({
  loader: glob({ base: "./content", pattern: "*/ui.json" }),
  schema: z.record(z.string()),
});

/** Textos: content/<lang>/writing/<slug>.md (id = "<lang>/writing/<slug>"). */
const writing = defineCollection({
  loader: freshGlob({ base: "./content", pattern: "*/writing/*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    /** Post original no LinkedIn, quando houver. */
    linkedin: z.string().url().optional(),
    draft: z.boolean().default(false),
  }),
});

/** Cases: content/<lang>/work/<slug>.md (id = "<lang>/work/<slug>"). Cada "## " é um capítulo. */
const work = defineCollection({
  loader: freshGlob({ base: "./content", pattern: "*/work/*.md" }),
  schema: z.object({
    title: z.string(),
    /** Frase de abertura, em destaque. */
    lead: z.string(),
    description: z.string(),
    company: z.string().optional(),
    period: z.string().optional(),
    role: z.string().optional(),
    /** Tempo de leitura, como o Denis escreveu ("7 min"). */
    readingTime: z.string().optional(),
    /** Foto de capa, em public/ (ex.: /cases/ifood/patinete.webp), e a descrição dela. */
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    /** Temas do case, mostrados na abertura. */
    tags: z.array(z.string()).default([]),
    /** "case" entra nos Cases (numeração e próximo case); "builder" é a página de um projeto da seção Builder. */
    group: z.enum(["case", "builder"]).default("case"),
    /** Ordem no carrossel e no "próximo case". */
    order: z.number().default(99),
    draft: z.boolean().default(false),
  }),
});

/** Pins do mapa da home: content/<lang>/lugares.yaml, uma lista por idioma. */
const places = defineCollection({
  loader: glob({ base: "./content", pattern: "*/lugares.yaml" }),
  schema: z.array(
    z.object({
      id: z.string(),
      city: z.string(),
      country: z.string(),
      countryCode: z.enum(["BR", "CO", "MX"]).optional(),
      lat: z.number(),
      lng: z.number(),
      label: z.string(),
      home: z.boolean().default(false),
      stints: z.array(
        z.object({
          company: z.string(),
          role: z.string(),
          period: z.string().optional(),
          /** Uma linha sobre a empresa. */
          about: z.string().optional(),
          /** Duas ou três linhas sobre o que o Denis fez lá. */
          did: z.string().optional(),
        }),
      ),
    }),
  ),
});

export const collections = { pages, ui, writing, places, work };
