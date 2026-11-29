# Documentação — CT E Perform

Esta pasta registra a evolução completa do projeto: pesquisa, estratégia, direção de arte, implementação e validação.

Os documentos estão organizados em **duas gerações**. A primeira versão da página foi entregue e depois **redesenhada** — os artefatos da v1 foram preservados porque contam a evolução do projeto e explicam *por que* a v2 existe. Eles estão marcados abaixo.

> **Leitura recomendada para quem chega agora:** [`AGENTS.md`](../AGENTS.md) → [`project-state.md`](project-state.md) → [`PRODUCT.md`](../PRODUCT.md) → [`agent-governance.md`](agent-governance.md). Consulte metodologia e especificações conforme o escopo. “Atual” nas tabelas abaixo identifica relevância documental, não validação independente do HEAD.

### Governança e continuidade

| Documento | Responsabilidade |
|---|---|
| [`AGENTS.md`](../AGENTS.md) | Entrada para agentes e limites da intervenção |
| [`agent-governance.md`](agent-governance.md) | Papéis, gates, autonomia, segurança e operação |
| [`project-state.md`](project-state.md) | Diagnóstico, riscos e ponto de retomada após R1 |
| [`tasks/R1.md`](tasks/R1.md) | Contrato autorizado, resultados e aceite bloqueado |
| [`evidence/R1/README.md`](evidence/R1/README.md) | Instalação, testes, medições, capturas e parecer independente |
| [`operations.md`](operations.md) | Publicação no host existente, verificação, recuperação e monitoramento; pendências explicitadas |

---

## Índice

### Metodologia

| Documento | Conteúdo | Status |
|---|---|---|
| [`development-methodology.md`](development-methodology.md) | O método completo, fase a fase, e as práticas reaproveitáveis | ✅ Atual |

### Fase 1 — Pesquisa e estratégia

*Continuam válidos: descrevem o produto e a estratégia, não a aparência.*

| Documento | Conteúdo | Status |
|---|---|---|
| [`01-brand-audit.md`](01-brand-audit.md) | Posicionamento, serviços, público-alvo, tom de voz, provas sociais | ✅ Atual |
| [`02-content-inventory.md`](02-content-inventory.md) | Inventário de ativos e mensagens-chave | ⚠️ Parcial — descreve fotografias que ainda não existem (ver `PRODUCT.md`) |
| [`03-page-strategy.md`](03-page-strategy.md) | Narrativa de conversão e arquitetura de 14 seções | ✅ Atual |

### Fase 2 — Primeira versão (superseded)

*Preservados como registro histórico. **Não descrevem a interface atual.***

| Documento | Conteúdo | Status |
|---|---|---|
| [`04-design-direction.md`](04-design-direction.md) | Direção visual da v1: verde institucional sobre fundo escuro, glassmorphism | 🗄️ Superseded por [`implementation.md`](implementation.md) |
| [`05-final-report.md`](05-final-report.md) | Relatório de entrega da v1 | 🗄️ Superseded |
| [`IMPECCABLE.md`](IMPECCABLE.md) | Padrão de qualidade da v1 (paleta, breakpoints, checklist) | 🗄️ Superseded — a paleta descrita (`#080c14`, glassmorphism) não existe mais no código. A matriz de breakpoints foi consolidada em [`development-methodology.md`](development-methodology.md) |

### Fase 3 — Redesenho (versão atual)

| Documento | Conteúdo | Status |
|---|---|---|
| [`implementation.md`](implementation.md) | Diagnóstico da v1 e direção de arte atual — conceito "Boletim de Performance". Especificação token a token e arquivo a arquivo | ✅ Atual |
| [`hero-implementation.md`](hero-implementation.md) | Redesenho da hero section — conceito "Estudo de Movimento", com referências, composição, motion e critérios de aceite | ✅ Atual |

### Fase 4 — Validação

| Documento | Conteúdo | Status |
|---|---|---|
| [`06-performance-audit.md`](06-performance-audit.md) | Auditoria de performance e acessibilidade: ambiente, metodologia, baseline, evidências, correções, antes/depois, limitações | Histórico; medições não revalidadas no HEAD |

### Manutenção do repositório

| Documento | Conteúdo |
|---|---|
| [`repository-audit.md`](repository-audit.md) | Classificação de cada arquivo do repositório e justificativa das decisões |
| [`repository-cleanup-report.md`](repository-cleanup-report.md) | Relatório da preparação para publicação: removidos, consolidados, preservados, recomendações |

---

## Por que os documentos superseded foram mantidos

Um repositório de portfólio que mostra apenas o resultado final esconde a parte mais informativa do trabalho: **o raciocínio que levou até ele**.

O documento [`implementation.md`](implementation.md) só faz sentido porque existe a v1 que ele critica — com evidência contável, não impressão. Apagar a v1 tornaria o redesenho uma decisão arbitrária em vez de uma resposta fundamentada.

Cada documento superseded está claramente marcado, então não há risco de confundi-lo com o estado atual do código.
