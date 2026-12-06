---
title: Who's in the photo
lead: The Detach! 26 gallery where you find yourself by your face.
description: 1,384 event photos and 224 people grouped automatically by face. You can filter by person, name people together with the community and find your photos with a selfie that never leaves your device.
role: Design, code and data, with AI
period: Nov 2026
readingTime: 4 min
tags: [Builder, AI, Computer vision, Community]
group: builder
order: 1
---

<!--
English version of content/pt/work/quem-esta-na-foto.md.
-->

## In short

| | |
|---|---|
| **What it is** | The Detach! 26 photo gallery, with a face filter |
| **Live** | [dpiaia.github.io/detach-pics-26](https://dpiaia.github.io/detach-pics-26/) |
| **Made with** | Claude Code, Python, OpenCV, ONNX Runtime and Supabase |
| **When** | November 22 and 23, 2026 |

## Context

The idea came up during Detach! 26, in Fortaleza, Brazil. The event photos were in two Google Drive folders, D1 and D2: 1,384 photos in total.

## The problem

During the event, I noticed people spent a lot of time looking for their own photos. In a Drive folder, finding yours means going through all of them, one by one: it was hard and took time. The idea was to offer an easy interface, where you upload one photo and find all of yours.

## What I did

A gallery that recognizes faces and groups the photos by person.

:::photos
![Top of the Who's in the photo gallery](/cases/quem-esta-na-foto/inicio.webp "The top of the gallery: the selfie search and the most loved photo. The photos are blurred in these screenshots.")
![Gallery with the row of faces](/cases/quem-esta-na-foto/galeria.webp "The gallery, with the row of faces to filter by person.")
:::

:::stats
- **1,384** event photos
- **224** people grouped by face
- **~98%** accuracy in the selfie search
:::

- **Face filter.** One click on a face shows only that person's photos. With several faces, you get the photos where they are all together.
- **Selfie search.** You take or upload a photo and see only yours. Everything runs in the browser: the photo never leaves your device.
- **Collaborative names.** Anyone can suggest the name of who's in the photo, and others vote. Anyone who doesn't want to appear clicks "It's me and I don't want my name here", and the name disappears right away.
- **Most loved photos.** A heart on every photo and a ranking of the favorites.
- **Made to take home.** Download and share each photo, download every photo in the filter as a ZIP, and the filter travels with the shared link.
- **With the event's look.** The Detach! 26 visual language and an invitation to Detach! 27.

## How I did it

:::timeline
1. **Detect.** Every photo goes through a face detector (YuNet), which finds the faces and their landmarks.
2. **Recognize.** Every face becomes a vector with a face recognition model (ArcFace).
3. **Group.** Similar faces become one person. People who appear in only one photo, or only in small, blurry faces, are left out.
4. **Publish.** The site is static, on GitHub Pages. The enlarged photo comes straight from Drive.
:::

For the selfie search, I used a smaller model (MobileFaceNet, 13 MB), which is only downloaded when someone uses the search and runs entirely in the browser. When the similarity is below 0.5, the page asks instead of stating.

The names live in Supabase, with the tables closed: the site only talks to specific functions to suggest, vote and request removal.

:::quote
The photo never leaves your device.
:::

## What changed

People started using the site, finding their photos and voting for their favorites. Many came to me with ideas for improvements, and several made it into the site along the way.

I believe the event gained from it too: everyone had easy access to the photos, and the next edition will probably come with something like it.

## What I learned

People want convenience; they want things easy and at hand. An interface that delivers that adds much more value to what it sets out to do.

I also learned that you can use AI for things that may look silly to some, but deliver a fantastic result in little time.
