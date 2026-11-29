# Evidências R1 — 2026-11-28

Base Git: `b35d88d9ec9ed67cd4df2fd0e7a4822634f67dc9`, com alterações locais G0/R1 ainda sem commit. Produto intacto. [Contrato](../../tasks/R1.md) e [estado](../../project-state.md) delimitam autorização e aceite.

## Resultado

| Controle | Resultado |
|---|---|
| Instalação limpa | `npm ci --ignore-scripts` com npm 11.13.0: exit 0, 363 pacotes instalados; lock antes/depois idêntico |
| Toolchain, tipos, lint e build | PASS; [códigos de saída](final-checks.json), [log final](final-checks.log.txt) |
| Infraestrutura (`node:test`) | 3 PASS, 0 FAIL: fronteira do servidor, negociação gzip e avaliação dos gates |
| Playwright, produção real, 2 perfis | **10 PASS, 6 FAIL, 0 skips/flaky**; [JSON](playwright-results.json) |
| Prova de regressão | **Falha esperada no telefone adulterado**; [JSON](probe-result.json), [gerador da fixture](probe-create.mjs.txt) |
| Auditoria npm completa | 13 afetadas: 5 high/8 moderate; [JSON](npm-audit.json), exit 1 |
| Auditoria npm produção | 0 achados; [JSON](npm-audit-production.json), exit 0 |
| Impeccable original | Exit 2, três warnings e um advisory; [JSON](impeccable.json), classificação abaixo |
| Lighthouse gzip | Medianas Performance **98 mobile / 99 desktop**, Accessibility 100/100 |
| Gate visual automatizado | **FAIL**: alvos abaixo de 44 px e contagem de palavras acima de 25; [avaliação](baseline-gates.json) |
| CI | Workflow revisado e YAML parseado localmente; **não executado no GitHub**, branch protection não verificada |

## Ambiente e reprodução

Node **24.16.0**, npm **11.13.0**, Playwright **1.65.1**, Chromium **159.0.8154.6**, Lighthouse **13.6.0**, Windows/PowerShell. O npm encontrado no PATH em R1 era **12.0.1**, diferente do ambiente G0: usamos `npm exec --package=npm@11.13.0 -- npm ...` sem alterar instalação global. A verificação consulta a CLI efetiva, pois o user-agent herdado do npm externo conservava a versão 12. Logs preliminares em `checks.*` registram esse falso negativo da primeira implementação do verificador; `final-checks.*` são os resultados finais corrigidos.

Instalação limpa por npm 11.13.0, com lifecycle scripts desabilitados; instalação explícita do Chromium via Playwright. Hash SHA256 do lock antes/depois de `ci`: `bf9d828906d3189ebb51d36f06ef645c92a6910a142681910ff398b049391d8e`. O log integral da instalação não foi persistido; exit, contagem e hashes foram capturados pela ferramenta e registrados aqui. Warnings de pacotes legados/deprecated e de configuração local npm não foram ocultados nem tratados como vulnerabilidades novas.

Novas dependências diretas apenas de desenvolvimento: Playwright Test e Lighthouse (Apache-2.0), fixadas por versão e integridade no lock. Única versão preexistente alterada: `@jridgewell/sourcemap-codec` 1.5.5 → 1.6.0, exigida por `magic-string` novo (`^1.6.0`) e compatível com consumidores antigos, confirmada pelo auditor. Pacotes de produção não mudaram. Instalação não executou scripts de pacotes.

Com a toolchain indicada:

```sh
npm ci --ignore-scripts
npm exec -- playwright install chromium
npm run check:toolchain
npm run typecheck
npm run lint
npm run test:infra
npm run build
npm test
npm run measure
```

`npm test` e `npm run measure` abrem e encerram seu próprio servidor em `127.0.0.1:4173`; execute sequencialmente. Não reutilizam um processo desconhecido nem usam middleware Vite. As falhas atuais são intencionais no sentido de **não serem mascaradas**: código de saída 1 é o resultado correto enquanto os defeitos persistirem. Nunca usar este servidor local como host de produção.

## Baseline Lighthouse

JSONs completos e logs de seis execuções, capturas e resumo em [baseline/](baseline/). [Resumo bruto](baseline/summary.json) identifica HEAD, lock, diff e manifestos SHA256 do build e arquivos da validação. O avaliador foi endurecido durante a medição (normalização de matriz identidade e validação de todas as amostras); os mesmos dados brutos foram reavaliados sem repetir/cherry-pick de medições. [baseline-gates.json](baseline-gates.json) vincula SHA256 do resumo e do avaliador final. `final-manifest.json` identifica o estado final dos controles; a identificação do runner no resumo corresponde à versão que iniciou a coleta.

