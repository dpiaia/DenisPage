import { readFile } from "node:fs/promises";
import { join } from "node:path";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";

const font = (pkg: string, file: string) =>
  readFile(join(process.cwd(), "node_modules/@fontsource", pkg, "files", file));

let fonts: Promise<Parameters<typeof satori>[1]["fonts"]> | undefined;
const loadFonts = () =>
  (fonts ??= Promise.all([
    font("special-elite", "special-elite-latin-400-normal.woff"),
    font("courier-prime", "courier-prime-latin-400-normal.woff"),
    font("courier-prime", "courier-prime-latin-700-normal.woff"),
  ]).then(([type, mono, monoBold]) => [
    { name: "Special Elite", data: type, weight: 400, style: "normal" },
    { name: "Courier Prime", data: mono, weight: 400, style: "normal" },
    { name: "Courier Prime", data: monoBold, weight: 700, style: "normal" },
  ]));

type Node = { type: string; props: Record<string, unknown> & { children?: unknown } };
const el = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

/** Imagem de preview 1200×630 no estilo do dossiê: faixa de classificação, ficha, carimbo. */
export async function renderOgImage({
  kicker,
  title,
  footer,
  classification,
  stamp,
}: {
  kicker: string;
  title: string;
  footer: string;
  classification?: string;
  stamp?: string;
}) {
  const size = title.length > 110 ? 50 : title.length > 70 ? 58 : 70;
  const RED = "#b0241b";
  const band = (text: string) =>
    el(
      "div",
      {
        display: "flex",
        justifyContent: "center",
        height: 44,
        alignItems: "center",
        background: RED,
        color: "#f2ecdc",
        fontSize: 20,
        fontWeight: 700,
        letterSpacing: "0.2em",
        textTransform: "uppercase",
      },
      text,
    );
  const svg = await satori(
    el(
      "div",
      {
        width: 1200,
        height: 630,
        boxSizing: "border-box", // sem isso o padding soma ao tamanho e o rodapé sai do quadro
        display: "flex",
        flexDirection: "column",
        background: "#f2ecdc",
        color: "#1c1a15",
        fontFamily: "Courier Prime",
      },
      [
        band(classification ? `${classification} // ${footer}` : footer),
        el(
          "div",
          {
            position: "relative",
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            margin: "36px 56px",
            padding: "40px 48px",
            border: "1px solid #c9bea3",
            background: "#e9e0c9",
          },
          [
            el("div", { fontSize: 24, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#575143", maxWidth: 760 }, kicker),
            el("div", { fontFamily: "Special Elite", fontSize: size, lineHeight: 1.1, maxWidth: 980 }, title),
            ...(stamp
              ? [
                  el(
                    "div",
                    {
                      position: "absolute",
                      top: 34,
                      right: 40,
                      display: "flex",
                      padding: "10px 18px 6px",
                      border: `5px double ${RED}`,
                      color: RED,
                      fontFamily: "Special Elite",
                      fontSize: 40,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      transform: "rotate(-8deg)",
                      opacity: 0.9,
                    },
                    stamp,
                  ),
                ]
              : []),
          ],
        ),
      ],
    ) as unknown as Parameters<typeof satori>[0],
    { width: 1200, height: 630, fonts: await loadFonts() },
  );
  return new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
}
