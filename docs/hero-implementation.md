# 07. Redesenho da Hero Section — Especificação de Implementação

> Documento de instrução. Nenhum código foi escrito a partir daqui. Escopo restrito a `src/components/Hero.tsx` e às dependências diretas (`src/index.css`, `index.html`, `tailwind.config.js`). O sistema visual "Boletim de Performance" (ver `docs/implementation.md`) permanece — esta é uma **evolução autoral dentro dele**, não uma nova identidade.

---

## 1. Diagnóstico da Hero atual

A hero de hoje está tecnicamente correta e alinhada ao sistema, mas **não é uma hero — é um formulário técnico**. O motivo é contável: o primeiro viewport contém **sete blocos de informação concorrentes**, todos com peso visual semelhante.

| # | Bloco atual | Problema |
|---|---|---|
| 1 | Ticker de status (`CAMPINAS • SP / STATUS: AGENDAMENTO ABERTO`) | Chrome; compete com o título |
| 2 | Headline (16 palavras) | Longa demais para escala monumental |
| 3 | Subheadline (24 palavras) | Repete o que a headline já diz |
| 4 | Matriz de ficha técnica (4 células) | É o bloco que mais transforma a hero em "formulário" |
| 5 | **Dois** CTAs | Divide a decisão; contraria o briefing |
| 6 | Barra de localização/horário | Terceira repetição de dados já presentes em outros pontos |
| 7 | Card de foto em coluna de 5/12 + badge `REC • 01 / LIVE` + caption box | A foto está **contida** — vira thumbnail de produto, não imagem de impacto |

Consequências diretas:

- **A imagem não tem escala.** Confinada a `lg:col-span-5` com altura fixa de 440–520px, ela nunca transmite intensidade física. Nenhum centro de treinamento de referência apresenta sua imagem principal dentro de um card.
- **Nada é hierarquicamente dominante.** Sete blocos com pesos parecidos = nenhum protagonista = leitura genérica.
- **Chrome técnico em excesso.** O ticker, o badge `REC • 01 / LIVE` e a caption box são três elementos de "instrumento" ao mesmo tempo. O motivo perde força por repetição — vira decoração, exatamente o que o sistema deveria evitar.
- **Zero movimento.** A página vende aceleração, mudança de direção e explosão. A hero está completamente estática.

---

## 2. Referências — o que extrair (leitura de direção de arte)

Homepages de centros e programas de alta performance reais, e o princípio que cada uma isola:

| Referência | Princípio a extrair |
|---|---|
| **P3 Applied Sports Science** (biomecânica para NBA) | A ciência é o espetáculo. Captura de movimento e dados são a estética — não um selo "científico" ao lado da foto. |
| **ALTIS** (atletismo, Phoenix) | Autoridade por silêncio. Muito espaço negativo, poucas palavras, alto contraste. Não explica: afirma. |
| **Red Bull Athlete Performance Center** | Corte cinematográfico. Um único quadro, sangrando até as bordas, com o atleta em esforço real — nunca posado. |
| **EXOS** | Uma decisão por tela. Uma mensagem, uma ação. |
| **Equinox** | Tipografia monumental sobre imagem, poucas palavras, **um** botão. A tensão vem da escala do tipo contra o corpo humano. |
| **Nike Sport Research Lab** | Movimento como material: o que se move na tela é o argumento, não um enfeite. |

**O denominador comum:** imagem sangrada de borda a borda + tipo monumental + ≤ 6 palavras dominantes + 1 ação + movimento contínuo lento. O oposto exato da composição atual.

---

## 3. Conceito autoral: **"Estudo de Movimento"**

O CT E Perform já declara sua própria tese na copy aprovada: *"A Ciência do Movimento"*. A hero deve **ser** isso literalmente, não anunciá-lo.

A referência não é fitness — é a **fotografia estroboscópica de estudo de locomoção** (Muybridge, Edgerton): a tradição visual de decompor um movimento humano explosivo em rastro luminoso para poder medi-lo. É simultaneamente:

