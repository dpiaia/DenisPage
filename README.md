# DenisPage

Site pessoal e portfólio de Denis Piaia — [piaianet.com](https://piaianet.com).

Astro (estático), conteúdo em Markdown em `content/<lang>/`. Briefing completo em [CLAUDE.md](CLAUDE.md).

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # gera dist/
pnpm check    # tipos
```

## Publicar um texto

Crie `content/pt/writing/<slug>.md`:

```md
---
title: "Título do texto"
description: "Uma frase que aparece na lista, no RSS e no preview."
date: 2026-12-01
linkedin: https://www.linkedin.com/posts/...   # opcional
draft: false                                   # true esconde o texto
---

Corpo em Markdown.
```

O texto aparece em `/writing`, na home (os 3 mais recentes), no RSS (`/writing/rss.xml`) e no sitemap, e ganha uma imagem de preview própria em `/og/pt/writing/<slug>.png`.
Com o `pnpm dev` rodando, reinicie o servidor se a pasta `writing` estava vazia.

## Marcações do mural

No Markdown de qualquer seção:

| Escreva | Vira |
|---|---|
| `==texto==` | marca-texto amarelo |
| `((texto))` | circulado de caneta vermelha |
| `~~texto~~` | riscado de caneta |
| `> texto` (só na abertura) | anotação à mão na margem |
| `[__]` | lacuna a preencher, destacada |

A foto da capa é o campo `photo` no topo de `content/pt/home.md`.
