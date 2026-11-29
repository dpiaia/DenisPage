import { readFile } from "node:fs/promises";
import { join } from "node:path";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";

const font = (pkg: string, file: string) =>
  readFile(join(process.cwd(), "node_modules/@fontsource", pkg, "files", file));

let fonts: Promise<Parameters<typeof satori>[1]["fonts"]> | undefined;
const loadFonts = () =>
  (fonts ??= Promise.all([
    font("newsreader", "newsreader-latin-400-normal.woff"),
    font("instrument-sans", "instrument-sans-latin-400-normal.woff"),
    font("instrument-sans", "instrument-sans-latin-600-normal.woff"),
  ]).then(([serif, sans, sansBold]) => [
    { name: "Newsreader", data: serif, weight: 400, style: "normal" },
    { name: "Instrument Sans", data: sans, weight: 400, style: "normal" },
    { name: "Instrument Sans", data: sansBold, weight: 600, style: "normal" },
  ]));

type Node = { type: string; props: Record<string, unknown> & { children?: unknown } };
const el = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

/** Imagem de preview 1200×630: linha de cima, título grande, domínio embaixo. */
export async function renderOgImage({ kicker, title, footer }: { kicker: string; title: string; footer: string }) {
  const size = title.length > 110 ? 52 : title.length > 70 ? 62 : 76;
  const svg = await satori(
    el(
      "div",
      {
        width: 1200,
        height: 630,
        boxSizing: "border-box", // sem isso o padding soma ao tamanho e o rodapé sai do quadro
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "#f6f4ef",
        color: "#16150f",
        fontFamily: "Instrument Sans",
      },
      [
        el("div", { fontSize: 26, fontWeight: 600 }, kicker),
        el(
          "div",
          { fontFamily: "Newsreader", fontSize: size, lineHeight: 1.08, letterSpacing: "-0.02em", maxWidth: 980 },
          title,
        ),
        el("div", { display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#5c5950" }, [
          el("div", { width: 20, height: 20, borderRadius: 4, background: "#a83d17" }),
          el("div", {}, footer),
        ]),
      ],
    ) as unknown as Parameters<typeof satori>[0],
    { width: 1200, height: 630, fonts: await loadFonts() },
  );
  return new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
}
