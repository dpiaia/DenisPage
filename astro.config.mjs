// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://piaianet.com",
  trailingSlash: "ignore",
  i18n: {
    defaultLocale: "pt",
    locales: ["pt", "en"],
    routing: { prefixDefaultLocale: false },
  },
});