| Perfil | Execuções Performance | LCP individuais (ms) | Performance mediana | LCP mediano | CLS mediano | Accessibility |
|---|---|---|---:|---:|---:|---:|
| Mobile | 92 / 98 / 98 | 3372,05 / 2480,19 / 2498,50 | **98** | **2498,50 ms** | 0,00505 | 100 |
| Desktop | 99 / 99 / 100 | 1003,95 / 934,49 / 756,57 | **99** | **934,49 ms** | 0,00587 | 100 |

Meta vigente: Performance ≥95 em cada perfil, LCP <2500 ms e CLS <0,05 para o hero. **Passa pela mediana**, com apenas ~1,5 ms de margem no LCP mobile e uma execução fora das metas. Não representa garantia no deploy. TBT mediano: 47,61 ms mobile/0 desktop; nenhum dado de INP de campo foi obtido.

Mobile: 390×844, DPR3, rede simulada (RTT150 ms, throughput1638,4 Kbps), CPU4×. Desktop: 1440×900, DPR1 e preset desktop; parâmetros completos em cada JSON. Instância limpa/cache frio a cada execução. Recursos externos reais, sem mocks/bloqueio de terceiros. Não houve outras medições browser simultâneas; ferramentas leves/documentação puderam continuar, sem afirmar isolamento de laboratório dedicado.

**Rodada preliminar preservada:** [uncompressed/](uncompressed/) contém os seis JSONs e resumo do servidor sem compressão: medianas 87/99 e LCP4069,58/1017,27 ms. Essa rodada revelou diferença em relação ao `vite preview` histórico com gzip; corrigimos apenas o servidor de medição para negociar gzip, mantendo o produto idêntico. Nenhuma amostra foi excluída dentro de cada perfil/rodada. Não comparar numericamente as duas como melhoria de produto; além do servidor, Chrome159/Lighthouse13.6 diferem do relatório histórico Chrome150/Lighthouse13.4.

## Interação e revisão visual do orquestrador

O orquestrador leu os testes escritos pelo executor e os executou contra o build após instalação limpa. Menu, âncoras, FAQ, detalhes/fechamento e destinos WhatsApp passaram. Os três casos de foco falham em ambos os perfis: Tab sai do último controle, Shift+Tab sai do primeiro e Escape não devolve foco ao acionador. Lighthouse Accessibility100 **não comprova** esses requisitos de interação.

Para provar que a suíte detecta regressão, uma cópia temporária dos mesmos testes interceptou apenas a resposta JS local e substituiu `...1292?` por `...1293?`; o teste de conversão falhou pela assertion do `href` correto. O build, o produto e as asserções não foram alterados. Uma primeira tentativa do harness tinha cwd incorreto e falhou ao iniciar servidor; esse erro ambiental **não** foi contado como prova. O JSON preservado é da falha funcional correta. Reprodução: salvar `probe-create.mjs.txt` como módulo temporário e executá-lo na raiz, depois `node node_modules/@playwright/test/cli.js test --config artifacts/probe/config.ts --grep "links de conversão"`. O resultado do probe fica relativo à configuração, em `artifacts/probe/artifacts/probe/result.json`.

Capturas `*-viewport.png` e `*-full.png` cobrem **360/390/768/1024/1440 px** (DPR1 para inspeção visual, distinto do perfil de performance). Orquestrador inspecionou as cinco larguras; sem overflow horizontal nas medições, imagens carregadas e hero legível. Não existe golden visual anterior aprovado: estas capturas são baseline de diagnóstico, não declaração de ausência de regressão histórica.

- CTA flutuante sobrepõe a faixa técnica em 360/390 px; header fica apertado em 1024 px. Sem alteração incidental de UI.
- Controles abaixo do mínimo de 44 px: 7/7/7/12/13 por largura. Exemplos: links do footer com altura16 px, links do header24 px e logo43 px. Isso é falha do critério do projeto, não alegação automática de infração a todo padrão externo.
- Contagem de texto no primeiro viewport: 35/35/42/49/49. Algoritmo conta tokens alfanuméricos de nós de texto com retângulo intersectando a viewport, incluindo header/faixa técnica; nós parcialmente cortados entram por inteiro. É evidência para revisão do limite de25, não licença para remover conteúdo ou estreitar o escopo do critério silenciosamente.
- `prefers-reduced-motion`: h1 opaco, imagem sem animação e matriz identidade (`scale(1)`); classificado corretamente como repouso. CTA do hero ≥52 px; um link no hero; cobertura da imagem e largura do título desktop ≥30% passaram.
- Console/requestfailed/HTTP≥400: zero na coleta. **Mesmo assim, mapa vazio:** reprodução dirigida obteve HTTP200/body vazio no iframe, preservados em [map.json](map.json) e [map.png](map.png). Causa não determinada; requer investigação de URL/terceiro/ambiente.

