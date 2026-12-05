---
title: CliniDS2 e Design 2 Code
lead: O design system que ninguém precisa procurar.
description: Saímos de quatro bibliotecas de componentes e dez tons de laranja numa página só para um design system que a IA consulta antes de construir. Hoje designers e PMs entregam telas reais em código, e ninguém mais procura componente.
company: Clinicorp
period: 2023 – hoje
role: Staff Design Engineer · Tech Lead de Design System
readingTime: 7 min
tags: [Design System, Design Engineering, IA, DesignOps]
order: 1
---

<!--
Template dos cases: Contexto → Problema → O que eu fiz → Como fiz → O que mudou → O que aprendi.
Cada "## " vira um capítulo da página. Onde faltar texto, deixe [__].

Blocos de destaque (viram componentes visuais):
  :::stat        um número grande: o trecho em **negrito** é o número, o resto é a legenda.
  :::stats      vários números grandes, um por item de lista.
  :::timeline   lista numerada; o **negrito** de cada item é o título do marco.
  :::compare     tabela de antes e depois.
  :::quote       frase em destaque.
  :::photos      fotos em grade: ![descrição](/cases/<case>/foto.webp "legenda"), uma por linha.
Cada bloco termina com ::: sozinho na linha.

CONFIDENCIALIDADE: não incluir nomes de repositórios, feature flags, arquitetura interna,
índices internos ou telas reais da Clinicorp sem aprovação do Denis.
-->

## Em resumo

| | |
|---|---|
| **Empresa** | Clinicorp, sistema de gestão para clínicas odontológicas |
| **Meu papel** | Staff Design Engineer e Tech Lead do design system |
| **Quando** | De 2023 até hoje |
| **O que nasceu** | O CliniDS2 e o processo Design 2 Code |

## Contexto

Cheguei à Clinicorp em 2023 com uma missão clara: reconstruir o time de design, manter a consistência, deixar o sistema mais bonito e unificar o design system.

Parecia simples até a gente abrir o capô.

## O problema

:::stat
**10+ tons** diferentes do laranja da marca, numa única página.
:::

Fizemos um inventário completo antes de mexer em qualquer coisa: quantos botões existiam, quantos campos de texto, o que mudava de um para o outro e quais cores apareciam em cada página.

Encontramos pelo menos quatro bibliotecas de componentes convivendo no mesmo produto: uma oficial, uma de React MD, uma de Bootstrap e uma de Material Design. Fora os componentes escritos direto no código e web components perdidos no meio.

## O que eu fiz

Liderei a unificação do design system em três tentativas. As duas primeiras não deram certo, e foi com elas que aprendemos o que importava.

:::timeline
1. **2023 · Escolher o que já existia.** Definimos quais componentes seriam oficiais e quais seriam descontinuados. Durou pouco: os antigos continuavam no sistema e se multiplicavam a cada página nova.
2. **2025 · Renovar tudo com MUI.** Adotamos uma biblioteca baseada no Material Design como única fonte da verdade. No design funcionou, mas o monolito era grande demais: só o botão levou de 6 a 8 meses para ser trocado em todo o sistema.
3. **2025 · Facelift, micro frontends e shadcn.** Passamos a renovar o sistema tela por tela, começando pela mais arriscada, a Agenda. Com a IA entrando no dia a dia, separamos os módulos em micro frontends e trocamos o Material Design pelo shadcn/ui com Tailwind.
4. **Hoje · Design 2 Code.** O design system vive no GitHub, ao lado do código, e é a referência que a IA consulta antes de construir qualquer tela.
:::

## Como fiz

### A virada

Ficávamos com o Material Design por comodidade: conhecíamos os componentes, os nomes, o jeito de trabalhar. E era justamente ele que estava nos atrasando, porque a IA não aplicava os tokens direito e sobrava trabalho manual.

Em outubro de 2025, um post do CEO da Vercel contou que o shadcn tinha se tornado o design system mais popular do GitHub. Decidimos testar.

:::compare
| | Antes | Depois |
|---|---|---|
| Tempo para o design system ficar pronto | 6 meses insistindo, sem fechar | 3 meses, com componentes e tokens |
| Agenda convertida para o novo padrão | — | cerca de 1 mês e meio |
:::

Na nossa experiência, o shadcn é a biblioteca que melhor conversa com IA. Os modelos sabem trabalhar com ele, e isso acelerou tudo.

### O design system transparente

Depois da virada, o trabalho passou a ser fazer o design system desaparecer do caminho, sem deixar de existir.

- **Vive no GitHub.** Versionado, pesquisável e ao lado do código. Qualquer pessoa vê a fonte da verdade.
- **A IA consulta antes de construir.** Tokens, componentes reais e regras entram no processo sem ninguém precisar abrir outra ferramenta.
- **Qualquer um opera.** Com o Design 2 Code, designers e Product Managers constroem telas reais em código e abrem os próprios pull requests, com um parceiro da engenharia revisando cada entrega.

:::quote
Hoje ninguém mais procura componente. As pessoas procuram a solução.
:::

### O cuidado que continua

Com a IA construindo junto, apareceu um risco novo: telas com um "design system de mentira". Componentes recriados do zero, cópias quase iguais às originais e estilos que parecem certos mas estão fora dos tokens.

A resposta foi reforçar o processo, e não a ferramenta: a IA sempre parte dos componentes reais, e corrigir um componente uma vez corrige todas as telas que o usam.

## O que mudou

- **Uma fonte da verdade** para todo o produto, compartilhada por vários micro frontends.
- **Designers entregando em código.** Em um workshop de um dia, cada designer saiu com o ambiente configurado e a primeira tela aberta em pull request.
- **De Product Manager a Product Builder.** O processo começou a ser levado também para os PMs, que passam a prototipar e construir.
- **Menos dependência de ferramentas de desenho.** O time passou a trabalhar direto sobre os componentes e o código.

<!-- [A CONFIRMAR COM O DENIS] Números que podem entrar aqui, se a Clinicorp autorizar: evolução do índice de adoção do design system, quantidade de telas migradas, quantidade de pessoas construindo com Design 2 Code. -->

## O que aprendi

- **Conforto também custa caro.** Ficar com o que o time já conhecia atrasou mais do que qualquer escolha técnica.
- **Processo antes de ferramenta.** As duas primeiras tentativas falharam porque o processo não acompanhava, e não por causa da biblioteca.
- **Escolha ferramentas que a IA entende.** A velocidade veio quando a base passou a conversar com os modelos.
- **Um ano para limpar, um prompt para sujar.** Design system com IA só se mantém se a IA partir sempre dos componentes reais.

## Também virou série e palestra

A história está sendo contada em uma série no LinkedIn e é a palestra de abertura do evento *Design e IA na prática*.

<!-- [LINK] posts da série no LinkedIn -->