- **Intensidade física** — um corpo em aceleração máxima, em rastro;
- **Ciência da medição** — o vocabulário do laboratório, que é o diferencial real do cliente;
- **Autoral** — nenhum concorrente em Campinas (nem template algum) usa essa linguagem.

E permanece dentro do mundo "Boletim de Performance" já construído: o instrumento agora está **capturando movimento**, em vez de exibir um formulário preenchido.

**Tese de uma linha:** *A hero é um único quadro de aceleração tratado como estudo de movimento — corpo, rastro e uma régua de medição. Nada mais.*

---

## 4. Composição — primeiro viewport

### 4.1 Desktop (≥ 1024px)

```
┌──────────────────────────────────────────────────────────────┐
│  [header fixo, sobre a imagem]                               │
│                                                              │
│                                                              │
│      ·  ATLETA EM ACELERAÇÃO — SANGRADO, TELA CHEIA  ·       │
│         (rastro estroboscópico à esquerda do corpo)          │
│                                                              │
│   A CIÊNCIA                                                  │
│   DO MOVIMENTO                          ← tipo monumental    │
│                                                              │
│   APLICADA À SUA MÁXIMA PERFORMANCE     ← mono, pequeno      │
│                                                              │
│   ┌────────────────────────┐                                 │
│   │  AGENDAR AVALIAÇÃO  →  │            ← CTA único          │
│   └────────────────────────┘                                 │
│                                                              │
├──┬────────────┬───────────────┬──────────────┬───────────────┤
│  │ CAMPINAS   │ SEG–SEX       │ 06–12 · 17–20│ SOB AGENDAM.  │ ← régua
└──┴────────────┴───────────────┴──────────────┴───────────────┘
```

- Altura: `min-h-[88vh]`, máximo `100vh`. Sangramento total: a `<section>` perde `max-w-7xl` como container da imagem — o container passa a valer **apenas para o texto**.
- Texto ancorado à **esquerda e à base** (não centralizado vertical). Ancorar à base cria a tensão contra a régua e deixa o corpo do atleta respirar na metade superior.
- Coluna de texto: máximo `max-w-[16ch]` para a linha monumental — a quebra em duas linhas é intencional e deve ser forçada, não acidental.

### 4.2 Mobile (< 768px)

- Altura `min-h-[92svh]` (usar `svh`, **não** `vh` — evita o salto da barra do navegador no iOS).
- Recorte da imagem em retrato: `object-position: 65% center` para manter o corpo do atleta visível quando a largura corta as laterais.
- Rastro estroboscópico **desligado** abaixo de `md` (custo de composição alto, benefício visual baixo em tela estreita).
- Tipo monumental cai para 2–3 linhas; a régua inferior vira 2 colunas em vez de 4.
- CTA em largura total (`w-full`), altura mínima 52px.

---

## 5. Especificação técnica por camada

Stack de `z-index` dentro da `<section className="relative">`:

| z | Camada | Especificação |
|---|---|---|
| 0 | **Quadro base** | `<img>` sangrado, `absolute inset-0 w-full h-full object-cover`. Único elemento com `fetchPriority="high"`. Tratamento: `grayscale(0.35) contrast(1.12) saturate(0.9)` — desaturado, não preto-e-branco puro. |
| 1 | **Rastro estroboscópico** | 3 camadas `<div aria-hidden="true">` com o mesmo arquivo como `background-image` (mesma URL = 1 download). Offsets: `translateX(-5%) / -10% / -16%`, opacidades `0.24 / 0.14 / 0.07`, `mix-blend-mode: screen`, `filter: grayscale(1) contrast(1.3)`. Renderizar apenas `≥ md`. |
| 2 | **Scrim** | Gradiente único, não dois sobrepostos: `linear-gradient(to top, rgba(10,19,15,0.94) 0%, rgba(10,19,15,0.72) 30%, rgba(10,19,15,0.20) 62%, rgba(10,19,15,0.45) 100%)`. O reforço no topo (45%) existe para garantir legibilidade do header fixo. |
| 3 | **Conteúdo** | Título, linha de apoio, CTA. Dentro de `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`. |
| 4 | **Régua de base** | Hairline `1px` `rgba(198,255,61,0.35)` + labels mono. Fixada em `absolute bottom-0 inset-x-0`. |

