import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/** Páginas em Markdown: content/<lang>/<página>.md (id = "<lang>/<página>"). */
const pages = defineCollection({
  loader: glob({ base: "./content", pattern: "*/*.md" }),
  schema: z.object({
    lang: z.enum(["pt", "en"]),
    page: z.string(),
    title: z.string().optional(),
    description: z.string().optional(),
  }),
});

/** Textos de interface (link de pular, nome do idioma etc.), um arquivo por idioma. */
const ui = defineCollection({
  loader: glob({ base: "./content", pattern: "*/ui.json" }),
  schema: z.record(z.string()),
});

/** Textos: content/<lang>/writing/<slug>.md (id = "<lang>/writing/<slug>"). */
const writing = defineCollection({
  loader: glob({ base: "./content", pattern: "*/writing/*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    /** Post original no LinkedIn, quando houver. */
    linkedin: z.string().url().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { pages, ui, writing };
