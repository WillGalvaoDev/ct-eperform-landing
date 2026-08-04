# 06. Auditoria Técnica de Performance — CT E Perform

Auditoria executada como Staff Frontend Performance Engineer sobre o build de **produção local**.
Baseline registrada **antes** de qualquer alteração de código; correções aplicadas em seguida; medições repetidas com a mesma metodologia.

---

## 1. Ambiente de teste

| Item | Valor |
|---|---|
| Navegador | Google Chrome (HeadlessChrome) **150.0.0.0** — `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36` |
| Sistema | Windows 11 Pro 10.0.26200 |
| Lighthouse | **13.4.1** (CLI, instalado globalmente para esta auditoria) |
| Driver de interação | puppeteer-core (Chrome de sistema, DevTools Protocol) |
| Node.js | v24.16.0 |
| Servidor | `npm run preview` (Vite 5.4.21) — build de **produção** (`dist/`), **não** o dev server |
| Origem medida | `http://localhost:4173–4176/` |
| Cache | Desabilitado em todas as execuções (Lighthouse limpa storage/cache por run; puppeteer com `setCacheEnabled(false)`) |
| Perfil | Instância limpa por execução (`--headless=new`, sem perfil de usuário persistente) |

### Perfil Mobile (teste principal)

| Item | Valor |
|---|---|
| Viewport | **390 × 844**, `deviceScaleFactor: 3`, `mobile: true` |
| Throttling de rede | `simulate` — 1638,4 Kbps throughput, RTT 150 ms, latência de requisição 562,5 ms (perfil "slow 4G" do Lighthouse) |
| Throttling de CPU | **4×** slowdown |

### Perfil Desktop

| Item | Valor |
|---|---|
| Viewport | **1440 × 900**, `deviceScaleFactor: 1` |
| Preset | `--preset=desktop` (throttling desktop padrão do Lighthouse) |

### Scripts disponíveis (`package.json`)

`dev` · `build` (`tsc && vite build`) · `lint` (`eslint --max-warnings 0`) · `preview` · `typecheck`

---

## 2. Metodologia

1. Build de produção gerado (`npm run build`) e servido via `npm run preview`.
2. **Baseline registrada antes de qualquer edição** — 3 execuções Lighthouse mobile + 3 desktop, JSONs brutos preservados.
3. Uso da **mediana de 3 execuções** para cada métrica (execução única sofre variação relevante — comprovado na seção 9).
4. Análise do waterfall via `network-requests`, cadeia crítica via `network-dependency-tree-insight`, LCP via `lcp-breakdown-insight` / `lcp-discovery-insight`.
5. Inspeção visual real através dos screenshots renderizados pelo próprio Chrome (`final-screenshot` do Lighthouse + capturas puppeteer em 390/768/1024/1440 px).
6. Testes de interação dirigidos por CDP com **4× CPU throttling**, observando `PerformanceObserver` de `longtask`.
7. Correções aplicadas por ordem de impacto; re-medição com metodologia idêntica.

### Distinção obrigatória de tipos de dado

| Tipo | Presente nesta auditoria? |
|---|---|
| **Dados de laboratório (lab)** | ✅ Sim — todas as métricas deste relatório |
| **Medições locais (produção local)** | ✅ Sim — origem `localhost`, build `dist/` |
| **Dados reais de usuários (RUM / CrUX)** | ❌ **Não existem.** O site não está publicado; não há dados de campo. Nenhum número deste relatório é RUM. |
| **Medições do deploy (URL pública)** | ❌ **Não executadas.** Nenhuma URL pública foi informada e o `og:url` (`https://cteperform.com.br/`) não foi validado como ambiente ativo. |

---

## 3. Baseline (antes das correções)

### 3.1 Mobile 390×844 — mediana de 3 execuções

| Métrica | Valor |
|---|---:|
| Lighthouse Performance | **85** |
| Accessibility | 94 |
| Best Practices | 100 |
| SEO | 92 |
| FCP | 1.505 ms |
| **LCP** | **4.378 ms** ❌ |
| CLS | 0,005 ✅ |
| TBT | 0 ms ✅ |
| Speed Index | 1.505 ms |
| TTI | 4.378 ms |
| Requests | 9 |
| Transferido | 478,3 KB |
| Descompactado | 679,8 KB |

