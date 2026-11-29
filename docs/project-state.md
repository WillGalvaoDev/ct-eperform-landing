# Estado do projeto e ponto seguro de retomada

Atualizado em **2026-11-28**. Estado: **pré-etapa e R2–R6 autorizadas, em execução, sem aceite final**. O usuário autorizou mídia/copy fornecidas em Downloads, remoção dos depoimentos e continuidade autônoma até publicação no host existente; consultar apenas mudança de escopo. Performance: alvo ≥95, piso ≥90 expressamente aceito para preservar estética; demais critérios mantidos. Entrada: [AGENTS.md](../AGENTS.md); [contrato vigente](tasks/R2-R6.md); [histórico R1](tasks/R1.md).

## Base e escopo de G0 (histórico)

- Branch observada: `main`; HEAD `b35d88d9ec9ed67cd4df2fd0e7a4822634f67dc9`.
- Histórico disponível: `e21c772` primeira entrega; `8515dd4` licença MIT; `7774358` merge; `4fd14bd` remove prefixos numéricos de oito seções; `b35d88d` remove localização/import da navbar. Inspeção do histórico confirma escopo dos dois últimos commits, mas não comprova aceite visual.
- Alteração preexistente: `docs/task-remove-section-numbering-and-navbar-location.md`, não rastreada. Mantida intacta; SHA256 `31F4AB8522CD589D1679C42D98C598F580738036CC89FBCAB0FA3CD395469E07`. Descreve trabalho refletido nos últimos commits e uma intenção futura para CTA; não é autorização nova.
- G0 modifica somente documentação de governança/diagnóstico e adiciona evidência de auditoria. Sem mudanças em `src/`, dependências, configuração de build, CI ou deploy. Nenhum commit, push, merge ou publicação foi efetuado.

## Diagnóstico de arquitetura e requisitos

A SPA estática usa React 18, Vite 5, TypeScript strict e Tailwind 3. `src/App.tsx` compõe as seções; estado interativo local controla menu, modal e FAQ. `src/data/mockData.ts` concentra os dados principais, mas há conteúdo em componentes. `index.html` fornece metadata, fontes externas e preload da imagem; imagens Unsplash e mapa Google dependem de terceiros. Não há backend, autenticação ou persistência próprios. Todo agendamento é transferido ao WhatsApp.

A arquitetura é adequada ao objetivo atual; não há evidência que justifique trocar stack, adicionar backend ou biblioteca de animação. Preservam-se conversão única, pt-BR, fatos confirmados e selo Wellhub, direção “Boletim de Performance”/“Estudo de Movimento”, tokens Tailwind, CSS motion e exceção documentada da fonte Inter. `PRODUCT.md` continua fonte de requisitos; dados de cliente não foram novamente confirmados externamente nesta intervenção.

As declarações anteriores de entrega, Accessibility 100 e Performance 98/99 são **históricas, não revalidadas no HEAD**. `docs/06-performance-audit.md` menciona JSONs preservados, mas eles não estão no inventário Git. O build passar não prova interação, autenticidade, acessibilidade, performance ou prontidão de publicação.

## Evidência obtida pelo orquestrador em G0 (histórico)

Ambiente observado: Windows/PowerShell, Node `v24.16.0`, npm `11.13.0`; dependências locais preexistentes, sem `npm ci` nesta intervenção. Vite executado: `5.4.21`. A validação ainda não comprova instalação limpa/reprodutibilidade do lock.

