import { readFile } from "node:fs/promises";
import { join } from "node:path";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";

const font = (pkg: string, file: string) =>
  readFile(join(process.cwd(), "node_modules/@fontsource", pkg, "files", file));

let fonts: Promise<Parameters<typeof satori>[1]["fonts"]> | undefined;
const loadFonts = () =>
  (fonts ??= Promise.all([
    font("newsreader", "newsreader-latin-500-normal.woff"),
    font("ibm-plex-mono", "ibm-plex-mono-latin-500-normal.woff"),
    font("caveat", "caveat-latin-700-normal.woff"),
  ]).then(([serif, mono, hand]) => [
    { name: "Newsreader", data: serif, weight: 500, style: "normal" },
    { name: "IBM Plex Mono", data: mono, weight: 500, style: "normal" },
    { name: "Caveat", data: hand, weight: 700, style: "normal" },
  ]));

type Node = { type: string; props: Record<string, unknown> & { children?: unknown } };
const el = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

/** Imagem de preview 1200×630 no estilo do mural: folha presa com fita na cortiça e, quando houver, a polaroide. */
export async function renderOgImage({
  kicker,
  title,
  footer,
  photo,
  caption,
}: {
  kicker: string;
  title: string;
  footer: string;
  /** Foto em data URI (jpeg/png). */
  photo?: string;
  caption?: string;
}) {
  const size = title.length > 110 ? 48 : title.length > 70 ? 56 : 68;
  const tape = (style: Record<string, unknown>) =>
    el("div", { position: "absolute", width: 120, height: 34, background: "rgba(250,246,228,0.7)", ...style });
  const svg = await satori(
    el(
      "div",
      {
        width: 1200,
        height: 630,
        boxSizing: "border-box", // sem isso o padding soma ao tamanho e o rodapé sai do quadro
        display: "flex",
        alignItems: "center",
        gap: 48,
        padding: "0 64px",
        background: "radial-gradient(circle at 50% 40%, #b98d62 0%, #a77b50 60%, #7d5a37 100%)",
        fontFamily: "Newsreader",
        color: "#1b1a17",
      },
      [
        el(
          "div",
          {
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: 1,
            height: 470,
            padding: "44px 52px",
            background: "#fbf9f4",
            boxShadow: "0 24px 40px -12px rgba(30,15,0,0.6)",
            transform: "rotate(-1deg)",
          },
          [
            tape({ top: -16, left: 40, transform: "rotate(-4deg)" }),
            tape({ top: -14, right: 48, transform: "rotate(5deg)" }),
            el("div", { fontFamily: "IBM Plex Mono", fontSize: 22, color: "#5d5a53", letterSpacing: "0.04em" }, kicker),
            el("div", { fontSize: size, lineHeight: 1.1, letterSpacing: "-0.02em" }, title),
            el("div", { fontFamily: "Caveat", fontSize: 34, color: "#c8322a" }, footer),
          ],
        ),
        ...(photo
          ? [
              el(
                "div",
                {
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  width: 300,
                  padding: "16px 16px 0",
                  height: 370,
                  background: "#ffffff",
                  boxShadow: "0 24px 40px -12px rgba(30,15,0,0.6)",
                  transform: "rotate(3deg)",
                },
                [
                  tape({ top: -16, left: 90, transform: "rotate(-2deg)" }),
                  { type: "img", props: { src: photo, width: 268, height: 268, style: { objectFit: "cover" } } },
                  el("div", { fontFamily: "Caveat", fontSize: 38, color: "#2a3b8f", marginTop: 12 }, caption ?? ""),
                ],
              ),
            ]
          : []),
      ],
    ) as unknown as Parameters<typeof satori>[0],
    { width: 1200, height: 630, fonts: await loadFonts() },
  );
  return new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
}