Traces Playwright e screenshots de falha completos permanecem em `artifacts/playwright/` local (ignorado). JSON de resultados está preservado neste diretório; CI está configurada para guardar artefatos por30 dias quando executada. Para aceite futuro durável, exportar evidências relevantes antes da expiração; este trabalho não presume artefatos remotos existentes.

## Detector original e segurança

Detector global Impeccable4.0.4: `C:/Users/wsgon/.claude/skills/impeccable/scripts/detect.mjs`, SHA256 do wrapper `f5dfd05ca1e314acd8ed79c6301a20a1b844f2eb6691bd63e04116a8e7efb187`. Comando: `node <caminho> --json src index.html tailwind.config.js`, cwd na raiz e configuração do projeto preservada. O hash é do wrapper, não do pacote inteiro; instalação global não está vendorizada nem disponível automaticamente na CI.

| Alerta | Classificação conferida pelo auditor/orquestrador |
|---|---|
| broken-image, Hero:7 | Falso positivo: `<img>` em comentário; elemento real tem src e imagem carregou |
| gray-on-color, SocialProofLocation:37 | Heurística estética; cores Tailwind `#020617`/`#f59e0b` têm contraste calculado9,39:1; sem justificativa para redesenho incidental |
| side-tab, Team:78 | Borda lateral explicitamente preservada por `implementation.md`; decisão anterior mantida |
| codex-grid-background, index.css:59 | Advisory; grade em fundo chapado permitida por `hero-implementation.md` |

Nenhum ignore foi adicionado. Execução teve alertas, analisados, e não “zero alertas”.

Triagem R-03: advisories do [Vite](https://github.com/vitejs/vite/security/advisories/GHSA-fx2h-pf6j-xcff) e [esbuild](https://github.com/evanw/esbuild/security/advisories/GHSA-67mh-4wv8-2f99) envolvem rotas de servidor; loopback sozinho não protege o servidor permissivo do esbuild. A medição usa servidor distinto, só `dist/`, sem middleware/editor, CORS, listagem ou fallback. Os demais riscos de processamento foram limitados a entradas locais revisadas. Isso permite diagnóstico, **não resolve R-03 nem autoriza execução de código não confiável/release**. NanoID citado usa tamanho6 no consumidor PostCSS observado, diferente do caso zero do advisory. Demais achados exigem tratamento específico, sem atualização massiva.

CI fixa ações por SHA obtido dos repositórios oficiais via `git ls-remote`: checkout v4 `11d5960a326750d5838078e36cf38b85af677262`, setup-node v4 `49933ea5288caeca8642d1e84afbd3f7d6820020`, upload-artifact v4 `ea165f8d65b6e75b540449e92b4886f43607fa02`. `contents: read`, sem credenciais persistidas, segredos ou `pull_request_target`; gates não usam `continue-on-error`. Espera-se falha enquanto os achados persistirem. Referências técnicas: [Playwright webServer](https://playwright.dev/docs/test-webserver), [CI Playwright](https://playwright.dev/docs/ci), [Lighthouse CLI](https://github.com/GoogleChrome/lighthouse).

## Auditoria independente e decisão

`controls_audit` não escreveu os arquivos. Revisou servidor, CI, dependências, suíte e avaliador; identificou e exigiu correção de gates não avaliados, identidade incompleta do artefato, larguras arbitrárias e métricas ausentes. Reexecutou os três testes de infraestrutura e conferiu JSON Playwright/probe/hash do avaliador. Parecer final: **infraestrutura apta a detectar/registrar regressões, produto não apto ao aceite**.

R1 não é declarada integralmente aceita: faltam correções de produto, tratamento de vulnerabilidades e execução remota da CI. Não houve commit, push ou publicação. Próximo contrato recomendado: corrigir foco com TDD e auditoria, mantendo os demais achados rastreados.
