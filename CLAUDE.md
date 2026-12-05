# Site pessoal de Denis Piaia (dpiaia.github.io/DenisPage)

## Objetivo

Site pessoal e portfólio de Denis Piaia, Staff Design Engineer na Clinicorp (foi professor na PUC-Campinas de 2023 a 2025). O site deve posicioná-lo como referência em design system, Design 2 Code e design com IA, e gerar convites para palestras, comunidades e oportunidades, inclusive fora do Brasil.

**Tese que atravessa o site inteiro:** diminuir distâncias, entre quem desenha e quem usa, e entre quem desenha e quem constrói.

## Para quem é

1. Organizadores de eventos e comunidades
2. Lideranças e recrutadores, inclusive internacionais
3. Designers e comunidade
4. Alunos

## Princípios

- **Fácil de entender.** Qualquer visitante precisa entender o que Denis faz em poucos segundos, sem jargão.
- **Fácil de ler.** Tipografia generosa, frases curtas, seções que respondem uma pergunta cada.
- **Valorizar o que importa.** Os dois cases e o trabalho atual vêm antes de tudo. A amplitude (empresas, comunidade, palestras) vem depois, como confirmação.
- **Não parecer template.** Visual próprio. Nada de seções genéricas de portfólio.
- **Linguagem visual: mural de investigação.** Quadro de cortiça; folhas presas com fita, post-its com tachinha, polaroide com a foto, anotações de caneta, marca-texto e riscos. Todo texto fica sobre papel, nunca direto na cortiça (contraste AA). Ao rolar, as peças entram tortas e se arrumam no lugar, e os post-its andam em outra velocidade (parallax), só com CSS e desligado em "reduzir movimento". Newsreader no texto, IBM Plex Mono nos rótulos, Caveat só em textos curtos à mão. Marcações no Markdown: `==marca-texto==`, `((circulado))`, `~~riscado~~` e, na abertura, `> anotação à mão`.

## Páginas e rotas

| Rota | Conteúdo |
|---|---|
| `/` | Home, uma página que se lê de cima para baixo (ver ordem abaixo) |
| `/work/clinids2` | Case CliniDS2 |
| `/work/ifood` | Case iFood · Eat Your Own Dog Food |
| `/writing` e `/writing/<slug>` | Textos. O post nasce no LinkedIn e a versão completa mora aqui |
| `/speaking` | Temas, histórico de palestras e kit para organizadores (bio curta, bio longa, fotos para baixar) |
| `/en/...` e `/es/...` | Versões em inglês e espanhol das mesmas rotas. Cada idioma tem `content/<lang>/` com home.md, ui.json e lugares.yaml; o seletor no topo só mostra os idiomas em que a página existe |

### Ordem da home

Cada seção responde uma pergunta do visitante:

1. **Abertura:** quem é você? (nome, título, tese)
2. **O que faço hoje:** o que você faz agora?
3. **Cases:** onde está a prova?
4. **Onde trabalhei + Projetos e consultorias:** com quem você já trabalhou? (linha do tempo + parede de logos)
5. **Comunidade:** você faz parte da comunidade? (separar Liderei / Co-organizei / Ensino / Faço parte)
6. **Palestras:** sobre o que você fala? (temas atuais primeiro, histórico depois)
7. **Depoimentos:** o que dizem de você?
8. **Escritos:** o que você pensa?
9. **Contato**

### Template dos cases

Contexto → Problema → O que eu fiz → Como fiz → O que mudou → O que aprendi. Leitura de 5 a 7 minutos.

## Conteúdo

- Todo texto vem de arquivos Markdown em `content/<lang>/`. O texto da home está em `content/pt/home.md`.
- O layout nunca contém texto fixo: tudo vem dos arquivos de conteúdo, para Denis editar sem mexer em código.
- **Não inventar conteúdo.** Nada de números, resultados, depoimentos, empresas ou datas que não estejam nos arquivos. Onde faltar informação, usar um marcador visível como `[__]` e avisar o Denis.
- **Confidencialidade:** não expor detalhes internos da Clinicorp (nomes de repositórios, flags, arquitetura, métricas internas) sem confirmação do Denis.
- Logos de clientes: usar só os que Denis fornecer, em versão monocromática para não competir com o conteúdo.

## Requisitos técnicos

- **Páginas geradas de forma estática** (ou com renderização no servidor). O site atual é renderizado só no navegador, e Google, LinkedIn e ferramentas de IA não enxergam o conteúdo. Esse é o principal problema a resolver.
- Sugestão de stack: Astro com content collections. Se outra stack for escolhida, ela precisa atender ao item acima.
- Imagem de preview (Open Graph) própria para cada página, case e texto.
- Metadados corretos: title, description e `hreflang` entre PT e EN.
- RSS para `/writing`.
- Modo claro e escuro, seguindo a preferência do sistema.
- Acessibilidade WCAG 2.1 AA: contraste, navegação por teclado, textos alternativos.
- Rápido: imagens otimizadas, pouco JavaScript.
- Endereço: https://dpiaia.github.io/DenisPage/ (GitHub Pages, sem domínio próprio). O site mora na subpasta `/DenisPage`: link interno no código usa `withBase()` ou `langPrefix()` de `src/lib/i18n.ts`; no Markdown, `/work/...` ganha a subpasta sozinho.

## Como trabalhar neste repositório

- Antes de construir uma seção, ler o arquivo de conteúdo correspondente.
- Mudanças pequenas e revisáveis, uma seção ou página por vez.
- Mostrar o resultado no navegador local antes de seguir para a próxima seção.