Execuções individuais: Perf 85 / 84 / 85 — LCP 4.388 / 4.004 / 4.378 ms.

### 3.2 Desktop 1440×900 — mediana de 3 execuções

| Métrica | Valor |
|---|---:|
| Performance | 98 |
| Accessibility | 94 |
| FCP | 801 ms |
| LCP | 1.029 ms ✅ |
| CLS | 0,0055 ✅ |
| TBT | 0 ms |
| Requests | 9 / 478,3 KB |

### 3.3 Composição do peso (baseline, carga inicial)

| Tipo | Nº | Transferido | Descompactado |
|---|---:|---:|---:|
| Image | 2 | 294,3 KB | 293,5 KB |
| Font | 3 | 112,1 KB | 112,0 KB |
| Script | 1 | 62,2 KB | 213,3 KB |
| Stylesheet | 2 | 8,2 KB | 58,0 KB |
| Document | 1 | 1,4 KB | 2,9 KB |
| **Total** | **9** | **478,3 KB** | **679,8 KB** |

### 3.4 Elemento LCP

`<img>` do Hero — `section.relative > img.absolute`, 391 × 745 px renderizados.
Fonte: `images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1920`.

### 3.5 Fontes carregadas (baseline)

3 arquivos WOFF2, 112,1 KB, todos de `fonts.gstatic.com`:
Inter 47,3 KB · Archivo 34,2 KB · JetBrains Mono 30,6 KB.
O CSS pedia **4** famílias (`Archivo`, `Fjalla One`, `Inter`, `JetBrains Mono`) — `Fjalla One` era solicitada mas **nunca usada** (o stack `display` do Tailwind é `['Archivo','Fjalla One']`, então Archivo sempre vence).

---

## 4. Problemas encontrados

| # | Severidade | Problema | Evidência mensurável |
|---|---|---|---|
| 1 | **Crítico** | Imagem LCP **não descobrível no HTML inicial** — renderizada pelo React, invisível ao preload scanner | `lcp-discovery-insight` → `requestDiscoverable: false`; LCP 4.378 ms |
| 2 | **Crítico** | Hero servido a **1920 px de largura para viewport de 390 px** (≈4,9× superdimensionado), sem `srcset`/`sizes` | `image-delivery-insight` → economia estimada **153 KiB**; medido 292 KB (AVIF) vs 137 KB em 1280w |
| 3 | **Alto** | CSS do Google Fonts **bloqueando renderização** | `render-blocking-insight` → **845 ms** (+152 ms do CSS local) |
| 4 | **Alto (visual)** | Classes Tailwind **inválidas** `opacity-12` e `opacity-6` nas camadas estroboscópicas → renderizavam em `opacity: 1` sob `mix-blend-screen`, **estourando o hero no desktop** | Classes ausentes do CSS compilado (`grep` em `dist/assets/*.css`); confirmado no screenshot renderizado |
| 5 | **Médio** | Contraste insuficiente (WCAG AA) | `color-contrast`: `#94a3b8` sobre branco = **2,56:1**; `#64748b` sobre `#0a130f` = **3,96:1** |
| 6 | **Médio** | Ordem de headings inválida (`h2` → `h4`) | `heading-order`: Team + Footer |
| 7 | **Médio** | Nome acessível não contém o texto visível | `label-content-name-mismatch`: logo do Header |
| 8 | **Baixo** | `Fjalla One` requisitada e nunca usada | CSS de fontes com 4 famílias, apenas 3 WOFF2 baixados |
| 9 | **Baixo** | Nenhuma das 12 imagens possui `srcset`/`sizes` | Inventário puppeteer: `srcset: false` em 12/12 |
| 10 | **Informativo** | `robots.txt` inexistente | `robots-txt`: 37 erros (fallback SPA devolve HTML) — **depende de deploy** |

### Erro introduzido durante a correção (e corrigido)

