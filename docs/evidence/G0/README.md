# Evidência G0 — 2026-11-28

Base: `b35d88d9ec9ed67cd4df2fd0e7a4822634f67dc9`; alterações locais apenas de documentação. Ambiente: Windows, Node 24.16.0, npm 11.13.0, dependências preexistentes; não houve instalação limpa.

`npm-audit.json` contém a resposta JSON da consulta `npm.cmd audit --json --ignore-scripts`, exit 1: 13 dependências afetadas, 5 high e 8 moderate. Capturada pela ferramenta de execução e serializada como JSON, sem correção automática de pacotes. A primeira consulta foi bloqueada pela rede do sandbox; consulta autorizada fora dele obteve os dados. A consulta foi repetida para preservar o artefato bruto e retornou os mesmos totais.

Consulta complementar `npm.cmd audit --omit=dev --json --ignore-scripts`: exit 0, objeto `vulnerabilities` vazio e contagem total 0. Resultado resumido, não há arquivo bruto separado desta consulta.

Os checks de tipos/lint/build e revisões independentes estão resumidos no [estado do projeto](../../project-state.md); os logs integrais de execução não foram persistidos. Este diretório não contém relatórios Lighthouse nem comprovação de segurança do deploy. Nenhum achado foi automaticamente classificado como explorável em produção; triagem é pendência R-03.
