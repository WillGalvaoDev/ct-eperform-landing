# Relatório de Preparação do Repositório

Preparação final para publicação como portfólio profissional no GitHub. Classificação completa em [`repository-audit.md`](repository-audit.md).

**Escopo:** exclusivamente organização de repositório e documentação. **Nenhum componente, estilo, conteúdo ou comportamento da aplicação foi alterado.**

---

## 1. Arquivos removidos

| Item | Categoria | Justificativa |
|---|---|---|
| `dist/` | Artefato de build | Regenerado por `npm run build`. Versionar saída de build gera conflitos e risco de divergir do fonte. Agora no `.gitignore` |
| `.impeccable/hook.cache.json` | Cache gerado | Cache de deduplicação do detector de design; recriado sob demanda. Agora no `.gitignore` |

Somente estes dois. Nenhum arquivo de código, ativo, configuração de build ou documentação foi apagado.

### Por que `node_modules/` não foi apagado

Foi adicionado ao `.gitignore` — o que já garante que nunca chegue ao GitHub, que é o objetivo. Apagá-lo do disco destruiria o ambiente local e **impediria a verificação obrigatória** (`lint`, `typecheck`, `build`) exigida ao final desta tarefa. É reconstituível com `npm install`.

---

## 2. Arquivos consolidados

### `IMPECCABLE.md` → `docs/IMPECCABLE.md`

Estava na raiz e documentava o padrão de qualidade da **primeira versão** da página. Verificação objetiva contra o código atual:

| Afirmação no documento | Estado real |
|---|---|
| "Dark Void Canvas `#080c14`" | Não existe — hoje `brand.ink: #0A130F` |
| "Glassmorphism, `backdrop-blur-md`, glows radiais" | Removido no redesenho |
| Identidade sobre `#059669` / `#10b981` | Hoje o destaque é `brand.signal: #C6FF3D` |
| Matriz de breakpoints | **Ainda válida** |
| Checklist de verificação | **Ainda válido** |

**Decisão:** mover para `docs/` e marcar como superseded, em vez de apagar.

Três razões:

1. É registro histórico legítimo — o documento [`implementation.md`](implementation.md) só faz sentido porque existe a v1 que ele critica com evidência;
2. Três referências vivas em `implementation.md` e `hero-implementation.md` apontam para ele. Como essas referências partem de arquivos que **já estão dentro de `docs/`**, mover o arquivo para `docs/` faz todas resolverem corretamente — sem editar nenhum documento;
3. A diretriz da tarefa é consolidar antes de remover.

**Conteúdo consolidado:** a matriz de breakpoints e o checklist de verificação foram incorporados a [`development-methodology.md`](development-methodology.md), que passa a ser a referência canônica de validação.

---

## 3. Arquivos preservados

| Grupo | Situação |
|---|---|
| `src/` (20 arquivos) | Intacto. Os 15 componentes foram verificados contra `App.tsx`: **todos são importados e montados**, incluindo `HeroSpecBar.tsx`. Nenhum componente órfão |
| `public/images/wellhub-gold-badge.svg` | Único ativo de imagem real do projeto |
| `docs/01` a `docs/05` | Preservados. Os que descrevem a v1 estão marcados como superseded no índice |
| `docs/06-performance-audit.md` | **Byte-idêntico.** md5 `421b73b04bd0e3c320c29a7f9bfc49a5`, verificado antes e depois |
| `docs/implementation.md`, `docs/hero-implementation.md` | Direção de arte atual |
| `PRODUCT.md` | Mantido na raiz — é documento de topo, e a ferramenta de design o resolve nessa posição |
| Configs de build | `package.json`, `package-lock.json`, `tsconfig.json`, `vite.config.ts`, `tailwind.config.js`, `postcss.config.js`, `.eslintrc.cjs` |

---

## 4. Arquivos criados

| Arquivo | Função |
|---|---|
| `README.md` | Documentação principal: visão geral, processo, tecnologias, arquitetura, execução, build, deploy, responsividade, performance, acessibilidade e aprendizados |
| `.gitignore` | Não existia. Sem ele, `node_modules/` e `dist/` iriam para o GitHub |
| `docs/README.md` | Índice comentado, com o **status de cada documento** (atual / parcial / superseded) |
| `docs/development-methodology.md` | Metodologia em 7 fases, com as práticas reaproveitáveis |
| `docs/repository-audit.md` | Classificação de cada arquivo e justificativas |
| `docs/repository-cleanup-report.md` | Este relatório |

---

## 5. Melhorias realizadas

**Raiz limpa.** De 15 para 14 entradas, com o item fora de lugar (`IMPECCABLE.md`) reposicionado e um `README.md` real como porta de entrada.

**Documentação navegável.** Antes, oito arquivos soltos sem hierarquia, três deles descrevendo um design que não existe mais — um leitor não teria como saber quais refletiam o código atual. Agora há um índice que marca explicitamente o status de cada um.

**Separação entre decisão de projeto e estado de máquina.** Critério aplicado ao `.gitignore`: versiona-se o que é decisão revisável de equipe, ignora-se o que é específico da máquina. Por isso `.impeccable/config.json` — que registra uma exceção de design deliberada e justificada — **entra** no repositório, enquanto `.claude/` inteiro fica de fora.

**Metodologia explicitada.** O processo estava implícito nos artefatos; agora está descrito como método reaproveitável.

**Reprodutibilidade preservada.** `package-lock.json` versionado, `node_modules/` ignorado, pré-requisitos e comandos documentados.