Ao adicionar o `preload`, a primeira tentativa gerou **download duplicado do hero (2 × 137 KB)**: o `imagesrcset` do `index.html` usava `?q=80&w=1280&auto=format&fit=crop` enquanto o `srcSet` do componente gerava `?q=80&auto=format&fit=crop&w=1280`. **Mesma imagem, ordem de parâmetros diferente ⇒ chave de cache diferente.** Detectado na re-medição (10 requests, 276 KB de imagem, `requestDiscoverable` ainda `false`) e corrigido unificando a construção da URL.

---

## 5. Correções aplicadas

| # | Arquivo | Correção |
|---|---|---|
| 1 | `index.html` | `<link rel="preload" as="image" fetchpriority="high" imagesrcset=… imagesizes="100vw">` para o hero |
| 2 | `src/components/Hero.tsx` | `srcSet` com candidatos 640/828/1280/1920 + `sizes="100vw"`, via função `heroSrc(w)` que garante ordem de parâmetros idêntica ao preload |
| 3 | `index.html` | Google Fonts carregado sem bloquear render (`preload as=style` + `media="print" onload`, com `<noscript>` de fallback) |
| 4 | `index.html` | Removida a família `Fjalla One` (não utilizada) |
| 5 | `src/components/Hero.tsx` | `opacity-12` → `opacity-[0.12]`, `opacity-6` → `opacity-[0.06]` |
| 6 | `BrandPositioning.tsx`, `TargetAudience.tsx`, `SocialProofLocation.tsx` | `text-slate-400` → `text-slate-500` sobre fundo branco (2,56:1 → 4,76:1) |
| 7 | `Footer.tsx` | Barra inferior `text-slate-500` → `text-slate-400` sobre fundo ink (3,96:1 → ≈8,9:1) |
| 8 | `Team.tsx`, `Footer.tsx` | `h4` → `h3` (ordem de headings) |
| 9 | `Header.tsx` | Removido `aria-label` conflitante; `aria-hidden` no monograma e no subtítulo decorativos |
| 10 | `QuickWhatsAppFloat.tsx` | `aria-label` alinhado ao texto visível |

**Direção de arte preservada.** Nenhuma alteração de layout, tipografia, paleta ou composição. A qualidade do hero foi mantida em `q=80` — o ganho veio exclusivamente de **dimensão correta**, não de compressão agressiva. A correção #5 **restaurou** a direção aprovada, que estava sendo quebrada por um bug de classe.

---

## 6. Métricas antes e depois

**Perfil de referência da tabela: Mobile 390×844, mediana de 3 execuções, cache frio, build de produção local.**

| Métrica | Antes | Depois | Meta | Situação |
|---|---:|---:|---:|---|
| Lighthouse Performance | 85 | **98** | 90+ | ✅ Atingida |
| LCP | 4.378 ms | **2.208 ms** | ≤ 2,5 s | ✅ Atingida |
| INP | n/d (lab) | n/d (lab) | ≤ 200 ms | ⚠️ Ver §8 |
| CLS | 0,005 | **0,005** | ≤ 0,1 | ✅ Mantida |
| FCP | 1.505 ms | **1.204 ms** | — | ✅ −20% |
| TBT | 0 ms | **0 ms** | — | ✅ Mantida |
| Transferência total | 478,3 KB | **323,1 KB** | — | ✅ −32,4% |
| JavaScript transferido | 62,2 KB | 62,3 KB | — | ➖ Inalterado |
| Imagens transferidas | 294,3 KB | **138,7 KB** | — | ✅ −52,9% |
| Requests | 9 | **9** | — | ➖ Inalterado |

### Métricas complementares

| Métrica | Antes | Depois |
|---|---:|---:|
| Accessibility | 94 | **100** |
| Best Practices | 100 | 100 |
| SEO | 92 | 92 |
| Speed Index | 1.505 ms | 1.204 ms |
| TTI | 4.378 ms | 2.208 ms |
| Descompactado | 679,8 KB | 524,3 KB |
| Fontes | 112,1 KB | 112,1 KB |

