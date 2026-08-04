# CT E Perform — Landing Page

Landing page de alta performance para o **Centro de Treinamento E Perform**, centro de força, condicionamento e preparação física esportiva em Campinas – SP, liderado pelo treinador Eduardo Junior.

![Stack](https://img.shields.io/badge/React-18.3-000?logo=react) ![Vite](https://img.shields.io/badge/Vite-5.4-000?logo=vite) ![TypeScript](https://img.shields.io/badge/TypeScript-5.5_strict-000?logo=typescript) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4-000?logo=tailwindcss)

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
| **TypeScript 5.5** (`strict`) | Tipagem estática |
| **Vite 5.4** | Build e dev server |
| **Tailwind CSS 3.4** | Estilos e design tokens |
| **lucide-react** | Ícones SVG |
| **ESLint 8** | Análise estática (`--max-warnings 0`) |
| **PostCSS + Autoprefixer** | Pipeline de CSS |

Sem biblioteca de animação: toda a motion é CSS, por decisão de performance.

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

- **Conteúdo separado de apresentação.** Endereço, telefone, horários, serviços, FAQ e depoimentos vivem em `src/data/mockData.ts`. Nenhum componente contém dados do cliente hardcoded — trocar uma informação é editar um arquivo.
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

**Pré-requisitos:** Node.js 18+ e npm.

```bash
git clone <url-do-repositorio>
cd eperform-ct
npm install
npm run dev
```

A aplicação sobe em `http://localhost:3000`.

### Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento com HMR |
| `npm run build` | Build de produção (`tsc` + `vite build`) |
| `npm run preview` | Serve o build de produção localmente |
| `npm run lint` | ESLint (`--max-warnings 0`) |
| `npm run typecheck` | Checagem de tipos sem emitir arquivos |

---

## Build

```bash
npm run build
```

O script roda `tsc` **antes** do `vite build`: um erro de tipo quebra o build, o que impede que código mal tipado chegue a produção. A saída vai para `dist/`, com assets versionados por hash de conteúdo.

Para validar o resultado antes de publicar:

```bash
npm run preview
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

Este repositório ainda não define uma licença. Ver a recomendação em [`docs/repository-cleanup-report.md`](docs/repository-cleanup-report.md).

---

<sub>As fotografias atualmente exibidas são de banco de imagens e servem como placeholder até a produção fotográfica no CT. Os depoimentos também são placeholder e devem ser substituídos por avaliações reais antes da publicação — pendências registradas em [`PRODUCT.md`](PRODUCT.md).</sub>