| Verificação em G0 | Resultado | Limite |
|---|---|---|
| Inventário, Git e leitura de código/documentos | Executados pelo orquestrador e duas revisões independentes | Não é auditoria dinâmica completa |
| `npm.cmd run typecheck` | PASS, exit 0 | Não substitui testes de comportamento |
| `npm.cmd run lint` | PASS, exit 0, zero warnings ESLint | npm em sandbox avisou sobre configuração de usuário `allow-scripts` desconhecida; não alterada |
| `npm.cmd run build` | PASS, exit 0, 1.567 módulos | Primeira tentativa bloqueada por leitura no sandbox; repetição autorizada fora dele passou |
| Bundle produzido | JS 217,76 kB / gzip 63,31 kB; CSS 33,65 / 6,32 kB | Tamanho de build, não medição Lighthouse |
| `npm.cmd audit --json --ignore-scripts` | Exit 1; **13 afetadas: 5 high, 8 moderate, 0 critical** | Consulta npm online; [JSON bruto](evidence/G0/npm-audit.json); não implica exploração confirmada |
| `npm.cmd audit --omit=dev --json --ignore-scripts` | PASS, exit 0, zero achados | Apenas advisories conhecidos das dependências de produção; não certifica segurança |
| Detector Impeccable | Não disponível no caminho prescrito | Configuração versionada não comprova execução |
| Testes unitários/integração/E2E e CI | Ausentes | Nenhum comando `test` configurado |
| Navegador, teclado, cinco breakpoints, Lighthouse, RUM | Não executados em G0 | Permanecem pendentes; sem alegação de revalidação |
| Host/branch protection/deploy/rollback | Não verificados | Nenhuma ação remota de publicação |

Rede bloqueou a primeira consulta npm e a obtenção do manual; repetições foram autorizadas via ferramenta. Não foram contornadas permissões. Evidências acima referem-se ao HEAD indicado e a alterações locais apenas documentais.

## Revisões independentes de G0 (histórico)

- `architecture_audit`: leitura de arquitetura/requisitos/código e execução própria de typecheck/lint; confirmou adequação da SPA, placeholders, risco de foco no modal, centralização parcial e ausência de testes/CI.
- `controls_audit`: leitura de histórico, gates, dependências e operação; confirmou ausência de governança portável, artefatos históricos não encontrados, detector não portável, licença MIT existente e ausência de evidência operacional.
- Os agentes não editaram arquivos. O orquestrador conferiu diretamente `Services.tsx`, `SocialProofLocation.tsx`, Git, scripts, configuração e critérios de design, além de executar os checks acima. Os relatos não foram usados como única fonte de aceite.
- Revisão final da governança por `controls_audit`: **apta, sem bloqueante técnico identificado**. Conferidos escopo, autoridade, distinção entre controles reais/propostos, totais do JSON npm e preservação dos critérios mais rigorosos do hero. Parecer restrito à governança, sem aceite do produto ou autorização de R1/publicação.
- Fechamento pelo orquestrador: `git diff --check` passou; links locais e whitespace dos seis Markdown novos/alterados passaram; JSON da auditoria foi parseado; diff de `src/`, manifests/lock e configurações do produto permaneceu vazio; hash da tarefa preexistente permaneceu igual. Arquivos novos ainda não rastreados, alterações documentais sem commit.

## Riscos e dívida priorizados

Situação atualizada após R1 abaixo. “Responsável” indica papel que conduzirá o tratamento. Reavaliar antes de mudanças e de qualquer release.

