// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  // Publicado no GitHub Pages, na subpasta do repositório.
  site: "https://dpiaia.github.io",
  base: "/DenisPage",
  trailingSlash: "ignore",
  i18n: {
    defaultLocale: "pt",
    locales: ["pt", "en"],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: "pt", locales: { pt: "pt-BR", en: "en" } },
      filter: (page) => !page.includes("/og/"),
    }),
  ],
});
