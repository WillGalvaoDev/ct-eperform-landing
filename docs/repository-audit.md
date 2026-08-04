# Auditoria de Repositório

Classificação de cada arquivo e diretório do projeto, com a decisão tomada e sua justificativa. Base para a limpeza registrada em [`repository-cleanup-report.md`](repository-cleanup-report.md).

**Categorias:** `obrigatório` · `importante` · `opcional` · `temporário` · `artefato de build` · `configuração local` · `gerado automaticamente` · `documentação` · `candidato à remoção`

---

## 1. Raiz do projeto

| Arquivo | Categoria | Decisão | Justificativa |
|---|---|---|---|
| `package.json` | **obrigatório** | Preservado | Manifesto, dependências e scripts |
| `package-lock.json` | **obrigatório** | Preservado | Trava versões exatas. **Deve ser versionado** — sem ele o ambiente não é reproduzível |
| `index.html` | **obrigatório** | Preservado | Shell da SPA, meta tags SEO/OG e o `preload` da imagem do LCP |
| `vite.config.ts` | **obrigatório** | Preservado | Build, dev server (porta 3000), alias `@/` |
| `tsconfig.json` | **obrigatório** | Preservado | TypeScript `strict`, alias de path |
| `tailwind.config.js` | **obrigatório** | Preservado | Design tokens (`brand.ink`, `brand.paper`, `brand.signal`) e famílias tipográficas |
| `postcss.config.js` | **obrigatório** | Preservado | Pipeline Tailwind + Autoprefixer |
| `.eslintrc.cjs` | **importante** | Preservado | Regras de lint; `npm run lint` falha sem ele |
| `PRODUCT.md` | **documentação** | Preservado na raiz | Fonte de verdade do produto. Mantido na raiz por ser convenção da ferramenta de design usada e por ser documento de topo, não de processo |
| `README.md` | **obrigatório** | **Criado** | Não existia. É a porta de entrada do repositório |
| `.gitignore` | **obrigatório** | **Criado** | Não existia. Sem ele, `node_modules/` e `dist/` seriam commitados |
| `IMPECCABLE.md` | **documentação** (superseded) | **Movido** → `docs/IMPECCABLE.md` | Ver §5 |
| `LICENSE` | **importante** | **Ausente** — apenas recomendado | Ver §6 |

## 2. Código-fonte — `src/`

| Caminho | Categoria | Decisão |
|---|---|---|
| `src/App.tsx` | **obrigatório** | Preservado |
| `src/main.tsx` | **obrigatório** | Preservado |
| `src/index.css` | **obrigatório** | Preservado |
| `src/components/*.tsx` (15 arquivos) | **obrigatório** | Preservados |
| `src/data/mockData.ts` | **obrigatório** | Preservado |
| `src/types/index.ts` | **obrigatório** | Preservado |

**Verificação de código morto:** os 15 componentes foram checados contra `src/App.tsx`. Todos são importados e montados, incluindo `HeroSpecBar.tsx` (adicionado no redesenho do hero). **Nenhum componente órfão.** Nada removido.

## 3. Ativos — `public/`

| Caminho | Categoria | Decisão | Justificativa |
|---|---|---|---|
| `public/images/wellhub-gold-badge.svg` | **obrigatório** | Preservado | Único ativo de imagem real do projeto; usado em `SocialProofLocation.tsx`. As demais imagens vêm de CDN externo |

## 4. Dependências e artefatos

| Caminho | Categoria | Decisão | Justificativa |
|---|---|---|---|
| `node_modules/` | **gerado automaticamente** | **Mantido em disco, adicionado ao `.gitignore`** | Nunca é versionado, então o `.gitignore` já resolve o objetivo de publicação. Apagá-lo destruiria o ambiente local e **impediria a verificação obrigatória** (`lint`, `typecheck`, `build`) exigida ao final desta tarefa. Reconstituível com `npm install` |
| `dist/` | **artefato de build** | **Removido** + ignorado | Regenerado por `npm run build`. Versionar saída de build é anti-padrão: gera conflitos e pode divergir do fonte |

## 5. Documentação — `docs/`