| ID / prioridade | Evidência e impacto | Responsável / ação / fechamento |
|---|---|---|
| R-01 — alta, bloqueia publicação | `PRODUCT.md` reconhece fotos e depoimentos fictícios; `mockData.ts` e `SocialProofLocation.tsx` os apresentam como alunos. Alt do Hero afirma “no CT E Perform”; Team identifica stock como Eduardo | Produto + orquestrador: obter material real aprovado ou alternativa explícita; fechar só com conteúdo verificável e revisão da página |
| R-02 — alta, parcialmente tratada | Playwright, testes da infraestrutura, workflow e baseline agora existem. E2E: 10 PASS e 6 FAIL; CI remota não executada | Orquestrador: corrigir achados em etapas próprias e executar CI após autorização de integração; YAML não prova execução |
| R-03 — alta, cadeia de ferramentas | npm audit reporta Vite, brace-expansion, js-yaml, nanoid e source-map-js como high; mais 8 moderate. `vite.config.ts` usa `host: true` | Executor + auditor de segurança: avaliar contexto/explorabilidade, correções compatíveis e regressão em etapa própria. Não expor dev server. Zero em `--omit=dev` não elimina risco da ferramenta |
| R-04 — alta, reproduzida | Tab/Shift+Tab escapam do modal e Escape não restaura foco: três casos falham em mobile e desktop | Executor + auditor: corrigir em etapa própria com testes RED já existentes; sem skip/xfail |
| R-05 — média, operação | Host/domínio/HTTPS/headers não comprovados; OG SVG; sem robots/sitemap/canonical verificados e sem plano operacional executado | Operador + produto: etapa de release separada; fechar com domínio, artefato, smoke, monitoramento e rollback ensaiado |
| R-06 — recuperado localmente; portabilidade pendente | Detector original 4.0.4 em `C:/Users/wsgon/.claude/skills/impeccable/scripts/detect.mjs`; executado, exit 2, quatro alertas classificados em R1 | Orquestrador: registrar execução/classificação; CI não dispõe automaticamente da instalação global |
| R-07 — média, terceiros e privacidade | Unsplash/Google Fonts/Maps; `onload` inline em HTML; `cspChecked` em estado local não comprova CSP | Orquestrador + operador: mapear origens, políticas do host e privacidade antes de instrumentar/publicar; comprovar headers e fluxos |
| R-08 — baixa, conteúdo/manutenção | Conteúdo fora de `mockData.ts` em FacilityGallery, Technology e HeroSpecBar; typo `ESCAULAÇÃO` intencionalmente fora da tarefa anterior | Executor: busca transversal ao alterar fatos; correção de texto em contrato próprio, sem refatoração ampla incidental |
| R-09 — média, confirmada | Capturas 360/390 px mostram CTA flutuante sobre conteúdo de HeroSpecBar | Produto + executor: tratamento em etapa de UI autorizada |
| R-10 — resolvido localmente | Node 24.16.0/npm 11.13.0 fixados; instalação limpa passou sem alterar lock; checks pós-instalação executados | Orquestrador: validar também no runner remoto antes de aceitar CI |
| R-11 — média, critérios visuais | Links de header/footer abaixo de 44 px; contagem do primeiro viewport superior a 25 nas cinco larguras | Produto + executor: tratar sem relaxar critérios |
| R-12 — média, mapa | Iframe retornou HTTP 200, body vazio e render sem mapa na reprodução local | Executor: investigar URL/terceiro/ambiente; não presumir causa nem sucesso só pelo HTTP |
| R-13 — média, performance | Mediana gzip mobile 98/LCP 2.498,5 ms, desktop 99/LCP 934,5 ms. Uma execução mobile: 92/LCP 3.372,05 ms | Orquestrador: metas passam por mediana, margem mobile estreita; revalidar no host e investigar variação em etapa própria |

## Lacunas de governança corrigidas em G0

`AGENTS.md` agora orienta entrada/continuidade. `agent-governance.md` estabelece papéis, auditoria crítica, permissões, seleção proporcional de modelo/esforço, DoR/DoD, TDD, aceite independente, preservação dos gates, decisões/riscos, segurança, CI e operação/rollback. Este estado distingue alegação histórica, inspeção estática, execução e pendência.

O índice e README passam a apontar o estado atual; informações de licença, centralização de conteúdo e validação histórica foram corrigidas. Especificações antigas permanecem preservadas. Não foram instalados testes, CI ou ferramentas novas: são lacunas de engenharia explicitamente encaminhadas para R1, não controles já operantes.

## R1 — baseline reproduzível e proteção contra regressões

**Estado: executada, aceite bloqueado.** Responsável: orquestrador. [Contrato R1](tasks/R1.md) contém autorização, escopo e resultados; produto não foi alterado.

**Objetivo:** tornar os fluxos atuais verificáveis e estabelecer evidência confiável antes de evolução do produto.

**Ready atendida:** autorização do usuário, base/diff registrados, toolchain escolhida, triagem independente de R-03 permitindo diagnóstico isolado (sem aceitar vulnerabilidades), detector original recuperado e papéis atribuídos.

**Escopo:** em contrato `docs/tasks/R1.md`, acrescentar infraestrutura mínima de testes/CI, versões do ambiente e evidências; caracterizar menu, FAQ, modal, âncoras e links de conversão. Instalar pelo lock em ambiente controlado. Reproduzir navegação por teclado e cinco breakpoints; produzir relatórios brutos de três execuções mobile e três desktop no build de produção. Auditar configuração de CI independentemente. Se a triagem de segurança exigir atualização, abrir subetapa específica com diff/aceite próprios antes de seguir.