### Desktop 1440×900 (mediana de 3)

| Métrica | Antes | Depois |
|---|---:|---:|
| Performance | 98 | **99** |
| Accessibility | 94 | **100** |
| FCP | 801 ms | **323 ms** (−60%) |
| LCP | 1.029 ms | **983 ms** |
| CLS | 0,0055 | 0,0073 |
| Transferido | 478,3 KB | 478,7 KB |

> O desktop continua baixando o candidato de 1920w (292 KB) porque a viewport de 1440 px o exige — comportamento correto. Ver §11.

---

## 7. Inventário de assets

### 7.1 Imagens (12 elementos `<img>`, 10 URLs únicas)

Todas hospedadas em `images.unsplash.com` com `auto=format` — **o Chrome já recebe AVIF**, portanto o formato não era o problema; a **dimensão** era.

| Seção | Natural | Renderizado @390 | Peso (AVIF) | Prioridade | Loading |
|---|---|---|---:|---|---|
| **Hero (LCP)** | 1920×1280 → **1280×853** | 390×753 | 292 KB → **137,5 KB** | High + preload | eager |
| Serviços — Força | 1000×667 | 356×240 | 57 KB | auto | lazy |
| Serviços — Futebol | 1000×700 | 356×240 | 81 KB | auto | lazy |
| Serviços — Funcional | 1000×668 | 356×240 | 44 KB | auto | lazy |
| Serviços — Biomecânica | 1000×667 | 356×240 | 39 KB | auto | lazy |
| Serviços — Reabilitação | 1000×630 | 356×240 | 21 KB | auto | lazy |
| Tecnologia | 1000×667 | 356×380 | (mesma URL da Biomecânica) | auto | lazy |
| Estrutura — Turf | 1000×668 | 356×256 | 109 KB | auto | lazy |
| Estrutura — Racks | 1000×667 | 356×256 | 62 KB | auto | lazy |
| Estrutura — Recovery | 1000×630 | 356×256 | (mesma URL da Reabilitação) | auto | lazy |
| Equipe — Eduardo Junior | 1000×1500 | 356×400 | 78 KB | auto | lazy |
| Selo Wellhub | SVG | — | 1,2 KB | Low | eager |

- Todas as imagens possuem `width`/`height` → `unsized-images` passa, CLS ≈ 0.
- **Duplicação de conteúdo:** 2 URLs aparecem 2× cada (Tecnologia = Biomecânica; Recovery = Reabilitação). Sem custo de rede (cache), mas a **mesma foto aparece duas vezes na página** — questão de conteúdo, não de performance.
- Peso total das imagens únicas após scroll completo: **≈786 KB** (negociado pelo Chrome). Não afeta LCP: todas são `lazy` e abaixo da dobra.

### 7.2 JavaScript

- Bundle único: **218,0 KB** bruto / **63,4 KB** gzip / 62,3 KB transferido.
- Dependências: `react`, `react-dom`, `lucide-react`. `clsx` e `tailwind-merge` estão em `dependencies` mas **não são importados** por nenhum componente.
- **Nenhuma biblioteca de animação** (Framer Motion ou similar) — toda a motion é CSS. Correto.
- **TBT = 0 ms** e **zero long tasks** sob 4× CPU throttling. Não há justificativa mensurável para code splitting neste tamanho.

### 7.3 CSS e fontes

- CSS local: 33,7 KB bruto / 6,3 KB gzip. Tailwind com purge ativo.
- 3 famílias, 3 arquivos WOFF2, **112,1 KB** — o **maior bloco de terceiros** da página.
- `font-display: swap` presente (`font-display-insight` passa).
- Após a correção, o CSS de fontes deixou de bloquear render — restou apenas o CSS local (152 ms).

---

## 8. Interatividade

Testes dirigidos por CDP, viewport 390×844, **4× CPU throttling**, cache desabilitado:

| Interação | Resultado | Tempo | Long tasks |
|---|---|---:|---|
| Menu mobile — abrir | ✅ PASS | 431 ms | nenhuma |
| Menu mobile — fechar | ✅ PASS | 386 ms | nenhuma |
| FAQ — abrir item (accordion) | ✅ PASS | 390 ms | nenhuma |
| Âncora `#servicos` | ✅ PASS | 1.276 ms | nenhuma |
| Modal de modalidade — abrir | ✅ PASS | 384 ms | nenhuma |
| Modal — fechar via `Esc` | ✅ PASS | 374 ms | nenhuma |
| Scroll completo da página | ✅ PASS | 2.911 ms | nenhuma |

- **Erros de console: 0** · **Erros de página: 0** · **Requests falhados: 0**
- **CLS após scroll completo: 0,005** (nenhum salto ao carregar as imagens lazy)
- **12 âncoras internas, 0 destinos quebrados**
- **17 links de WhatsApp**, 100% com `target="_blank"` **e** `rel="noopener"`

### Sobre o INP

**O INP não é reportado porque não é mensurável como métrica de laboratório de carga** — é uma métrica de campo, dependente de interações reais. Não foi inventado nenhum valor.

Os melhores proxies disponíveis são todos favoráveis:
- **TBT = 0 ms** (mediana);
- **Max Potential FID = 43–46 ms** (mobile), 16 ms (desktop);
- **Zero long tasks** (>50 ms) em todas as 7 interações medidas sob 4× throttling.

Não há indício de risco de INP. A confirmação exige RUM após o deploy (§10).

---

## 9. Limitações da medição local

1. **`localhost` não representa a rede real.** Sem DNS, TLS handshake, latência de CDN ou perda de pacote. O throttling do Lighthouse (`simulate`) é um **modelo matemático** aplicado sobre o trace, não tráfego real.
2. **Variação entre execuções é real e relevante.** Na rodada intermediária, o LCP mobile variou entre **2.255 ms e 3.461 ms** para o mesmo build — causado pela latência variável do CDN externo da Unsplash. É exatamente por isso que este relatório usa **medianas de 3 execuções**, e não valores únicos.
3. **`vite preview` não é o servidor de produção.** Cache headers, compressão (Brotli vs gzip), HTTP/2 ou HTTP/3 e CDN serão diferentes no deploy.
4. **As imagens vêm de um terceiro (Unsplash)** cuja latência não é controlável nem representativa de um CDN próprio.
5. **Emulação ≠ dispositivo real.** 4× CPU slowdown aproxima um aparelho intermediário, mas não substitui teste em hardware físico.
6. **Nenhum dado de campo (CrUX/RUM) existe** — o site não está publicado.

---

## 10. Problemas que dependem do deploy

| Item | Situação | Ação no deploy |
|---|---|---|
| `robots.txt` | Inexistente; o fallback SPA devolve HTML (37 erros no Lighthouse) | Criar `public/robots.txt` + `sitemap.xml` |
| Cache headers | Não avaliáveis no `vite preview` | `Cache-Control: public, max-age=31536000, immutable` para `/assets/*` (hash no nome); `no-cache` para `index.html` |
| Compressão | `vite preview` usa gzip | Habilitar **Brotli** no host/CDN |
| HTTP/2 ou HTTP/3 | Não aplicável localmente | Confirmar ativo (`modern-http-insight`) |
| `og:image` | Aponta para `/images/wellhub-gold-badge.svg` — SVG não renderiza como preview em WhatsApp/Facebook | Gerar um **PNG/JPG 1200×630** dedicado |
| URL canônica | `og:url` = `https://cteperform.com.br/` (não validada) | Confirmar domínio e adicionar `<link rel="canonical">` |
| RUM / CrUX | Inexistente | Instrumentar `web-vitals` e coletar INP/LCP/CLS reais |

---

## 11. Recomendações futuras (não aplicadas)

Ordenadas por relação impacto/risco. **Nenhuma foi aplicada** por não ter impacto comprovado no gargalo atual — o próprio briefing pede evitar micro-otimização sem evidência.

