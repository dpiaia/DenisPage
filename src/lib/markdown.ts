import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";
import { visit } from "unist-util-visit";
import type { Heading, Root, Text } from "mdast";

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

export async function renderMarkdown(md: string): Promise<string> {
  return String(await processor.process(md)).replace(MISSING, '<mark class="missing">[__]</mark>');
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