### 5.1 Tipografia

| Elemento | Fonte | Tamanho | Tratamento |
|---|---|---|---|
| Linha monumental | `font-display` (Archivo 900 — já carregada em `index.html`) | `clamp(2.75rem, 10.5vw, 9rem)` | `uppercase`, `leading-[0.86]`, `tracking-[-0.025em]`, cor `white` |
| Palavra de acento | idem | idem | `MOVIMENTO` em `text-brand-signal` |
| Linha de apoio | `font-mono` | `clamp(0.75rem, 1.1vw, 0.9375rem)` | `uppercase`, `tracking-[0.22em]`, `text-slate-300` |
| Labels da régua | `font-mono` | `text-[10px] sm:text-xs` | `uppercase`, `tracking-[0.18em]`, `text-slate-400` |

**Nota sobre a fonte:** `Fjalla One` (display atual) tem peso único e é condensada demais para escala monumental sobre foto. `Archivo:wght@900` **já está no link do Google Fonts** em `index.html:32` — nenhuma requisição nova é necessária. Ajustar `fontFamily.display` em `tailwind.config.js` para priorizar `Archivo`, ou criar um `font-monument` dedicado se `Fjalla One` for mantida no restante da página.

**Sobre a copy:** a headline aprovada em `docs/02-content-inventory.md` — *"A Ciência do Movimento Aplicada à Sua Máxima Performance"* — **não muda**. O que muda é a distribuição tipográfica: `A CIÊNCIA DO MOVIMENTO` assume a escala monumental e `APLICADA À SUA MÁXIMA PERFORMANCE` vira a linha de apoio em mono. É decisão de tipografia, não reescrita de conteúdo.

### 5.2 CTA — único

- Um só link, para `CLIENT_INFO.whatsappUrl`, com `target="_blank" rel="noopener noreferrer"`.
- Rótulo: `AGENDAR AVALIAÇÃO` + `ArrowRight`. Cortar "INICIAL" — em escala grande a palavra extra enfraquece.
- Visual: preenchimento `bg-brand-signal`, texto `text-brand-ink`, cantos retos (`rounded-none`), `min-h-[52px]`, `px-9`, mono ou display uppercase com `tracking-[0.08em]`.
- Hover: **sem** mudança de cor (o signal já é o teto de contraste). Usar deslocamento sólido — `translate-y-[-2px]` + `shadow-flat` — coerente com o vocabulário de instrumento.
- `focus-visible:ring-2 ring-offset-2 ring-offset-brand-ink ring-brand-signal`.
- **Remover** o segundo CTA (`#servicos` / "Conhecer Modalidades"). Sua função é substituída pelo indicador de rolagem (5.3), que **não deve** ter aparência de botão.

### 5.3 Régua de base (substitui ticker + badge + barra de localização)

Um único elemento consolida os três blocos de chrome removidos:

- Hairline superior de 1px atravessando toda a largura, com marcas de tick a cada 40px (`repeating-linear-gradient`, opacidade baixa) — a assinatura de "instrumento".
- Quatro labels mono, divididos por `border-l` de 1px: `CAMPINAS · SP` | `SEG–SEX` | `06–12 · 17–20` | `SOB AGENDAMENTO`.
- Um LED `2px` `bg-brand-signal` com `animate-signal-tick` (classe já existente em `src/index.css:77`) precedendo o primeiro label — único resquício do ticker atual.
- Opcional: chevron de rolagem à direita, `aria-hidden`, sem `href`. **Não pode** ter fundo, borda ou padding de botão.

---

## 6. Movimento

Uma orquestração única no carregamento, não hovers dispersos.

