---
title: Quem está na foto
lead: A galeria do Detach! 26 em que você se acha pelo rosto.
description: 1.384 fotos do evento e 224 pessoas agrupadas automaticamente por rosto. Dá para filtrar por pessoa, dar nome junto com a comunidade e achar as suas fotos com uma selfie que não sai do aparelho.
role: Design, código e dados, com IA
period: nov 2026
readingTime: 4 min
tags: [Builder, IA, Visão computacional, Comunidade]
group: builder
order: 1
---

<!--
Página de projeto da seção Builder (group: builder): mesma estrutura dos cases, sem entrar na numeração deles.
Fonte: README e histórico do repositório dpiaia/detach-pics-26. Onde faltar informação, deixe [__].
-->

## Em resumo

| | |
|---|---|
| **O que é** | A galeria de fotos do Detach! 26, com filtro por rosto |
| **No ar** | [dpiaia.github.io/detach-pics-26](https://dpiaia.github.io/detach-pics-26/) |
| **Feito com** | Claude Code, Python, OpenCV, ONNX Runtime e Supabase |
| **Quando** | 22 e 23 de novembro de 2026 |

## Contexto

A ideia surgiu durante o Detach! 26, em Fortaleza/CE. As fotos do evento ficaram em duas pastas do Google Drive, a D1 e a D2: 1.384 fotos no total.

## O problema

Durante o evento, percebi que as pessoas passavam muito tempo procurando as próprias fotos. Numa pasta do Drive, achar as suas significa passar por todas, uma por uma: era difícil e tomava tempo. A ideia foi trazer uma interface fácil, em que a pessoa envia uma foto e já acha todas as suas.

## O que eu fiz

Uma galeria que reconhece os rostos e agrupa as fotos por pessoa.

:::photos
![Topo da galeria Quem está na foto](/cases/quem-esta-na-foto/inicio.webp "O começo da galeria: a busca por selfie e a foto mais amada. Nos prints, as fotos estão borradas.")
![Galeria com a fileira de rostos](/cases/quem-esta-na-foto/galeria.webp "A galeria, com a fileira de rostos para filtrar por pessoa.")
:::

:::stats
- **1.384** fotos do evento
- **224** pessoas agrupadas pelo rosto
- **~98%** de acerto na busca por selfie
:::

- **Filtro por rosto.** Um clique num rosto mostra só as fotos daquela pessoa. Com vários rostos, aparecem as fotos em que todos estão juntos.
- **Busca por selfie.** Você tira ou envia uma foto e vê só as suas. Tudo roda no navegador: a foto não sai do aparelho.
- **Nomes colaborativos.** Qualquer pessoa sugere o nome de quem está na foto, e os outros votam. Quem não quiser aparecer clica em "Sou eu e não quero meu nome aqui", e o nome some na hora.
- **Fotos mais amadas.** Um coração em cada foto e um ranking das preferidas.
- **Feito para levar embora.** Baixar e compartilhar cada foto, baixar todas as fotos do filtro num ZIP, e o filtro vai junto no link compartilhado.
- **Com a cara do evento.** A linguagem visual do Detach! 26 e um convite para o Detach! 27.

## Como fiz

:::timeline
1. **Detectar.** Cada foto passa por um detector de rostos (YuNet), que acha os rostos e os pontos de referência de cada um.
2. **Reconhecer.** Cada rosto vira um vetor com um modelo de reconhecimento facial (ArcFace).
3. **Agrupar.** Rostos parecidos viram uma pessoa. Quem aparece em só uma foto, ou só em rostos pequenos e borrados, fica de fora.
4. **Publicar.** O site é estático, no GitHub Pages. A foto ampliada vem direto do Drive.
:::

Para a busca por selfie, usei um modelo menor (MobileFaceNet, 13 MB), que só é baixado quando alguém usa a busca e roda inteiro no navegador. Quando a semelhança fica abaixo de 0,5, a página pergunta em vez de afirmar.

Os nomes ficam no Supabase, com as tabelas fechadas: o site só conversa com funções específicas para sugerir, votar e pedir remoção.

:::quote
A foto não sai do aparelho.
:::

## O que mudou

As pessoas começaram a usar o site, a encontrar as suas fotos e a votar nas preferidas. Muita gente veio falar comigo com ideias de melhoria, e várias entraram no site ao longo do projeto.

Acredito que o evento também ganhou com isso: todo mundo teve acesso fácil às fotos, e é provável que a próxima edição já venha com algo desse tipo.

## O que aprendi

As pessoas querem comodidade, querem as coisas fáceis, na mão. Uma interface que entrega isso agrega muito mais valor ao que ela se propõe.

Aprendi também que dá para usar a IA em coisas que, para alguns, parecem bobinhas, mas que entregam um resultado fantástico em pouco tempo.
