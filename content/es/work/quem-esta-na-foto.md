---
title: Quién está en la foto
lead: La galería de Detach! 26 en la que te encuentras por tu rostro.
description: 1.384 fotos del evento y 224 personas agrupadas automáticamente por rostro. Puedes filtrar por persona, poner nombres junto con la comunidad y encontrar tus fotos con una selfie que no sale del dispositivo.
role: Diseño, código y datos, con IA
period: nov 2026
readingTime: 4 min
tags: [Builder, IA, Visión por computadora, Comunidad]
group: builder
order: 1
---

<!--
Versión en español de content/pt/work/quem-esta-na-foto.md.
-->

## En resumen

| | |
|---|---|
| **Qué es** | La galería de fotos de Detach! 26, con filtro por rostro |
| **En línea** | [dpiaia.github.io/detach-pics-26](https://dpiaia.github.io/detach-pics-26/) |
| **Hecho con** | Claude Code, Python, OpenCV, ONNX Runtime y Supabase |
| **Cuándo** | 22 y 23 de noviembre de 2026 |

## Contexto

La idea surgió durante Detach! 26, en Fortaleza, Brasil. Las fotos del evento quedaron en dos carpetas de Google Drive, D1 y D2: 1.384 fotos en total.

## El problema

Durante el evento, noté que la gente pasaba mucho tiempo buscando sus propias fotos. En una carpeta de Drive, encontrar las tuyas significa revisarlas todas, una por una: era difícil y llevaba tiempo. La idea fue ofrecer una interfaz fácil, en la que subes una foto y encuentras todas las tuyas.

## Lo que hice

Una galería que reconoce los rostros y agrupa las fotos por persona.

:::photos
![Inicio de la galería Quién está en la foto](/cases/quem-esta-na-foto/inicio.webp "El inicio de la galería: la búsqueda por selfie y la foto más querida. En las capturas, las fotos están difuminadas.")
![Galería con la fila de rostros](/cases/quem-esta-na-foto/galeria.webp "La galería, con la fila de rostros para filtrar por persona.")
:::

:::stats
- **1.384** fotos del evento
- **224** personas agrupadas por rostro
- **~98%** de acierto en la búsqueda por selfie
:::

- **Filtro por rostro.** Un clic en un rostro muestra solo las fotos de esa persona. Con varios rostros, aparecen las fotos en las que están todos juntos.
- **Búsqueda por selfie.** Tomas o subes una foto y ves solo las tuyas. Todo corre en el navegador: la foto no sale del dispositivo.
- **Nombres colaborativos.** Cualquiera sugiere el nombre de quien está en la foto, y los demás votan. Quien no quiera aparecer hace clic en "Soy yo y no quiero mi nombre aquí", y el nombre desaparece al instante.
- **Fotos más queridas.** Un corazón en cada foto y un ranking de las favoritas.
- **Hecho para llevarse.** Descargar y compartir cada foto, descargar todas las fotos del filtro en un ZIP, y el filtro va junto en el enlace compartido.
- **Con la cara del evento.** El lenguaje visual de Detach! 26 y una invitación a Detach! 27.

## Cómo lo hice

:::timeline
1. **Detectar.** Cada foto pasa por un detector de rostros (YuNet), que encuentra los rostros y sus puntos de referencia.
2. **Reconocer.** Cada rostro se convierte en un vector con un modelo de reconocimiento facial (ArcFace).
3. **Agrupar.** Los rostros parecidos se convierten en una persona. Quien aparece en una sola foto, o solo en rostros pequeños y borrosos, queda fuera.
4. **Publicar.** El sitio es estático, en GitHub Pages. La foto ampliada viene directo de Drive.
:::

Para la búsqueda por selfie usé un modelo más pequeño (MobileFaceNet, 13 MB), que solo se descarga cuando alguien usa la búsqueda y corre completo en el navegador. Cuando la similitud queda por debajo de 0,5, la página pregunta en vez de afirmar.

Los nombres están en Supabase, con las tablas cerradas: el sitio solo habla con funciones específicas para sugerir, votar y pedir que se quite un nombre.

:::quote
La foto no sale del dispositivo.
:::

## Qué cambió

La gente empezó a usar el sitio, a encontrar sus fotos y a votar por sus favoritas. Muchos vinieron a hablarme con ideas de mejora, y varias entraron al sitio a lo largo del proyecto.

Creo que el evento también ganó con esto: todos tuvieron acceso fácil a las fotos, y es probable que la próxima edición ya venga con algo así.

## Qué aprendí

La gente quiere comodidad, quiere las cosas fáciles, a mano. Una interfaz que entrega eso agrega mucho más valor a lo que se propone.

También aprendí que se puede usar la IA para cosas que, para algunos, parecen tonterías, pero que entregan un resultado fantástico en poco tiempo.
