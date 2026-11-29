import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { defaultLang, langPrefix, type Lang } from "../../../lib/i18n";
import { getIdentity, getPages } from "../../../lib/site";
import { getPosts } from "../../../lib/writing";

export async function getStaticPaths() {
  const { entries } = await getPages("writing");
  return entries.map((page) => ({
    params: { lang: page.data.lang === defaultLang ? undefined : page.data.lang },
    props: { page },
  }));
}

export async function GET(context: APIContext) {
  const { page } = context.props as { page: Awaited<ReturnType<typeof getPages>>["entries"][number] };
  const lang = page.data.lang as Lang;
  const prefix = langPrefix(lang);
  const { name } = await getIdentity(lang);
  const posts = await getPosts(lang);

  return rss({
    title: [page.data.title, name].filter(Boolean).join(" · "),
    description: page.data.description ?? "",
    site: new URL(`${prefix}/writing/`, context.site!).href,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: `${prefix}/writing/${p.slug}`,
    })),
    customData: `<language>${lang === "pt" ? "pt-BR" : lang}</language>`,
  });
}
