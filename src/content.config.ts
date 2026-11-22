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

export const collections = { pages, ui };
