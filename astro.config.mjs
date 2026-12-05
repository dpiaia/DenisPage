// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

const onVercel = Boolean(process.env.VERCEL);

export default defineConfig({
  // No Vercel (VERCEL=1 no build) o site mora na raiz de denispiaia.com.br;
  // no GitHub Pages, na subpasta do repositório.
  site: onVercel ? "https://denispiaia.com.br" : "https://dpiaia.github.io",
  base: onVercel ? "/" : "/DenisPage",
  trailingSlash: "ignore",
  i18n: {
    defaultLocale: "pt",
    locales: ["pt", "en", "es"],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: "pt", locales: { pt: "pt-BR", en: "en", es: "es" } },
      filter: (page) => !page.includes("/og/"),
    }),
  ],
});
