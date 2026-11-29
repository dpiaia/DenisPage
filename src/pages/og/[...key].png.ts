import type { APIContext } from "astro";
import { htmlLang, langs, type Lang } from "../../lib/i18n";
import { renderOgImage } from "../../lib/og";
import { getIdentity, getPages, getUi } from "../../lib/site";
import { getPosts } from "../../lib/writing";

interface OgProps {
  kicker: string;
  title: string;
  classification?: string;
  stamp?: string;
}

/** Uma imagem por página: /og/<lang>/index.png, /og/<lang>/writing.png, /og/<lang>/writing/<slug>.png */
export async function getStaticPaths() {
  const paths: { params: { key: string }; props: OgProps }[] = [];
  const homes = (await getPages("home")).entries;
  const writingPages = (await getPages("writing")).entries;

  for (const lang of langs as readonly Lang[]) {
    const { name, role, thesis } = await getIdentity(lang);
    const { classification, stamp } = await getUi(lang);
    if (homes.some((h) => h.data.lang === lang)) {
      paths.push({ params: { key: `${lang}/index` }, props: { kicker: name, title: thesis, classification, stamp } });
    }
    const writing = writingPages.find((w) => w.data.lang === lang);
    if (writing?.data.title) {
      paths.push({ params: { key: `${lang}/writing` }, props: { kicker: name, title: writing.data.title, classification, stamp } });
    }
    const dateFormat = new Intl.DateTimeFormat(htmlLang[lang], { dateStyle: "long", timeZone: "UTC" });
    for (const post of await getPosts(lang)) {
      paths.push({
        params: { key: `${lang}/writing/${post.slug}` },
        props: { kicker: `${name} · ${dateFormat.format(post.data.date)}`, title: post.data.title, classification, stamp },
      });
    }
  }
  return paths;
}

export async function GET({ props, site }: APIContext) {
  const png = await renderOgImage({ ...(props as OgProps), footer: site!.hostname });
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}
