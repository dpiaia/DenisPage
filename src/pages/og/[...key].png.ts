import type { APIContext } from "astro";
import { htmlLang, langs, type Lang } from "../../lib/i18n";
import { renderOgImage } from "../../lib/og";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { getEntry } from "astro:content";
import { getIdentity, getPages } from "../../lib/site";
import { getPosts } from "../../lib/writing";
import { getBuilderPages, getCases } from "../../lib/work";

interface OgProps {
  kicker: string;
  title: string;
  photo?: string;
  caption?: string;
}

/**
 * Foto da capa como data URI. Lê o campo `photo` direto do frontmatter da home,
 * porque no build a imagem processada ainda não existe em disco quando a prévia é gerada.
 */
async function photoDataUri(lang: Lang): Promise<string | undefined> {
  const home = (await getEntry("pages", `${lang}/home`)) ?? (await getEntry("pages", "pt/home"));
  if (!home?.filePath) return undefined;
  const md = await readFile(resolve(home.filePath), "utf8");
  const field = md.match(/^photo:\s*(.+?)\s*$/m)?.[1];
  if (!field) return undefined;
  const path = resolve(dirname(resolve(home.filePath)), field);
  const mime = path.endsWith(".png") ? "image/png" : "image/jpeg";
  return `data:${mime};base64,${(await readFile(path)).toString("base64")}`;
}

/** Uma imagem por página: /og/<lang>/index.png, /og/<lang>/writing.png, /og/<lang>/writing/<slug>.png */
export async function getStaticPaths() {
  const paths: { params: { key: string }; props: OgProps }[] = [];
  const homes = (await getPages("home")).entries;
  const writingPages = (await getPages("writing")).entries;

  for (const lang of langs as readonly Lang[]) {
    const { name, role, headline } = await getIdentity(lang);
    const pic = await photoDataUri(lang);
    if (homes.some((h) => h.data.lang === lang)) {
      paths.push({ params: { key: `${lang}/index` }, props: { kicker: role, title: headline, photo: pic, caption: name } });
    }
    const writing = writingPages.find((w) => w.data.lang === lang);
    if (writing?.data.title) {
      paths.push({ params: { key: `${lang}/writing` }, props: { kicker: name, title: writing.data.title, photo: pic, caption: name } });
    }
    const dateFormat = new Intl.DateTimeFormat(htmlLang[lang], { dateStyle: "long", timeZone: "UTC" });
    for (const post of await getPosts(lang)) {
      paths.push({
        params: { key: `${lang}/writing/${post.slug}` },
        props: { kicker: `${name} · ${dateFormat.format(post.data.date)}`, title: post.data.title },
      });
    }
    for (const c of await getBuilderPages(lang)) {
      paths.push({
        params: { key: `${lang}/work/${c.slug}` },
        props: { kicker: `${name} · Builder`, title: c.data.title, photo: pic, caption: name },
      });
    }
    for (const c of await getCases(lang)) {
      paths.push({
        params: { key: `${lang}/work/${c.slug}` },
        props: { kicker: `${name} · Case`, title: c.data.title, photo: pic, caption: name },
      });
    }
  }
  return paths;
}

export async function GET({ props, site }: APIContext) {
  const png = await renderOgImage({ ...(props as OgProps), footer: site!.hostname });
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}