1. **Auto-hospedar as fontes (impacto alto).** 112,1 KB vindos de `fonts.gstatic.com` são hoje o maior bloco de terceiros e a cadeia mais profunda (`documento → googleapis CSS → gstatic WOFF2`). Auto-hospedar com `preload` elimina 2 origens externas e 2 round-trips. Requer subsetting `latin` + validação visual — por isso ficou fora deste ciclo.
2. **Subset de fontes.** JetBrains Mono (30,6 KB) é usada apenas em rótulos curtos; um subset reduziria bastante o peso.
3. **`srcset` nas 8 imagens abaixo da dobra.** Servem 1000w para exibir ~356 px. Não afetam LCP nem CWV (todas `lazy`, abaixo da dobra), mas economizariam ~40–50% do tráfego de quem rola a página inteira.
4. **Candidato 1600w para o hero.** No desktop 1440 px o navegador escolhe 1920w (292 KB); um candidato intermediário reduziria para ~200 KB. Não aplicado: o desktop já está em **Performance 99 / LCP 983 ms** — seria micro-otimização sem impacto comprovado.
5. **Remover `clsx` e `tailwind-merge`** de `dependencies` (não importados). Impacto **zero** no bundle (tree-shaking já os exclui) — é higiene de dependências, não performance.
6. **Substituir as fotos de stock por fotografia real do CT** (pendência registrada em `PRODUCT.md`). Além do ganho de autenticidade, permitiria otimizar e servir os assets de um CDN próprio, com controle total de dimensão e formato.
7. **Instrumentar RUM** (`web-vitals` → analytics) para obter INP e LCP reais de campo, hoje inexistentes.

---

## 12. Validação final

| Verificação | Resultado |
|---|---|
| `npm run typecheck` | ✅ Sem erros |
| `npm run lint` (`--max-warnings 0`) | ✅ Sem erros |
| `npm run build` | ✅ Sucesso (1.567 módulos, 1,58 s) |
| Testes automatizados | ⚠️ O projeto **não possui** suíte de testes configurada |
| Erros de console | ✅ 0 |
| Requests falhados | ✅ 0 |
| Regressão visual 390 px | ✅ Nenhuma |
| Regressão visual 768 px | ✅ Nenhuma |
| Regressão visual 1024 px | ✅ Nenhuma |
| Regressão visual 1440 px | ✅ Nenhuma — hero **corrigido** (era estourado pelo bug de opacidade) |
| Medições finais | ✅ 3 mobile + 3 desktop, medianas |

### Observação de UX registrada (fora do escopo de performance)

No mobile, o botão flutuante `QuickWhatsAppFloat` sobrepõe o conteúdo durante o scroll e apresenta o mesmo rótulo do CTA do hero ("AGENDAR AVALIAÇÃO"). Não é um problema de performance nem de acessibilidade medida — fica registrado para decisão de design.

---

## 13. Resumo executivo

A landing page **já era rápida no desktop** (Performance 98, LCP 1,03 s na baseline). O problema estava concentrado no **mobile**, e tinha três causas encadeadas, todas confirmadas por medição:

1. A imagem do LCP **não existia no HTML inicial** (renderizada pelo React) — o navegador só a descobria depois de baixar e executar o bundle;
2. Quando enfim a descobria, baixava uma versão **4,9× maior que a área exibida**;
3. E antes disso, a renderização ficava bloqueada por **845 ms** esperando o CSS de fontes externo.

Corrigidos os três, o **LCP mobile caiu de 4.378 ms para 2.208 ms (−49,6%)**, dentro da meta de 2,5 s, e o Performance subiu de **85 para 98**. A transferência total caiu **32%** sem nenhuma perda de qualidade visual — o ganho veio de dimensionamento correto, não de compressão.

Como efeito colateral da inspeção visual, foi descoberto e corrigido um **bug que estourava o hero no desktop**: duas classes Tailwind inexistentes (`opacity-12`, `opacity-6`) faziam as camadas estroboscópicas renderizarem em opacidade total sob `mix-blend-screen`. Esse defeito **não era detectável por revisão de código-fonte** e não aparecia no mobile (onde as camadas ficam ocultas) — só apareceu no render real do navegador.

A acessibilidade subiu de **94 para 100**.
