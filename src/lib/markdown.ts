import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";
import { visit } from "unist-util-visit";
import type { Heading, Root, Text } from "mdast";
import { BASE } from "./i18n";

/** `## Título {#id}` vira `<h2 id="id">Título</h2>`. */
function remarkHeadingIds() {
  return (tree: Root) => {
    visit(tree, "heading", (node: Heading) => {
      const last = node.children.at(-1);
      if (last?.type !== "text") return;
      const match = (last as Text).value.match(/\s*\{#([\w-]+)\}\s*$/);
      if (!match) return;
      (last as Text).value = (last as Text).value.slice(0, match.index);
      node.data = { ...node.data, hProperties: { ...(node.data?.hProperties ?? {}), id: match[1] } };
    });
  };
}

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkHeadingIds)
  .use(remarkRehype, { allowDangerousHtml: false })
  .use(rehypeStringify);

/** Marcador de conteúdo faltando: `[__]` fica destacado na página até o Denis preencher. */
const MISSING = /\[__\]/g;

/** Círculo de caneta desenhado à mão, esticado em volta do trecho. */
const CIRCLE_SVG =
  '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
  '<path d="M46 1 C 86 -2, 104 20, 103 50 C 102 82, 76 101, 47 99 C 14 97, -4 78, -3 48 C -2 20, 22 4, 63 4"/></svg>';

/**
 * Marcações do mural, escritas direto no Markdown:
 *   ==texto==   marca-texto
 *   ((texto))   circulado de caneta
 *   ~~texto~~   riscado (GFM)
 */
function applyMarkers(html: string): string {
  return html
    .replace(/==([^=<>]+?)==/g, '<mark class="hl">$1</mark>')
    .replace(/\(\(([^()<>]+?)\)\)/g, `<span class="circled">$1${CIRCLE_SVG}</span>`)
    .replace(MISSING, '<mark class="missing">[__]</mark>')
    // Links internos do Markdown ("/work/…") ganham a subpasta do site
    .replace(/href="\/(?!\/)/g, `href="${BASE}/`)
    // Imagens do Markdown ("/cases/…") também
    .replace(/<img src="\/(?!\/)/g, `<img loading="lazy" decoding="async" src="${BASE}/`);
}

/** Tira as marcações para usar o texto em <title>, description e imagem de preview. */
export function stripMarkers(md: string): string {
  return md
    .replace(/==([^=]+?)==/g, "$1")
    .replace(/\(\(([^()]+?)\)\)/g, "$1")
    .replace(/~~([^~]+?)~~/g, "$1")
    .replace(/\*\*([^*]+?)\*\*/g, "$1");
}

export async function renderMarkdown(md: string): Promise<string> {
  return applyMarkers(String(await processor.process(md)));
}

/** Renderiza um trecho curto sem o `<p>` em volta (para títulos, chamadas etc.). */
export async function renderInline(md: string): Promise<string> {
  return (await renderMarkdown(md)).trim().replace(/^<p>([\s\S]*)<\/p>$/, "$1");
}

/** Separa o `## título` do resto: { titleMd, id, body }. */
export function splitTitle(md: string) {
  const match = md.match(/^##\s+(.+?)(?:\s*\{#([\w-]+)\})?\s*$/m);
  return {
    title: match?.[1] ?? "",
    id: match?.[2],
    body: match ? md.replace(match[0], "").trim() : md,
  };
}
