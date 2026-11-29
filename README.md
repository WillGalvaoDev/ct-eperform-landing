# CT E Perform — Landing Page

> **Continuidade e governança:** comece por [`AGENTS.md`](AGENTS.md) e pelo [estado atual](docs/project-state.md). A pré-etapa e R2–R6 estão autorizadas; os resultados e pendências de publicação estão no estado. Consulte o [runbook de operação](docs/operations.md). As métricas históricas abaixo não comprovam a versão atual.

Landing page de alta performance para o **Centro de Treinamento E Perform**, centro de força, condicionamento e preparação física esportiva em Campinas – SP, liderado pelo treinador Eduardo Junior.

![Stack](https://img.shields.io/badge/React-18.3-000?logo=react) ![Vite](https://img.shields.io/badge/Vite-6.4-000?logo=vite) ![TypeScript](https://img.shields.io/badge/TypeScript-5.9_strict-000?logo=typescript) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4-000?logo=tailwindcss)

---

## Visão geral

**Objetivo.** Converter visitantes qualificados em **agendamentos de avaliação física inicial** via WhatsApp.

**Contexto.** O CT E Perform não é uma academia comercial: atende exclusivamente por agendamento, com avaliação biomecânica prévia e periodização individualizada. É parceiro oficial Wellhub (Gympass) Gold.

**Problema resolvido.** O público-alvo — atletas, adultos exigentes e pessoas em pós-reabilitação — não distingue, à primeira vista, um centro de performance de uma academia de bairro. A página precisa comunicar rigor técnico e exclusividade em segundos, e transformar isso em uma ação única e inequívoca: abrir a conversa no WhatsApp.

O resultado é uma interface que se comporta como um **instrumento de medição** (relatório biomecânico, placar de pista) em vez de uma vitrine motivacional de academia — decisão documentada em [`docs/implementation.md`](docs/implementation.md).

---

## Processo de desenvolvimento

O projeto não foi construído "direto no código". Seguiu um processo estruturado, e **cada etapa gerou um documento versionado** neste repositório:

| # | Etapa | Documento |
|---|---|---|
| 1 | **Pesquisa da marca** — posicionamento, serviços, público, tom de voz | [`docs/01-brand-audit.md`](docs/01-brand-audit.md) |
| 2 | **Levantamento de conteúdo** — inventário de ativos e mensagens-chave | [`docs/02-content-inventory.md`](docs/02-content-inventory.md) |
| 3 | **Estratégia** — narrativa de conversão e arquitetura de seções | [`docs/03-page-strategy.md`](docs/03-page-strategy.md) |
| 4 | **Direção de arte** — conceito visual, paleta, tipografia | [`docs/implementation.md`](docs/implementation.md) · [`docs/hero-implementation.md`](docs/hero-implementation.md) |
| 5 | **Implementação** — componentes React, design tokens | `src/` |
| 6 | **Validação** — auditoria de performance e acessibilidade medida | [`docs/06-performance-audit.md`](docs/06-performance-audit.md) |

A metodologia completa está descrita em **[`docs/development-methodology.md`](docs/development-methodology.md)**, e o índice comentado de toda a documentação — incluindo os artefatos da primeira versão, preservados como registro da evolução — está em **[`docs/README.md`](docs/README.md)**.

O produto (usuários, posicionamento, fatos verificados e pendências) está registrado em [`PRODUCT.md`](PRODUCT.md).

---

## Tecnologias

| Tecnologia | Uso |
|---|---|
| **React 18.3** | Biblioteca de UI |
| **TypeScript 5.9** (`strict`) | Tipagem estática |
| **Vite 6.4** | Build e dev server |
| **Tailwind CSS 3.4** | Estilos e design tokens |
| **lucide-react** | Ícones SVG |
| **ESLint 10** | Análise estática (`--max-warnings 0`) |
| **PostCSS + Autoprefixer** | Pipeline de CSS |

Sem biblioteca de animação: motion em CSS e vídeo nativo na hero, com pausa acessível e pôster estático para movimento reduzido.

---

## Arquitetura

Aplicação de página única, sem backend. Toda conversão é delegada ao WhatsApp.

```
src/
├── components/   # 15 componentes de seção, um por bloco semântico da página
├── data/         # mockData.ts — fonte única de conteúdo e dados do cliente
├── types/        # contratos TypeScript compartilhados
├── index.css     # camada base, design tokens utilitários e keyframes
├── App.tsx       # composição e ordem das seções
└── main.tsx      # ponto de entrada
```

**Princípios:**

- **Conteúdo separado de apresentação, parcialmente.** Os dados principais vivem em `src/data/mockData.ts`, mas há conteúdo próprio e duplicado nos componentes. Alterar fatos exige busca transversal; ver riscos no [estado atual](docs/project-state.md).
- **Um componente por seção.** Cada bloco da estratégia de página corresponde a um componente, o que mantém `App.tsx` legível como um índice da página.
- **Tokens no Tailwind.** Cores e fontes vivem em `tailwind.config.js` (`brand.ink`, `brand.paper`, `brand.signal`), não espalhadas em classes arbitrárias.

---

## Estrutura do projeto

```
.
├── docs/                  # documentação de processo (pesquisa → validação)
├── public/images/         # ativos estáticos (selo Wellhub)
├── src/                   # código-fonte da aplicação
├── index.html             # shell HTML, meta tags, preload do LCP
├── tailwind.config.js     # design tokens
├── vite.config.ts         # build e alias @/
├── tsconfig.json          # TypeScript strict
├── PRODUCT.md             # registro de verdade do produto
└── README.md
```

---

## Executando localmente

**Toolchain fixada e verificada em R1:** Node.js 24.16.0 e npm 11.13.0, com instalação limpa pelo lock. Se o npm do sistema for diferente, use `npm exec --package=npm@11.13.0 -- npm <comando>` sem alterar a instalação global.

```bash
git clone <url-do-repositorio>
cd eperform-ct
npm ci --ignore-scripts
npm run build
npm run serve:build
```

A validação serve somente `dist/` em `http://127.0.0.1:4173`. Enquanto R-03 estiver aberto, utilize esse servidor estático para inspeção; não exponha os servidores Vite de desenvolvimento/preview.

### Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento com HMR |
| `npm run build` | Build de produção (`tsc` + `vite build`) |
| `npm run preview` | Serve o build de produção localmente |
| `npm run lint` | ESLint (`--max-warnings 0`) |
| `npm run typecheck` | Checagem de tipos sem emitir arquivos |
| `npm run check:toolchain` | Verifica Node/npm efetivos |
| `npm run test:infra` | Testa fronteira do servidor e critérios da baseline |
| `npm test` | Regressão Playwright mobile/desktop sobre build; há seis falhas conhecidas de foco |
| `npm run measure` | Capturas em cinco larguras e três Lighthouse por perfil; meta Performance ≥95 |
| `npm run serve:build` | Servidor estático local restrito ao build, com gzip |

Para os testes/medições, instale o navegador com `npm exec -- playwright install chromium` e gere o build antes. Execute teste e medição sequencialmente; ambos gerenciam seu próprio servidor. Consulte resultados e limitações nas [evidências R1](docs/evidence/R1/README.md).

---

## Build

```bash
npm run build
```

O script roda `tsc` **antes** do `vite build`: um erro de tipo quebra o build, o que impede que código mal tipado chegue a produção. A saída vai para `dist/`, com assets versionados por hash de conteúdo.

Para validar o resultado antes de publicar:

```bash
npm run serve:build
```

---

## Deploy

Site estático — o conteúdo de `dist/` pode ser servido por qualquer host estático (Vercel, Netlify, Cloudflare Pages, GitHub Pages).

- **Build command:** `npm run build`
- **Output directory:** `dist`

Recomendações para o ambiente de produção, detalhadas em [`docs/06-performance-audit.md`](docs/06-performance-audit.md):

- `Cache-Control: public, max-age=31536000, immutable` para `/assets/*` (os nomes já são hasheados) e `no-cache` para `index.html`;
- compressão **Brotli** habilitada;
- adicionar `public/robots.txt` e `sitemap.xml`;
- substituir o `og:image` por um PNG/JPG 1200×630 (o SVG atual não renderiza como preview em redes sociais).

---

## Responsividade

Desenvolvido **mobile-first**: a folha base descreve o layout de menor largura e os breakpoints do Tailwind adicionam complexidade progressivamente.

Validado em **360, 390, 768, 1024 e 1440 px**. Alvos de toque respeitam o mínimo de 44 px; o CTA principal usa 52 px.

Algumas decisões são explicitamente condicionais ao viewport — as camadas estroboscópicas do hero, por exemplo, só são renderizadas a partir de `md`, porque o custo de composição não se justifica em telas estreitas.

---

## Performance

Metas: **LCP ≤ 2,5 s · INP ≤ 200 ms · CLS ≤ 0,1**.

Resultado medido no build de produção (Lighthouse 13, mediana de 3 execuções, mobile 390×844, 4G simulado, CPU 4×):

| Métrica | Mobile | Desktop |
|---|---:|---:|
| Performance | **98** | **99** |
| LCP | **2.208 ms** | 983 ms |
| CLS | 0,005 | 0,007 |
| TBT | 0 ms | 0 ms |
| Transferência | 323 KB | 479 KB |

Técnicas aplicadas:

- **`<link rel="preload">` para a imagem do LCP.** Como o hero é renderizado pelo React, ele não existe no HTML inicial e o preload scanner não o encontra. O preload torna a imagem descobrível imediatamente.
- **`srcset`/`sizes` responsivos**, com a ordem dos query-parameters idêntica à do preload — ordens diferentes são chaves de cache diferentes e causam download duplicado.
- **Fontes sem bloquear renderização**, via `preload as=style` + `media="print"` e `font-display: swap`.
- **Lazy loading** em todas as imagens abaixo da dobra, com `width`/`height` declarados para evitar layout shift.

A auditoria completa — metodologia, baseline, evidências e limitações — está em [`docs/06-performance-audit.md`](docs/06-performance-audit.md).

---

## Acessibilidade

**Lighthouse Accessibility: 100** (mobile e desktop).

- HTML semântico: `header`, `nav`, `main`, `section`, `footer`, hierarquia de headings sem saltos de nível.
- Contraste verificado com axe-core; todo texto atinge WCAG AA (o texto de corpo mais crítico ficou em 4,76:1).
- Navegação por teclado com foco visível; modal fecha com `Esc`; accordion do FAQ usa `aria-expanded`/`aria-controls`.
- Nomes acessíveis consistentes com o texto visível dos elementos.
- `prefers-reduced-motion` respeitado — as animações contínuas são desligadas explicitamente, e não apenas encurtadas.

---

## Aprendizados

O que este projeto demonstra tecnicamente:

- **Decisão de design orientada por documento, não por improviso.** Cada escolha visual tem uma justificativa escrita e rastreável, incluindo o descarte explícito de alternativas mais óbvias.
- **Performance medida, não presumida.** A otimização partiu de uma baseline registrada antes de qualquer edição, com mediana de múltiplas execuções em build de produção — e não de suposições sobre o código-fonte.
- **A causa raiz costuma ser encadeada.** O LCP ruim não era "imagem pesada": era a imagem invisível ao preload scanner, somada a um dimensionamento 4,9× maior que a área exibida, somado a 845 ms de renderização bloqueada por fontes. Corrigir só uma das três teria produzido ganho marginal.
- **Verificação em navegador real encontra o que a leitura de código não encontra.** Duas classes Tailwind inexistentes (`opacity-12`, `opacity-6`) faziam camadas do hero renderizarem em opacidade total sob `mix-blend-screen`, estourando a imagem no desktop. O JSX parecia correto; o defeito só apareceu no render.
- **Acessibilidade como requisito contínuo**, validada por ferramenta a cada ciclo, em vez de auditada uma única vez no fim.

---

## Licença

Este repositório contém a licença [MIT](LICENSE). A recomendação de adicionar uma licença em `docs/repository-cleanup-report.md` é histórica e já foi atendida.

---

<sub>As fotografias atualmente exibidas são de banco de imagens e servem como placeholder até a produção fotográfica no CT. Os depoimentos também são placeholder e devem ser substituídos por avaliações reais antes da publicação — pendências registradas em [`PRODUCT.md`](PRODUCT.md).</sub>