| t (ms) | Evento | Especificação |
|---|---|---|
| 0 → 900 | Quadro base entra | `opacity 0 → 1`, `scale 1.06 → 1.0`, `cubic-bezier(0.16, 1, 0.3, 1)` |
| 0 → ∞ | Deriva contínua | `scale 1.0 → 1.045` em 20s, `alternate`, `ease-in-out` (Ken Burns lento — é o que mantém a hero "viva") |
| 250 → 1000 | Rastro estroboscópico | Cada camada entra com stagger de 80ms, `translateX` partindo de `0` até o offset final — lê como o corpo *deixando* o rastro |
| 400 → 1100 | Linha monumental | Revelação por `clip-path: inset(100% 0 0 0)` → `inset(0 0 0 0)`, por linha, stagger 90ms |
| 900 | Linha de apoio + CTA | `opacity 0 → 1`, `translateY 12px → 0`, 400ms |
| 1100 | Régua de base | Hairline cresce da esquerda: `scaleX(0) → scaleX(1)`, `transform-origin: left` |

**Correção obrigatória de `prefers-reduced-motion`:** o bloco global em `src/index.css:99-110` zera `animation-duration` para `0.01ms`. Isso faz toda animação **saltar para o keyframe final**. Portanto, todo `@keyframes` novo precisa terminar no estado **visível** (`opacity: 1`, `clip-path: inset(0)`, `scale: 1`) — nunca começar visível e terminar oculto. A deriva contínua (Ken Burns) deve, adicionalmente, ser desligada explicitamente dentro do próprio media query, já que `animation-iteration-count: 1` a congelaria em um estado ampliado arbitrário.

---

## 7. Performance (LCP / CLS)

A hero passa a ser, quase certamente, o elemento LCP. Requisitos:

1. Adicionar `<link rel="preload" as="image" href="<url-do-quadro-base>" fetchpriority="high">` em `index.html`, antes do CSS.
2. Manter `fetchPriority="high"` **apenas** no `<img>` base. As camadas de rastro usam `background-image` e não devem receber nenhuma dica de prioridade.
3. Declarar `width`/`height` ou `aspect-ratio` no `<img>` base para evitar CLS — hoje `Hero.tsx` declara `1200×1400`, que deixará de corresponder ao formato sangrado; recalcular para o novo recorte.
4. As camadas de rastro usam `mix-blend-mode` + `filter`, que forçam composição em GPU. Limitar a **3** camadas, aplicar `will-change: transform, opacity` somente durante a animação de entrada e removê-lo depois; nunca deixá-lo permanente.
5. A animação de deriva contínua deve usar exclusivamente `transform` (nunca `width`/`height`/`background-position`).
6. Se o quadro base ultrapassar ~250KB no formato final, servir via `<picture>` com AVIF/WebP e `srcset` para 768/1280/1920px.

---

## 8. Acessibilidade

- As 3 camadas de rastro são decorativas: `aria-hidden="true"` e sem texto alternativo.
- O `<img>` base mantém `alt` descritivo do conteúdo real (não do efeito).
- A linha monumental deve ser um único `<h1>`; as quebras de linha visuais usam `<span className="block">`, **não** `<br>`, e não podem fragmentar a frase para leitores de tela.
- Contraste: `#C6FF3D` sobre `#0A130F` ≈ 15:1 (AAA). Texto branco sobre foto só é aceitável **após** o scrim — validar no ponto mais claro da imagem escolhida, não na média.
- CTA com `min-h-[52px]` e foco visível preservado.
- O indicador de rolagem, se implementado como link, precisa de rótulo acessível; se for puramente decorativo, `aria-hidden="true"` e sem foco.

---

## 9. Conteúdo removido da hero — para onde vai

Nada é descartado. A matriz de ficha técnica é boa informação no lugar errado.

