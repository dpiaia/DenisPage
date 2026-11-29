import type { APIContext } from "astro";
import { htmlLang, langs, type Lang } from "../../lib/i18n";
import { renderOgImage } from "../../lib/og";
import { getIdentity, getPages } from "../../lib/site";
import { getPosts } from "../../lib/writing";

interface OgProps {
  kicker: string;
  title: string;
}

/** Uma imagem por página: /og/<lang>/index.png, /og/<lang>/writing.png, /og/<lang>/writing/<slug>.png */
export async function getStaticPaths() {
  const paths: { params: { key: string }; props: OgProps }[] = [];
  const homes = (await getPages("home")).entries;
  const writingPages = (await getPages("writing")).entries;

  for (const lang of langs as readonly Lang[]) {
    const { name, role, thesis } = await getIdentity(lang);
    if (homes.some((h) => h.data.lang === lang)) {
      paths.push({ params: { key: `${lang}/index` }, props: { kicker: `${name} · ${role}`, title: thesis } });
    }
    const writing = writingPages.find((w) => w.data.lang === lang);
    if (writing?.data.title) {
      paths.push({ params: { key: `${lang}/writing` }, props: { kicker: name, title: writing.data.title } });
    }
    const dateFormat = new Intl.DateTimeFormat(htmlLang[lang], { dateStyle: "long", timeZone: "UTC" });
    for (const post of await getPosts(lang)) {
      paths.push({
        params: { key: `${lang}/writing/${post.slug}` },
        props: { kicker: `${name} · ${dateFormat.format(post.data.date)}`, title: post.data.title },
      });
    }
  }
  return paths;
}

export async function GET({ props, site }: APIContext) {
  const { kicker, title } = props as OgProps;
  const png = await renderOgImage({ kicker, title, footer: site!.hostname });
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}
