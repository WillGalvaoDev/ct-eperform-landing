# Metodologia de Desenvolvimento

> Registro do método anterior, cujos critérios de qualidade permanecem vigentes. A [governança de agentes](agent-governance.md) complementa responsabilidades, permissões e aceite; o [estado atual](project-state.md) distingue verificações executadas de relatos históricos. A existência dos controles descritos aqui não comprova sua execução na sessão atual.

Como este projeto foi construído, do primeiro contato com a marca até a validação final. O objetivo deste documento é duplo: registrar o método aplicado aqui e servir de referência reaproveitável em projetos futuros.

O princípio que atravessa todas as fases: **nenhuma decisão relevante existe apenas na cabeça de quem executa.** Cada fase produz um artefato escrito, versionado junto ao código.

---

## 1. Descoberta

**Pergunta:** o que este produto é, de fato, e para quem?

Antes de qualquer pixel, os fatos duráveis do produto foram levantados e confirmados com o cliente: usuários primários, posicionamento, contexto operacional (endereço, horários, canal de agendamento), compromissos de marca e restrições.

O resultado foi registrado em [`PRODUCT.md`](../PRODUCT.md), que se tornou a fonte de verdade para todas as fases seguintes.

**Prática que fez diferença:** separar *fato verificado* de *conteúdo provisório*. Endereço, telefone e parceria Wellhub são fatos confirmados. Fotografias e depoimentos são placeholder — e estão marcados como tal no documento, com instrução explícita de não apresentá-los como reais. Isso impede que material temporário seja tratado como verdade em decisões posteriores.

---

## 2. Pesquisa

**Pergunta:** o que já existe, e o que a concorrência faz?

Auditoria de marca ([`01-brand-audit.md`](01-brand-audit.md)) cobrindo posicionamento, serviços reais, público-alvo, tom de voz e provas sociais — incluindo o que **evitar** na linguagem (jargão genérico de academia).

Em paralelo, inventário de conteúdo ([`02-content-inventory.md`](02-content-inventory.md)): quais textos, imagens e mensagens existem, quais faltam.

---

## 3. UX — estratégia e arquitetura

**Pergunta:** em que ordem a informação precisa chegar para que a decisão aconteça?

Definição do objetivo de conversão único (agendamento via WhatsApp) e da narrativa que leva até ele, em [`03-page-strategy.md`](03-page-strategy.md): despertar → quebra de modelo → identificação de perfil → autoridade → estrutura → objeções → conversão.

**Regra adotada:** um único objetivo de conversão. Todo CTA da página leva ao mesmo lugar. Caminhos de conversão concorrentes diluem a decisão.

---

## 4. UI e direção visual

**Pergunta:** que mundo visual essa marca habita — e qual o lugar-comum a evitar?

Esta foi a fase mais decisiva, e o método aplicado tem três passos:

**a) Diagnosticar o incumbente com evidência.** A primeira versão foi auditada de forma contável, não impressionista: sete blocos concorrentes no primeiro viewport, o mesmo padrão de card repetido em cinco seções, tipografia que é o default de qualquer gerador de interface.

**b) Nomear e rejeitar explicitamente os lugares-comuns.** Antes de escolher, foram descartadas por escrito as três rotas óbvias da categoria (fundo escuro com verde neon, SaaS branco genérico, boutique wellness). Nomear o clichê é o que impede de cair nele por inércia.

**c) Derivar o conceito do produto, não da categoria.** O CT vende *medição*, não motivação. Daí o conceito "Boletim de Performance": a interface como instrumento técnico. Para o hero, a referência foi a fotografia estroboscópica de estudo de locomoção — que é, literalmente, a tese da marca ("A Ciência do Movimento").

Registrado em [`implementation.md`](implementation.md) e [`hero-implementation.md`](hero-implementation.md).

**Prática que fez diferença:** os documentos de direção foram escritos como **especificação executável** — token por token, arquivo por arquivo, com critérios de aceite numéricos ("total de palavras no primeiro viewport ≤ 25", "exatamente um elemento com aparência de botão"). Uma direção de arte que não vira instrução verificável não sobrevive à implementação.

---

## 5. Implementação

**Pergunta:** como manter a decisão viva no código?