**Fora do escopo:** alterar layout/copy/CTA flutuante, inventar conteúdo real, adicionar backend/analytics, refatorar a stack ou publicar. Defeitos encontrados serão relatados com testes de reprodução e tratados em etapas posteriores autorizadas.

**Aceite:** instalação reproduzível e checks documentados; testes comportamentais úteis e demonstração de que detectam regressão; CI executada e vinculada ao SHA (ou marcada bloqueada se depender de ação remota ainda não autorizada); baseline visual/funcional/performance com artefatos; triagem de segurança; auditoria de CI/dependências; reexecução pelo orquestrador. Produto continua não aceito se gates falharem; concluir o diagnóstico não significa aprovar os defeitos encontrados.

**Rollback:** não há commits R1; retirar apenas novos arquivos/hunks da etapa, preservando G0 e trabalho alheio. Nenhum artefato público foi trocado.

**Encaminhamento histórico ao fechar R1:** foco, dependências, visual e operação aguardavam autorização. Essa restrição foi superada pela autorização R2–R6 abaixo; as falhas de R1 permanecem evidência de partida.

## Continuidade atual — pré-etapa e R2–R6

Branch de trabalho: `codex/media-governance-r2-r6`, criada a partir de `b35d88d`. G0/R1 e a implementação foram mantidos no workspace para integração rastreável. A tarefa preexistente de remoção de numeração/navbar permanece não rastreada, intacta e fora da entrega.

- Pré-etapa: dez fotos fornecidas convertidas em WebP 640/1280, vídeo de 7,65 MB convertido em MP4 de 1,76 MB, pôster local de 67 kB; originais preservados. Textos aplicados, depoimentos e citação sem fonte removidos. Manifesto em `evidence/media/sources.json`.
- R2: 28 testes integrados passaram nos dois perfis, incluindo os seis casos de foco antes reprovados, quatro fechamentos e restauração de inert/overflow/foco. Revisão independente de controls_audit sem bloqueante.
- R3: instalação limpa, lock estável, typecheck/lint/toolchain/infra passaram; audit completo e produção com zero advisories. Vite 6.4.6, ESLint 10 e regras anteriores preservadas, auditadas independentemente. Dependências de runtime mantidas.
- R4: cinco larguras sem overflow/alvos pequenos; hero legível em duas linhas, menu compacto inicial, CTA flutuante somente após a hero. Lighthouse mediana 100/100 Performance e Accessibility, LCP 757/207 ms, CLS 0,0008/0,0040 na medição anterior à inclusão da CSP. Revalidação final com CSP em andamento. Detector: somente aviso heurístico slate950/amber500 (contraste adequado) e grade decorativa já prevista; nenhuma supressão nova.
- R5: procedência fornecida pelo usuário registrada, sem presumir retrato/local autêntico; equipe/estrutura identificadas como ilustrativas, alt neutro e ausência de citação inventada. PRODUCT reconciliado. Fatos comerciais previamente confirmados e Wellhub preservados.
- R6: canonical/OG/robots/sitemap para alias existente, headers e CSP implementados; 28 E2E também passaram com a política aplicada pelo servidor local. CI remota, preview com headers reais e capacidade de recuperação no host ainda pendentes. Não publicar antes desses controles.

Mapa: screenshot dedicado `artifacts/map-current.png` comprova mapa renderizado no endereço 65. Captura full-page com iframe fora do viewport pode ficar branca; não substitui captura dedicada. A medição foi estendida para aguardar o link real do Maps e preservar uma captura do iframe por largura.

Auditores: architecture_audit revisou mídia/R4 (não seu patch R2); controls_audit revisou R2/R3/CSP (não autoria desses patches). O orquestrador executou os checks acima e inspecionou screenshots, código e diff. Resultados de agentes não substituíram execução própria.

Operação: alias público atual ainda serve a versão antiga com relatos fictícios; esse deployment não é rollback comercial elegível. Runbook em `operations.md`. GitHub CLI com admin/push; nenhum push em main nesta intervenção. Integração por branch/PR/CI e preview antes de promoção. Acesso Vercel/recuperação ainda em verificação; não há alegação de publicação concluída.

Próxima ação: concluir evidência final com CSP, integrar em PR e executar CI remota; só promover após preview e recuperação operacional comprovados. A autorização já concedida não exige nova confirmação do escopo.