| Arquivo | Categoria | Decisão | Justificativa |
|---|---|---|---|
| `01-brand-audit.md` | **documentação** | Preservado | Pesquisa de marca; continua válida |
| `02-content-inventory.md` | **documentação** | Preservado, marcado como parcial | Descreve fotografias que ainda não existem — a lacuna já está registrada em `PRODUCT.md` |
| `03-page-strategy.md` | **documentação** | Preservado | Estratégia de conversão; continua válida |
| `04-design-direction.md` | **documentação** (superseded) | Preservado, marcado | Direção visual da v1. Explica o ponto de partida que o redesenho critica |
| `05-final-report.md` | **documentação** (superseded) | Preservado, marcado | Relatório de entrega da v1 |
| `06-performance-audit.md` | **documentação** | Preservado **intacto** | Auditoria com métricas medidas. Nenhuma alteração |
| `implementation.md` | **documentação** | Preservado | Direção de arte atual |
| `hero-implementation.md` | **documentação** | Preservado | Redesenho da hero |
| `IMPECCABLE.md` | **documentação** (superseded) | **Movido** da raiz para cá | Ver análise abaixo |
| `README.md` | **documentação** | **Criado** | Índice comentado com o status de cada documento |
| `development-methodology.md` | **documentação** | **Criado** | Metodologia consolidada |
| `repository-audit.md` | **documentação** | **Criado** | Este documento |
| `repository-cleanup-report.md` | **documentação** | **Criado** | Relatório final |

### Decisão sobre `IMPECCABLE.md`

O arquivo estava na raiz e descrevia o padrão de qualidade da **primeira versão**. Verificação objetiva do seu conteúdo contra o código atual:

| Afirmação em `IMPECCABLE.md` | Estado real em `tailwind.config.js` |
|---|---|
| "Dark Void Canvas `#080c14`" | Não existe — hoje é `brand.ink: #0A130F` |
| "Glassmorphism, `backdrop-blur-md`, glows radiais" | Removido no redesenho |
| Identidade construída sobre `#059669` / `#10b981` | Hoje a cor de destaque é `brand.signal: #C6FF3D` |
| Matriz de breakpoints (360/390/768/1024/1440) | **Continua válida** |
| Checklist de verificação (typecheck, build) | **Continua válido** |

Três opções foram consideradas:

1. **Apagar** — descartaria registro histórico legítimo e quebraria três referências vivas em `implementation.md` e `hero-implementation.md`.
2. **Corrigir o conteúdo** — descaracterizaria um documento cujo valor é justamente ser o registro do que a v1 era.
3. **Mover para `docs/` e marcar como superseded** — ✅ **adotada.**

A opção 3 tem uma vantagem técnica: as referências existentes citam o arquivo como `IMPECCABLE.md` a partir de documentos que já estão dentro de `docs/`, então mover o arquivo para `docs/` **mantém as três referências resolvendo corretamente**, sem editar nenhum documento.

O conteúdo ainda útil (matriz de breakpoints e checklist) foi **consolidado** em `development-methodology.md`, cumprindo a diretriz de consolidar antes de remover.

## 6. Licença

**Ausente.** Nenhum arquivo `LICENSE` no repositório. Conforme instruído, **não foi criado automaticamente** — a recomendação está registrada em [`repository-cleanup-report.md`](repository-cleanup-report.md).

## 7. Configuração de ferramentas de IA

| Caminho | Categoria | Decisão | Justificativa |
|---|---|---|---|
| `.claude/settings.local.json` | **configuração local** | Mantido em disco, **ignorado** | Wiring de hooks com caminhos absolutos da máquina do desenvolvedor. Não faz sentido para terceiros |
| `.impeccable/config.json` | **importante** | **Versionado** | Config compartilhada do detector de design. Contém uma exceção deliberada e justificada (fonte Inter). É decisão de equipe revisável — pertence ao repositório |
| `.impeccable/config.local.json` | **configuração local** | Mantido, **ignorado** | Registro de consentimento por máquina |
| `.impeccable/hook.cache.json` | **gerado automaticamente** | **Removido** + ignorado | Cache de deduplicação; recriado sob demanda |
| `.impeccable/live/config.json` | **opcional** | **Versionado** | Configuração de projeto (não de máquina) do modo de iteração visual. 108 bytes, sem dado sensível |

**Critério aplicado:** versiona-se o que é *decisão de projeto*; ignora-se o que é *estado de máquina*. Por isso `.impeccable/config.json` entra no repositório e `.claude/` inteiro fica de fora.

---

## Resumo das decisões

| Ação | Quantidade | Itens |
|---|---:|---|
| Removidos | 2 | `dist/`, `.impeccable/hook.cache.json` |
| Movidos | 1 | `IMPECCABLE.md` → `docs/IMPECCABLE.md` |
| Criados | 6 | `README.md`, `.gitignore`, `docs/README.md`, `docs/development-methodology.md`, `docs/repository-audit.md`, `docs/repository-cleanup-report.md` |
| Ignorados (mantidos em disco) | 3 | `node_modules/`, `.claude/`, `.impeccable/config.local.json` |
| Preservados sem alteração | todos os demais | `src/`, `public/`, `docs/*`, configs de build |

**Nenhum arquivo de código-fonte, estilo, componente ou conteúdo foi alterado.**
