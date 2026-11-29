# Evidência da pré-etapa e R2–R6

Código de produto: `40ac87db26113681bd4030f626347272a24ecc15`, mesma saída estática verificada no preview Vercel. A medição local iniciou antes do commit: seu campo SHA aponta a base anterior, e os manifestos/diff registram a árvore medida. Datas exatas constam nos JSONs. Não confundir isso com medição do produto antigo.

Orquestrador: instalação/build, toolchain, types, lint zero warnings, quatro testes de infraestrutura, 28 E2E e cinco larguras aprovados. Lighthouse 13.6/Chromium 159 local: três execuções por perfil, mediana Performance e Accessibility **100/100**, LCP **755/204 ms**, CLS **0,0011/0,0040** (mobile/desktop), CSP habilitada. JSONs completos em `baseline/`; relatório E2E em `playwright-results.json`.

`audit-all.json` e `audit-production.json`: zero advisories; lock SHA-256 `e86e33b2cde6de9e21a8c51f59aa224904717db175ef87c66c6d8b613f808159`. Instalação limpa não modificou lock; runtime preservado. `impeccable.json` conserva o aviso heurístico de slate950 sobre amber500 (contraste adequado) e advisory da grade já prevista; nenhuma supressão adicionada.

As capturas de mapa nesta primeira medição podem preceder os tiles. `mobile-map-loaded.png` comprova carregamento mobile posterior. O script foi reforçado para aguardar imagens dos tiles decodificadas, sem ocultar falhas. Revisão visual independente de architecture_audit confirmou hero, seções, galerias e mapa; controls_audit revisou R2/R3/CSP. Autenticidade fotográfica não é afirmada: imagens de equipe/estrutura são ilustrativas e a citação sem fonte foi removida.

Primeira CI remota: [execução 46218047792](https://github.com/WillGalvaoDev/ct-eperform-landing/actions/runs/46218047792), testes e audit PASS; Lighthouse bloqueado pela sandbox do Chromium Playwright no Ubuntu 26. Correção usa Chrome instalado no runner sob AppArmor, sem `--no-sandbox`, mantendo gates e registrando versão. A nova execução determinará o aceite remoto.

PR: [#1](https://github.com/WillGalvaoDev/ct-eperform-landing/pull/1). R6/publicação e ensaio de recuperação são registrados no estado e runbook; a existência destes arquivos não declara produção aceita. Logs brutos históricos R1 foram preservados inclusive whitespace de saída de ferramenta; código/documentação passaram em diff-check excluindo esses artefatos brutos.
