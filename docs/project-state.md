# Estado do projeto e ponto seguro de retomada

Atualizado em **2026-11-29**. Estado: **pré-etapa e R2–R5 aceitas; R6 publicada e verificada, com limpeza de alias de ensaio aguardando confirmação exigida pela Vercel**. Site: https://ct-eperform-landing.vercel.app/. O usuário autorizou mídia/copy, remoção dos depoimentos e execução até publicação. Performance: alvo ≥95, piso ≥90 aprovado; resultados local, CI e host com mediana 100/100 Performance/Accessibility. Entrada: [AGENTS.md](../AGENTS.md), [evidência atual](evidence/R2-R6/README.md), [contrato](tasks/R2-R6.md), [operação](operations.md). Histórico G0/R1 abaixo não representa pendências ainda abertas.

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

## Continuidade da entrega R2–R6 — publicada

Produto integrado pela [PR #1](https://github.com/WillGalvaoDev/ct-eperform-landing/pull/1), merge `49c7043576f7b3d2bba7e06a4d3b62f72af0b181`. Fonte funcional `40ac87d`; `ee172f5` corrige a execução Linux do Lighthouse sem modificar o produto. Baseline comercial segura: deployment `ct-eperform-landing-9bq9lomi4-willgalvao.vercel.app`, alias público https://ct-eperform-landing.vercel.app/. Alterações posteriores de evidência não modificam essa fonte funcional.

| Etapa | Aceite do orquestrador e evidência |
|---|---|
| Pré-etapa | Dez fotos em WebP 640/1280; vídeo original 7,65 MB convertido para 1,76 MB, pôster 67 kB. Originais preservados. Copy aplicada; depoimentos e citação sem fonte removidos. Manifesto de procedência em `evidence/media/sources.json` |
| R2 | 28 E2E PASS mobile/desktop, incluindo os seis RED anteriores de foco, quatro fechamentos e restauração de inert/overflow/foco. Auditor independente controls_audit: sem bloqueante |
| R3 | Instalação limpa e lock estável; typecheck/lint/toolchain/4 testes de infraestrutura/build PASS; audit completo e runtime zero advisories. Vite 6.4.6/ESLint 10, regras anteriores preservadas e auditoria independente |
| R4 | Cinco larguras sem overflow/alvos pequenos; hero legível, pausa/reduced motion, menu compacto inicial, CTA flutuante após hero e mapa real renderizado. Revisão visual independente architecture_audit e regressão integradas PASS |
| R5 | Conteúdo fornecido e fatos previamente confirmados preservados, Wellhub mantido; fotos de equipe/estrutura identificadas como ilustrativas. Identidade/local da fotografia não presumidos; ausência de ficção comprovada. PRODUCT reconciliado |
| R6 | CI remota verde, preview e host verificados, main protegida, publicação e recuperação por alias exercitadas. Credencial temporária revogada. Resta apenas a remoção do alias exclusivo de ensaio, bloqueada pelo CLI até aprovação humana específica |

Medições de três execuções por perfil:
- Local com CSP: Performance/Accessibility 100/100; LCP 755/204 ms mobile/desktop.
- CI Linux: Performance/Accessibility 100/100; LCP 1275/346 ms, CLS 0/0. [Execução verde](https://github.com/WillGalvaoDev/ct-eperform-landing/actions/runs/46252013845).
- Preview hospedado: Performance/Accessibility 100/100; LCP 1285/336 ms, CLS 0,0008/0,0039. Perf mobile individual 94/100/100, mediana 100. São medições de laboratório, não INP de campo.

Primeira CI falhou porque o Chromium Playwright não ativou sandbox sob AppArmor Ubuntu26. Corrigido usando Chrome do sistema no Lighthouse, com versão/UA registrados; nenhuma flag no-sandbox ou redução de gate. O mapa foi capturado antes dos tiles em uma medição inicial; a ferramenta agora aguarda tiles decodificados e conserva screenshots dedicados. Não se declarou imagem vazia aprovada.

Produção verificada sem cookies/autenticação: cinco larguras, vídeo/pausa, modal, mapa, console sem erros; HTML/JS gzip, cinco headers de segurança, robots/sitemap/social HTTP200, vídeo Range HTTP206 e rota inexistente HTTP404. [HTTP](evidence/R2-R6/public-http.json), [smoke](evidence/R2-R6/public-smoke.json). O build hospedado usa o mesmo JS `index-DwWPLPJr.js` validado localmente.

Proteção de main: PR obrigatório; quality/dependencies vinculados ao GitHub Actions e branch atualizada; enforce_admins; sem force push/exclusão. Zero aprovações humanas obrigatórias em repositório de um responsável, com auditorias de agentes documentadas; não se apresentam como aprovação humana.

Recuperação: alias exclusivo `ct-eperform-recovery-check.vercel.app`, A→B→A entre deployments comerciais idênticos, HTTP200/hash idêntico. É recuperação por reassociação, não Instant Rollback. [Registro](evidence/R2-R6/recovery.json). Não usar b35d88d e releases antigas com relatos fictícios como fallback. O CLI recusou a limpeza do alias e exigiu confirmação humana específica; pergunta foi apresentada, nenhuma tentativa de contornar o bloqueio foi feita. O alias continua protegido; a credencial temporária foi revogada e o projeto confirmou zero bypasses restantes.

Pendências e riscos residuais: confirmar remoção do alias de ensaio; disponibilidade de Maps/fontes continua dependência externa monitorada; identidade das fotos não verificada e corretamente ilustrativa; métricas de campo dependem de tráfego real. Não há correção de produto conhecida bloqueante. Próxima ação após confirmação: remover apenas o alias de ensaio pelo comando autorizado pelo CLI e registrar a limpeza.

Continuidade Git: fonte/evidências integradas por PR, sem reescrever histórico. A tarefa preexistente `docs/task-remove-section-numbering-and-navbar-location.md` permanece intacta e não rastreada (SHA256 `31F4AB8522CD589D1679C42D98C598F580738036CC89FBCAB0FA3CD395469E07`). O fechamento documental pode avançar HEAD sem alterar a versão funcional acima. Não incluir credenciais, cookies, `.env.local` ou `.vercel` em commits.

## Continuidade atual — R7 aceita e publicada

Redesign solicitado pelo usuário concluído: cinco referências aplicadas, Parâmetros de avaliação e Informações práticas/FAQ removidos da landing page; fotos existentes e hero preservados, seis placeholders Pexels locais com procedência. [Contrato](tasks/R7.md) e [verificações](evidence/R7/verification.md).

Fonte `1f9f7e8963910e8b6c1cf2c45ece87b8e3ac6649`; merge [PR #3](https://github.com/WillGalvaoDev/ct-eperform-landing/pull/3) `e763574129453c9c7a806ba0a0d3eacdb4f49a21`. Deployment `ct-eperform-landing-7lg1r7isg-willgalvao.vercel.app`, público https://ct-eperform-landing.vercel.app/, JS `index-DkqFDQvO.js`. Fechamento documental na branch `codex/r7-release-evidence` não modifica o produto.

Recuperação de energia: fsck exit0 sem corrupção/locks; testes salvos recuperados, arquivo preexistente preservado com hash inalterado. Implementação retomada com divisão nativa de responsabilidades e auditorias cruzadas independentes. Nenhum gate anterior foi assumido aprovado sem execução.

Aceite: 34 E2E, toolchain/typecheck/lint/4 infra/build PASS; audit zero; cinco larguras sem overflow; foco e conversão auditados; mapa real renderizado. CI [46282074043](https://github.com/WillGalvaoDev/ct-eperform-landing/actions/runs/46282074043) verde. Medianas de três Lighthouse por perfil: local e CI Performance/Accessibility 100/100; host público Performance **97 mobile / 100 desktop**, Accessibility100 nos dois, LCP864/306ms, CLS0,00081/0,00380. Alvo95 atendido. Relatórios brutos gzip e resumos em `evidence/R7/`; não representam INP de campo.

Correção de ferramenta auditada: rolar até o iframe lazy antes de exigir os mesmos controles e tiles do Maps. Duas tentativas anteriores falharam, foram diagnosticadas e não contadas como PASS. Smoke público e HTTP: cinco larguras, vídeo/pausa, modal, mapa, imagens, zero erros de console/rede, headers preservados, gzip HTML/JS, vídeo Range206, rota ausente404. Nenhuma nova credencial ou exceção de CSP introduzida.

Rollback seguro anterior: `ct-eperform-landing-9bq9lomi4-willgalvao.vercel.app`, fonte R6; manter disponível. Não usar versões com depoimentos fictícios. Riscos residuais: Maps/fontes externos, fotografias ilustrativas sem identidade documental, INP de campo sem dados. Limpeza do alias temporário R6 permanece aguardando a confirmação humana específica exigida pelo CLI, sem contorno. Nenhuma pendência de produto bloqueante conhecida.

Próxima ação: acompanhar operação e eventuais ajustes solicitados. O arquivo não rastreado preexistente `docs/task-remove-section-numbering-and-navbar-location.md` continua preservado e fora dos commits. Nenhum diff de produto pendente; consultar Git para o SHA documental mais recente.