- **Tokens antes de componentes.** Paleta e tipografia entram em `tailwind.config.js` primeiro; os componentes consomem tokens nomeados (`brand.ink`, `brand.signal`), não valores soltos.
- **Um componente por seção**, espelhando a arquitetura definida na fase de UX.
- **Conteúdo centralizado** em `src/data/mockData.ts`, fora dos componentes.
- **TypeScript `strict`**, com `tsc` rodando antes do build.
- **Motion em CSS**, sem biblioteca de animação — decisão tomada pelo custo de bundle.

---

## 6. Revisão

**Pergunta:** o que foi construído corresponde ao que foi especificado?

Duas camadas complementares:

- **Automática:** detector de anti-padrões de design rodando a cada edição de arquivo de UI, mais ESLint com `--max-warnings 0`.
- **Humana:** conferência do render contra os critérios de aceite do documento de direção.

**Prática que fez diferença:** tratar alerta de ferramenta como *hipótese*, não veredito. Nem todo achado é defeito. Quando o detector sinalizou a fonte Inter como "saturada", a decisão foi mantê-la — com justificativa registrada (Inter atua só como texto de corpo; a identidade é carregada por Archivo e JetBrains Mono) e a exceção documentada em `.impeccable/config.json`, versionado. Falso positivo se classifica e se registra; não se silencia sem rastro.

---

## 7. Validação

**Pergunta:** funciona de verdade, medido, em condições realistas?

O ciclo aplicado em [`06-performance-audit.md`](06-performance-audit.md):

1. **Baseline antes de qualquer edição.** Sem número de partida não existe evidência de melhoria.
2. **Build de produção, nunca o dev server.** O dev server não representa o artefato entregue.
3. **Mediana de no mínimo 3 execuções.** Execução única sofre variação relevante — aqui o LCP oscilou de 2.255 ms a 3.461 ms no mesmo build, por latência de CDN externo.
4. **Inspeção no navegador real**, além do código-fonte.
5. **Correção por ordem de gargalo**, com re-medição após cada ciclo.
6. **Distinção explícita entre dado de laboratório e dado de campo.** Sem RUM disponível, o INP não foi reportado — em vez de estimado.

**O achado que justifica o passo 4:** duas classes Tailwind inexistentes (`opacity-12`, `opacity-6`) faziam camadas do hero renderizarem em opacidade total sob `mix-blend-screen`, estourando a imagem no desktop. O JSX estava sintaticamente correto e o mobile não era afetado. Nenhuma revisão de código-fonte encontraria isso.

### Matriz de breakpoints validada

| Breakpoint | Dispositivo alvo | Regra de layout |
|---|---|---|
| 360 px | Android pequeno | Coluna única, alvos de toque ≥ 44 px, CTA flutuante ativo |
| 390 px | iPhone 12–15 | Escala tipográfica otimizada, sem scroll horizontal |
| 768 px | Tablet vertical | Grid de 2 colunas, navegação compacta |
| 1024 px | Laptop | Grid de 3–4 colunas, header fixo |
| 1440 px | Desktop amplo | Container máximo de 1280 px, respiro vertical generoso |

### Checklist de verificação por ciclo

- [ ] `npm run typecheck` sem erros
- [ ] `npm run lint -- --max-warnings 0` sem erros
- [ ] `npm run build` bem-sucedido
- [ ] Zero erros de console e zero requests falhados
- [ ] Sem regressão visual nos cinco breakpoints
- [ ] Core Web Vitals dentro das metas, medidos no build de produção

---

## Resumo do método

| Fase | Pergunta central | Artefato |
|---|---|---|
| Descoberta | O que é este produto? | `PRODUCT.md` |
| Pesquisa | O que já existe? | `01-brand-audit.md`, `02-content-inventory.md` |
| UX | Em que ordem a informação chega? | `03-page-strategy.md` |
| UI / Direção | Que mundo visual, e qual clichê evitar? | `implementation.md`, `hero-implementation.md` |
| Implementação | Como manter a decisão no código? | `src/`, `tailwind.config.js` |
| Revisão | Corresponde ao especificado? | Detector + ESLint + conferência |
| Validação | Funciona, medido? | `06-performance-audit.md` |

**Três regras que valem para qualquer projeto:**

1. Decisão sem documento é decisão perdida na próxima iteração.
2. Otimização sem baseline é opinião.
3. Alerta de ferramenta é hipótese; o julgamento continua sendo humano — mas a conclusão precisa ficar registrada.
