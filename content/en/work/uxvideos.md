---
title: UXVIDEOS
lead: A parody of a video site, with only real UX videos.
description: 146 hand-picked UX videos, with Brazilian and Spanish-speaking channels alongside the American ones, parody titles written in 7 languages and a category just for AI. Version 2 of a 2017 joke.
role: Curation, design and code, with AI
period: Dec 2026
readingTime: 3 min
tags: [Builder, AI, Curation, Humor]
group: builder
order: 2
---

<!--
English version of content/pt/work/uxvideos.md.
-->

## In short

| | |
|---|---|
| **What it is** | A parody of a video site, with real UX videos from YouTube |
| **Live** | [dpiaia.github.io/UXVIDEOS](https://dpiaia.github.io/UXVIDEOS/) |
| **Made with** | Claude Code, HTML, CSS and JavaScript, no build step |
| **When** | Version 2 on December 3, 2026. The original idea is by kikobr, from 2017 |

## Context

In 2017, kikobr published UXVIDEOS: a joke on a famous video site, with UX instead. I kept a copy of the project in 2018. [__]

## The problem

Good UX videos are scattered across YouTube, and the lists that go around almost always feature only American channels. [__]

## What I did

Version 2: a new look, a real catalog and the same joke.

:::stats
- **146** hand-picked videos
- **7** languages, including right-to-left Arabic
- **44** videos in Portuguese
:::

- **Curation with an accent.** Brazilian and Spanish-speaking channels alongside the American ones, like UXNOW, DesignTeam, Nina Talks, Detach!, UXTips and Espacio UX, and a big Design Systems section in English and Portuguese.
- **AI up front.** A section just for AI and design right at the top.
- **Parody titles.** Every video has a hand-written comedy title, in every language. One button switches to the real title, and another draws new titles from templates.
- **The feel of a video site.** Category sidebar, sorting, light and dark themes, hover previews, search and a list of liked videos saved in the browser.
- **A warning at the door.** It explains the joke first and promises the site is safe for all ages.

:::photos
![UXVIDEOS home page](/cases/uxvideos/home.webp "The home page, with the AI section up front and the categories on the side.")
![UXVIDEOS entry dialog](/cases/uxvideos/aviso.webp "The dialog that explains the joke, already in the browser's language.")
![UXVIDEOS video page](/cases/uxvideos/video.webp "The video page, with the parody title, the real title and related videos.")
:::

## How I did it

:::timeline
1. **Curate.** Every video was checked to make sure it can be embedded outside YouTube. The original title comes straight from YouTube, without the automatic translation.
2. **Write.** Parody titles and interface text live in one file per language. English is the reference, and anything missing in another language falls back to English.
3. **Build.** A static site, with no build step. Videos play in YouTube's cookie-free player.
4. **Publish.** On GitHub Pages, crediting the original project in the footer.
:::

:::quote
The only explicit content here is wireframes without lorem ipsum.
:::

## What changed

[__]

## What I learned

[__]