---

## 6. Estrutura final

46 arquivos versionáveis:

```
.
├── .eslintrc.cjs
├── .gitignore
├── .impeccable/
│   ├── config.json              # exceção de design documentada (versionada)
│   └── live/config.json
├── docs/
│   ├── README.md                # índice com status de cada documento
│   ├── development-methodology.md
│   ├── 01-brand-audit.md
│   ├── 02-content-inventory.md
│   ├── 03-page-strategy.md
│   ├── 04-design-direction.md   # superseded (v1)
│   ├── 05-final-report.md       # superseded (v1)
│   ├── IMPECCABLE.md            # superseded (v1)
│   ├── implementation.md        # direção de arte atual
│   ├── hero-implementation.md   # redesenho da hero
│   ├── 06-performance-audit.md
│   ├── repository-audit.md
│   └── repository-cleanup-report.md
├── public/images/wellhub-gold-badge.svg
├── src/
│   ├── components/              # 15 componentes de seção
│   ├── data/mockData.ts
│   ├── types/index.ts
│   ├── App.tsx · main.tsx · index.css
├── index.html
├── package.json · package-lock.json
├── postcss.config.js · tailwind.config.js · tsconfig.json · vite.config.ts
├── PRODUCT.md
└── README.md
```

Ignorados (mantidos em disco): `node_modules/`, `dist/`, `.claude/`, `.impeccable/config.local.json`, `.impeccable/hook.cache.json`.

---

## 7. Verificação

| Comando | Resultado |
|---|---|
| `npm run lint` (`--max-warnings 0`) | ✅ Sem erros |
| `npm run typecheck` | ✅ Sem erros |
| `npm run build` | ✅ Sucesso — `index.html` 4,53 kB · CSS 33,70 kB · JS 218,01 kB |

O bundle é **byte-idêntico** ao medido na auditoria de performance, confirmando que nada no comportamento da aplicação mudou.

`.gitignore` validado em repositório Git temporário (criado só para a checagem e removido em seguida):

| Caminho | Resultado esperado | Verificado |
|---|---|---|
| `node_modules/`, `dist/`, `.claude/`, `config.local.json`, `hook.cache.json` | ignorado | ✅ |
| `.impeccable/config.json`, `docs/*`, `src/*`, `package-lock.json`, `PRODUCT.md` | versionado | ✅ |

---

## 8. Recomendação de licença

**O projeto não possui `LICENSE`.** Conforme instruído, nenhum arquivo foi criado — segue apenas a recomendação.

**Recomendada: MIT License.**

Justificativa: é a escolha convencional para portfólio — permissiva, curta, universalmente reconhecida por recrutadores e compatível com todas as dependências do projeto (React, Vite, Tailwind e lucide-react são todas MIT ou ISC). Sinaliza abertura sem exigir nada de quem lê o código.

Alternativas, caso o objetivo mude:

- **Apache-2.0** — se houver preocupação com patentes e uso corporativo; mais longa e formal.
- **CC BY-NC-ND 4.0** — se a intenção for permitir a leitura do código mas **proibir reuso comercial**. Faz sentido aqui por um motivo específico: a página contém a identidade de um cliente real (nome, endereço, telefone, marca). Uma licença permissiva não impede que terceiros clonem a página e a republiquem com os dados do CT E Perform.

**Ressalva importante:** qualquer licença de código cobre o *código*, não os *ativos de marca* nem os *dados do cliente*. Recomenda-se, junto da licença escolhida, uma nota no `README` esclarecendo que nome, marca, endereço e telefone do CT E Perform não estão licenciados para reuso.

---

## 9. Recomendações para publicação no GitHub

**Antes do primeiro push**

1. Inicializar o repositório: `git init && git branch -M main`
2. Confirmar o que será commitado: `git add -A && git status` — devem aparecer 46 arquivos, sem `node_modules/` nem `dist/`
3. Decidir a licença (§8) e adicionar o arquivo
4. Revisar os dados reais do cliente (telefone, endereço, WhatsApp) e confirmar autorização de publicação

**Configuração do repositório**

5. Descrição sugerida: *"Landing page de alta performance para centro de treinamento esportivo — React, TypeScript e Tailwind. LCP 2,2 s, Lighthouse 98/100, acessibilidade 100."*
6. Topics: `react`, `typescript`, `tailwindcss`, `vite`, `landing-page`, `web-performance`, `accessibility`, `core-web-vitals`
7. Adicionar a URL do deploy em "Website" assim que publicado

**Pendências de conteúdo antes de tratar como produção**

8. Substituir as fotografias de banco de imagens por fotografia real do CT
9. Substituir os depoimentos placeholder por avaliações reais
10. Adicionar `public/robots.txt` e `sitemap.xml`
11. Trocar o `og:image` por um PNG/JPG 1200×630 — o SVG atual não renderiza como preview em redes sociais

Os itens 8 e 9 estão registrados como lacunas conhecidas em [`PRODUCT.md`](../PRODUCT.md); os itens 10 e 11, em [`06-performance-audit.md`](06-performance-audit.md).

**Melhorias opcionais**

12. GitHub Actions rodando `lint`, `typecheck` e `build` a cada push — a suíte de verificação já existe e está pronta para automatizar
13. Screenshot ou GIF da página no topo do `README`
14. O projeto não possui testes automatizados; caso evolua, Vitest + Testing Library é o caminho natural no ecossistema Vite
