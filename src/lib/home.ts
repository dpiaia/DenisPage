/**
 * A home é um único Markdown dividido por `---`.
 * Cada bloco começa com `<!-- Seção N · Nome -->`, que identifica a seção.
 */
export interface HomeSection {
  number: number;
  name: string;
  markdown: string;
}

const MARKER = /<!--\s*Se[cç][aã]o\s+(\d+)\s*·\s*(.*?)\s*-->/i;

export function splitHomeSections(body: string): HomeSection[] {
  return body
    .split(/^\s*---\s*$/m)
    .map((chunk) => {
      const match = chunk.match(MARKER);
      if (!match) return null;
      return {
        number: Number(match[1]),
        name: match[2],
        markdown: chunk.replace(MARKER, "").trim(),
      };
    })
    .filter((s): s is HomeSection => s !== null);
}
