---
title: CliniDS2 y Design 2 Code
lead: El design system que nadie necesita buscar.
description: Pasamos de cuatro bibliotecas de componentes y diez tonos de naranja en una sola página a un design system que la IA consulta antes de construir. Hoy diseñadores y PMs entregan pantallas reales en código, y nadie busca más componentes.
company: Clinicorp
period: 2023 – hoy
role: Staff Design Engineer · Tech Lead de Design System
readingTime: 7 min
tags: [Design System, Design Engineering, IA, DesignOps]
order: 1
---

<!--
Versión en español de content/pt/work/clinids2.md. Los bloques de destaque (:::stat, :::stats,
:::timeline, :::compare, :::quote) se explican al inicio del archivo en portugués.
-->

## En resumen

| | |
|---|---|
| **Empresa** | Clinicorp, sistema de gestión para clínicas odontológicas |
| **Mi papel** | Staff Design Engineer y Tech Lead del design system |
| **Cuándo** | De 2023 hasta hoy |
| **Qué nació** | CliniDS2 y el proceso Design 2 Code |

## Contexto

Llegué a Clinicorp en 2023 con una misión clara: reconstruir el equipo de diseño, mantener la consistencia, hacer el sistema más bonito y unificar el design system.

Parecía simple hasta que abrimos el capó.

## El problema

:::stat
**10+ tonos** distintos del naranja de la marca, en una sola página.
:::

Hicimos un inventario completo antes de tocar cualquier cosa: cuántos botones existían, cuántos campos de texto, qué cambiaba de uno a otro y qué colores aparecían en cada página.

Encontramos al menos cuatro bibliotecas de componentes conviviendo en el mismo producto: una oficial, una de React MD, una de Bootstrap y una de Material Design. Además de componentes escritos directamente en el código y web components perdidos en el medio.

## Lo que hice

Lideré la unificación del design system en tres intentos. Los dos primeros no funcionaron, y fue con ellos que aprendimos lo que importaba.

:::timeline
1. **2023 · Elegir entre lo que ya existía.** Definimos qué componentes serían oficiales y cuáles quedarían descontinuados. Duró poco: los antiguos seguían en el sistema y se multiplicaban con cada página nueva.
2. **2025 · Renovar todo con MUI.** Adoptamos una biblioteca basada en Material Design como única fuente de verdad. En diseño funcionó, pero el monolito era demasiado grande: solo el botón tardó de 6 a 8 meses en cambiarse en todo el sistema.
3. **2025 · Facelift, micro frontends y shadcn.** Empezamos a renovar el sistema pantalla por pantalla, comenzando por la más arriesgada, la Agenda. Con la IA entrando en el día a día, separamos los módulos en micro frontends y cambiamos Material Design por shadcn/ui con Tailwind.
4. **Hoy · Design 2 Code.** El design system vive en GitHub, junto al código, y es la referencia que la IA consulta antes de construir cualquier pantalla.
:::

## Cómo lo hice

### El giro

Nos quedábamos con Material Design por comodidad: conocíamos los componentes, los nombres, la forma de trabajar. Y era justamente eso lo que nos frenaba, porque la IA no aplicaba bien los tokens y quedaba trabajo manual.

En octubre de 2025, un post del CEO de Vercel contó que shadcn se había convertido en el design system más popular de GitHub. Decidimos probarlo.

:::compare
| | Antes | Después |
|---|---|---|
| Tiempo para tener el design system listo | 6 meses insistiendo, sin cerrar | 3 meses, con componentes y tokens |
| Agenda convertida al nuevo estándar | — | cerca de un mes y medio |
:::

En nuestra experiencia, shadcn es la biblioteca que mejor conversa con la IA. Los modelos saben trabajar con ella, y eso aceleró todo.

### El design system transparente

Después del giro, el trabajo pasó a ser hacer que el design system desapareciera del camino, sin dejar de existir.

- **Vive en GitHub.** Versionado, buscable y junto al código. Cualquier persona ve la fuente de verdad.
- **La IA lo consulta antes de construir.** Tokens, componentes reales y reglas entran en el proceso sin que nadie tenga que abrir otra herramienta.
- **Cualquiera lo opera.** Con Design 2 Code, diseñadores y Product Managers construyen pantallas reales en código y abren sus propios pull requests, con un compañero de ingeniería revisando cada entrega.

:::quote
Hoy nadie busca más componentes. Las personas buscan la solución.
:::

### El cuidado que sigue

Con la IA construyendo junto a nosotros, apareció un riesgo nuevo: pantallas con un "design system de mentira". Componentes recreados desde cero, copias casi iguales a las originales y estilos que parecen correctos pero están fuera de los tokens.

La respuesta fue reforzar el proceso, y no la herramienta: la IA siempre parte de los componentes reales, y corregir un componente una vez corrige todas las pantallas que lo usan.

## Qué cambió

- **Una sola fuente de verdad** para todo el producto, compartida por varios micro frontends.
- **Diseñadores entregando en código.** En un workshop de un día, cada diseñador salió con el entorno configurado y su primera pantalla abierta en un pull request.
- **De Product Manager a Product Builder.** El proceso empezó a llegar también a los PMs, que ahora prototipan y construyen.
- **Menos dependencia de herramientas de dibujo.** El equipo pasó a trabajar directamente sobre los componentes y el código.

## Qué aprendí

- **La comodidad también sale cara.** Quedarnos con lo que el equipo ya conocía nos retrasó más que cualquier decisión técnica.
- **Proceso antes que herramienta.** Los dos primeros intentos fallaron porque el proceso no acompañaba, y no por la biblioteca.
- **Elige herramientas que la IA entienda.** La velocidad llegó cuando la base empezó a conversar con los modelos.
- **Un año para limpiar, un prompt para ensuciar.** Un design system con IA solo se mantiene si la IA parte siempre de los componentes reales.

## También se convirtió en serie y charla

La historia se está contando en una serie en LinkedIn y es la charla de apertura del evento *Design e IA na prática* (Diseño e IA en la práctica).