- **Matriz de 4 células** (`ATENDIMENTO`, `DIAGNÓSTICO`, `SUPERVISÃO`, `CONVÊNIO`): move-se para uma **faixa de medição imediatamente abaixo da hero**, como seção própria — uma linha horizontal de 4 colunas em `bg-brand-ink` ou `bg-brand-paper`, altura contida (~120px), sem cards. Ela funciona melhor ali: vira a primeira "leitura de instrumento" após o impacto, e faz a transição para `BrandPositioning`.
- **Badge `REC • 01 / LIVE`** e **caption box da foto**: eliminados. Sua função (assinatura de instrumento) é absorvida pela régua de base.
- **Barra de localização/horário**: absorvida pelos labels da régua de base.

Consequência para `src/App.tsx`: se a faixa de medição virar componente próprio, registrá-la entre `<Hero />` e `<BrandPositioning />`.

---

## 10. Fotografia

O conceito depende do quadro. Especificação de seleção/produção:

- **Assunto:** um atleta em aceleração real (arranque, sled push, mudança de direção) — esforço visível, nunca pose.
- **Fundo:** escuro e limpo. **Este é o requisito crítico:** o rastro estroboscópico só lê como movimento se o fundo for uniforme. Sobre um interior de academia carregado, as camadas viram borrão sujo.
- **Enquadramento:** horizontal, corpo à direita do quadro, espaço vazio à esquerda para o rastro e para o tipo monumental.
- **Luz:** direcional, lateral ou contraluz. Alto contraste entre corpo e fundo.

### Fallback especificado — "Sequência de Quadros"

Se o quadro disponível **não** tiver fundo limpo, não forçar o rastro. Trocar por: três recortes verticais rígidos do mesmo frame (ou de três frames da mesma ação), separados por hairlines de 1px, numerados `01 / 02 / 03` em mono com um timecode. Mesma tese (estudo de movimento), mesma linguagem de instrumento, sem dependência de blend mode. Decidir isso **antes** de implementar, olhando a imagem real.

> **Pendência registrada:** toda a fotografia do site continua sendo stock genérico (Unsplash), conforme `PRODUCT.md`. O tratamento acima não a torna autêntica. A hero é o ponto de maior retorno para uma foto real do CT — recomenda-se produzir esse quadro específico antes do lançamento.

---

## 11. Higiene de código

- Após a refatoração, remover os imports que deixam de ser usados em `Hero.tsx` — hoje `MessageSquare`, `MapPin`, `Activity` provavelmente sairão. O projeto roda `eslint --max-warnings 0`; import não utilizado **quebra o build de lint**.
- Remover `technical-grid-dark` da `<section>`: sobre fotografia a grade vira ruído. Ela permanece válida nas seções de fundo chapado.
- Remover `crosshair-corner` do container da foto (o card deixa de existir).
- Novos `@keyframes` e utilitários vão para `src/index.css`, junto dos já existentes (`.technical-grid`, `.crosshair-corner`, `.animate-signal-tick`).
- Header fixo: validar `Header.tsx` sobre o novo fundo escuro sangrado no estado de topo (não rolado). Se hoje ele assume fundo claro em `scrollY <= 20`, o texto ficará ilegível sobre a hero — ajustar o estado inicial para claro-sobre-escuro.

---

## 12. Critérios de aceite

- [ ] Total de palavras no primeiro viewport ≤ 25 (hoje: ~70).
- [ ] Exatamente **um** elemento com aparência de botão na hero.
- [ ] A imagem sangra até as quatro bordas; nenhum card, borda ou raio de canto ao redor dela.
- [ ] O `<h1>` ocupa no mínimo 30% da largura do viewport em desktop.
- [ ] Algo se move continuamente na tela sem interação do usuário (deriva).
- [ ] Com `prefers-reduced-motion: reduce`, a hero renderiza **completa e legível** em estado final — nada oculto, nada congelado ampliado.
- [ ] Lighthouse: LCP < 2.5s em 4G simulado; CLS < 0.05.
- [ ] Sem regressão de acessibilidade em relação à hero atual (foco visível, alvos ≥ 44px, `alt` descritivo).
- [ ] `npm run typecheck`, `npm run lint` e `npm run build` sem erros.
- [ ] Verificado em 360 / 390 / 768 / 1024 / 1440px, conforme matriz de `IMPECCABLE.md`.
