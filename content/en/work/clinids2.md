---
title: CliniDS2 and Design 2 Code
lead: The design system nobody has to look for.
description: We went from four component libraries and ten shades of orange on a single page to a design system the AI checks before it builds. Today designers and PMs ship real screens in code, and nobody looks for components anymore.
company: Clinicorp
period: 2023 – now
role: Staff Design Engineer · Design System Tech Lead
readingTime: 7 min
tags: [Design System, Design Engineering, AI, DesignOps]
order: 1
---

<!--
English version of content/pt/work/clinids2.md. Highlight blocks (:::stat, :::stats, :::timeline,
:::compare, :::quote) are explained at the top of the Portuguese file.
-->

## In short

| | |
|---|---|
| **Company** | Clinicorp, management software for dental clinics |
| **My role** | Staff Design Engineer and design system Tech Lead |
| **When** | 2023 to now |
| **What came out of it** | CliniDS2 and the Design 2 Code process |

## Context

I joined Clinicorp in 2023 with a clear mission: rebuild the design team, keep things consistent, make the product more beautiful and unify the design system.

It looked simple until we opened the hood.

## The problem

:::stat
**10+ shades** of the brand orange, on a single page.
:::

We ran a full inventory before touching anything: how many buttons there were, how many text fields, what changed from one to the next and which colors showed up on each page.

We found at least four component libraries living in the same product: an official one, one in React MD, one in Bootstrap and one in Material Design. On top of that, components written straight into the code and web components lost in the middle.

## What I did

I led the unification of the design system over three attempts. The first two didn't work, and they taught us what mattered.

:::timeline
1. **2023 · Pick from what already existed.** We decided which components would be official and which would be deprecated. It didn't last: the old ones stayed in the product and multiplied with every new page.
2. **2025 · Renew everything with MUI.** We adopted a Material Design based library as the single source of truth. It worked in design, but the monolith was too big: the button alone took 6 to 8 months to be replaced across the whole product.
3. **2025 · Facelift, micro frontends and shadcn.** We started renewing the product screen by screen, beginning with the riskiest one, the Schedule. With AI entering our daily work, we split the modules into micro frontends and swapped Material Design for shadcn/ui with Tailwind.
4. **Today · Design 2 Code.** The design system lives on GitHub, next to the code, and it is the reference the AI checks before building any screen.
:::

## How I did it

### The turning point

We stuck with Material Design out of comfort: we knew the components, the names, the way of working. And that was exactly what was slowing us down, because the AI didn't apply the tokens properly and there was manual work left over.

In October 2025, a post by Vercel's CEO said shadcn had become the most popular design system on GitHub. We decided to try it.

:::compare
| | Before | After |
|---|---|---|
| Time to get the design system ready | 6 months of trying, never finished | 3 months, with components and tokens |
| Schedule converted to the new standard | — | about a month and a half |
:::

In our experience, shadcn is the library that works best with AI. The models know how to use it, and that sped everything up.

### The transparent design system

After the turning point, the job became making the design system disappear from the way, without ceasing to exist.

- **It lives on GitHub.** Versioned, searchable and next to the code. Anyone can see the source of truth.
- **The AI checks it before building.** Tokens, real components and rules enter the process without anyone having to open another tool.
- **Anyone can operate it.** With Design 2 Code, designers and Product Managers build real screens in code and open their own pull requests, with an engineering partner reviewing every delivery.

:::quote
Nobody looks for components anymore. People look for the solution.
:::

### The care that continues

With AI building alongside us, a new risk appeared: screens with a "fake design system". Components rebuilt from scratch, near-identical copies of the originals and styles that look right but sit outside the tokens.

The answer was to reinforce the process, not the tool: the AI always starts from the real components, and fixing a component once fixes every screen that uses it.

## What changed

- **One source of truth** for the whole product, shared by several micro frontends.
- **Designers shipping in code.** In a one-day workshop, every designer left with their environment set up and their first screen open in a pull request.
- **From Product Manager to Product Builder.** The process started reaching PMs too, who now prototype and build.
- **Less dependence on drawing tools.** The team started working directly on the components and the code.

## What I learned

- **Comfort is expensive too.** Sticking with what the team already knew delayed us more than any technical choice.
- **Process before tools.** The first two attempts failed because the process didn't keep up, not because of the library.
- **Pick tools the AI understands.** Speed came when our foundation started talking to the models.
- **A year to clean up, one prompt to mess it up.** A design system with AI only holds if the AI always starts from the real components.

## It also became a series and a talk

The story is being told in a series on LinkedIn, and it is the opening talk of the event *Design e IA na prática* (Design and AI in practice).
