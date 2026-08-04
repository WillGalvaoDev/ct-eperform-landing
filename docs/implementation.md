# 06. Plano de Implementação — Redesenho Visual CT E Perform

> Documento de instrução, não de código. Nenhuma linha foi implementada a partir daqui — este arquivo existe para guiar quem for refatorar `src/`. Lido em conjunto com `docs/01` a `05` e com `PRODUCT.md`.

---

## 0. Objetivo deste documento

A landing page atual tecnicamente funciona, mas não representa o CT E Perform: ela lê como "mais um template de academia gerado por IA" — exatamente o problema relatado. Este documento tem duas partes:

1. **Diagnóstico + Direção Criativa** (visão de diretor de arte): por que a página atual é genérica, e qual mundo visual ela deveria assumir.
2. **Instruções Técnicas** (visão de tech lead): o que mudar, arquivo por arquivo, com especificidade suficiente para implementar sem ambiguidade.

---

## 1. Diagnóstico — por que a página parece genérica (e, em parte, quebrada)

### 1.1 Existem hoje DOIS sistemas visuais coexistindo, um deles quebrado

O projeto foi migrado de um conceito escuro "glow neon" (descrito em `docs/04-design-direction.md` e `IMPECCABLE.md`) para um conceito claro "editorial" (o que está em `tailwind.config.js` e `src/index.css` hoje), mas a migração não foi concluída em todos os arquivos:

- **`src/components/Hero.tsx`** e **`src/components/SocialProofLocation.tsx`** ainda usam classes do sistema antigo que **não existem mais** no `tailwind.config.js` atual: `text-brand-electric`, `bg-brand-electric`, `text-gradient-emerald`, `glass-panel`, `shadow-glow-electric`, `shadow-glow-emerald`. Essas classes não geram nenhum CSS — o resultado visual é texto sem cor, badges sem fundo, botões sem o glow pretendido. **A primeira seção que o visitante vê (Hero) está parcialmente quebrada.**
- Todas as demais 10 seções (`Header`, `BrandPositioning`, `TargetAudience`, `Methodology`, `Services`, `Technology`, `FacilityGallery`, `Team`, `FAQ`, `CTASection`, `Footer`) já usam o sistema "editorial claro" (`slate-900`, `emerald-700`, `white`, `bg-brand-page`) de forma consistente e funcional.

Isso por si só já produz a sensação de "feito por IA sem revisão": duas identidades diferentes coladas na mesma página, uma delas visivelmente com defeito.

### 1.2 A fórmula que sobrou é o template-padrão de qualquer landing Tailwind de fitness

Mesmo ignorando o Hero quebrado, o sistema "editorial claro" que domina o resto da página é a composição mais comum e menos distintiva possível para esta categoria:

- Card branco arredondado (`rounded-2xl bg-white border border-slate-200/80 shadow-subtle`) repetido de forma quase idêntica em `TargetAudience`, `Methodology`, `Services`, `FacilityGallery`, `FAQ`.
- Ícone dentro de quadrado escuro arredondado (`bg-slate-900 text-emerald-400`) repetido em `TargetAudience`, `FacilityGallery` (amenities).
- Rótulo "eyebrow" idêntico em toda seção: `text-xs font-mono text-emerald-800 uppercase tracking-widest font-bold`.
- Título em `text-slate-900` + palavra de destaque em `text-emerald-700`, sempre na mesma posição da frase, em praticamente todas as seções.
- Ritmo vertical idêntico (`py-24 lg:py-32`) sem variação de densidade do início ao fim.

Isso é reconhecível como "template de SaaS/fitness" porque é. Não há nenhum elemento que só poderia pertencer ao CT E Perform.

### 1.3 A tipografia é a escolha-padrão de IA, não uma decisão de marca

`Outfit` (display) e `Plus Jakarta Sans` (corpo) — a combinação atual — é exatamente o par de fontes que qualquer gerador de interface tende a escolher por padrão quando não há uma razão específica de marca. Nada nelas comunica "laboratório de biomecânica" ou "alta performance esportiva"; comunicam "landing page genérica de 2023".

### 1.4 Paleta sem hierarquia de compromisso

`emerald-700` é usado ao mesmo tempo como cor de texto, ícone, borda, botão e destaque — em toda seção, na mesma intensidade. Não há um "momento de cor" mais forte que os outros; o verde vira papel de parede em vez de assinatura.

### 1.5 Movimento genérico

`transition-all duration-300` em hover está espalhado em quase todo elemento clicável, sem nenhum movimento assinatura que pertença à marca (nada relacionado a cronometragem, aceleração, ou medição — que são literalmente o produto vendido).

### 1.6 Fora de escopo deste redesenho (não inventar)

Conforme já registrado em `PRODUCT.md`:
- Toda a fotografia atual é stock (Unsplash) genérico, não fotos reais do CT E Perform.
- Os 3 depoimentos em `src/data/mockData.ts` são texto placeholder, exibidos sob o rótulo "PROVA SOCIAL REAL".

Este redesenho **não deve tentar disfarçar isso como se fosse conteúdo real**, nem inventar mais depoimentos/fotos. As instruções abaixo tratam a fotografia apenas com um tratamento visual de coesão (seção 2.6) — isso não resolve a lacuna de autenticidade, só evita que o placeholder pareça um banco de imagens aleatório enquanto o conteúdo real não chega.

---

## 2. Direção Criativa — Diretor de Arte

### 2.1 Rotas rejeitadas (para não repetir o erro)

Nomeando os lugares-comuns para mantê-los fora da decisão:

- **"Academia neon"** — fundo quase-preto + verde elétrico brilhante + glassmorphism (o que já existe, quebrado, no `Hero.tsx`/`SocialProofLocation.tsx` de hoje). É literalmente o padrão mais clichê de interface gerada por IA (fundo escuro + um acento neon com glow). Rejeitado.
- **"SaaS branco genérico"** — cards brancos arredondados + sombra suave + slate-900/emerald-700 (o que domina o resto da página hoje). Indistinguível de qualquer template de landing page de academia. Rejeitado como direção final.
- **"Boutique wellness"** — creme, rosa-claro, cantos muito arredondados, tom "spa". Contradiz o próprio diferencial da marca (rigor técnico, não conforto). Rejeitado.

### 2.2 Direção escolhida: "Boletim de Performance" (Ficha Técnica de Laboratório)

**Tese:** o CT E Perform não vende motivação, vende medição, precisão e exclusividade. A interface deve se comportar como um instrumento técnico — um boletim de avaliação biomecânica, uma prancheta de campo de futebol, um placar de pista de atletismo — nunca como uma vitrine "inspiradora" de academia.

O vocabulário visual vem de três mundos reais que o público-alvo (atletas, treinadores, fisioterapeutas) já reconhece de cor:
1. **Relatório de avaliação biomecânica / laboratório de força** — grade técnica, curvas de força ao longo do tempo, marcações de amplitude, números tabulares.
2. **Placar e cronometragem de pista/campo** — numerais grandes, tabulares, estilo scoreboard, usados para o que realmente importa (horário, contagem, resultado).
3. **Ficha técnica de equipamento esportivo** (o tipo de página que uma marca de chuteiras usa para especificar um produto) — grid assimétrico, chamadas numeradas, linhas finas de régua técnica.

Isso é deliberadamente **minimalista** (sem decoração, sem gradientes decorativos, sem ícones fofos) e **assertivo** (contraste alto, números grandes, silêncio visual ao redor do que importa).

### 2.3 Paleta — estratégia "Committed" (uma cor domina 30-60% da superfície)

Não é uma paleta pastel (SaaS) nem neon-com-glow (o Hero quebrado atual). Três papéis, sem mais:

- **Tinta (`ink`)** — quase-preto com fundo verde, não azul: algo como `#0A130F`. É a cor dominante nas zonas de alto compromisso (Hero, CTA final, bloco de citação do Team, Footer). Diferente do atual `#080C14`/`#0B1320` (preto-azulado "tech genérico"), o verde-preto remete a "turf à noite" e "filme de laboratório", não a dashboard de startup.
- **Papel (`paper`)** — branco frio e levemente acinzentado, ex. `#F3F4EF`, não o creme quente atual (`#FAF9F5`). Um fundo creme/quente é o outro clichê que a Impeccable calibra contra ("fundo creme + serifada" para categorias "aconchegantes") — aqui o registro é clínico, não editorial-aconchegante.
- **Sinal (`signal`)** — um verde-limão saturado e chapado (sem glow, sem blur), ex. `#C6FF3D`, usado **apenas** para: status "ao vivo" (agendamento aberto), o número mais importante de cada seção, e o preenchimento do CTA primário. Nunca como decoração ambiente.
- O emerald institucional atual (`#059669`) é um compromisso de marca real e confirmado — não é descartado, mas rebaixado de "cor de tudo" para um papel estrutural (bordas, ícones secundários, links).

Regra de disciplina: se mais de ~15% dos elementos de uma seção usam o `signal`, a hierarquia falhou — ele deve continuar sendo raro o suficiente para funcionar como um LED, não como papel de parede.

### 2.4 Tipografia — sair de Outfit/Plus Jakarta Sans com motivo

Essas duas fontes são citadas explicitamente pela Impeccable como escolhas-padrão que sinalizam "parei de procurar" — e é visível no resultado atual. Diretriz:

- **Display/títulos:** uma grotesca condensada ou expandida, com numerais fortes, no registro de placar/cronômetro — candidatas a avaliar (licença Google Fonts): `Archivo Expanded`, `Big Shoulders Display`, `Fjalla One`. O tech lead escolhe uma após checar peso disponível para títulos grandes (extrabold/black).
- **Corpo de texto:** uma grotesca simples e legível, sem personalidade decorativa — `Inter` (como texto corrido, não como display) ou `IBM Plex Sans`.
- **Dados/mono:** manter `JetBrains Mono`. Esta é a única fonte do sistema atual que **deve permanecer**, porque não é um clichê aqui — é a voz de "leitura de instrumento", e o produto real é medição (horários, ângulos, cargas, endereço, telefone). Todo número que representa um fato mensurável (horário, número de etapa, distância, avaliação) usa mono tabular.

### 2.5 Elementos de assinatura (o que só esta marca deveria ter)

- **Substrato de grade técnica:** linhas finas tipo papel milimetrado usadas como estrutura (não decoração) em fundos de zonas de alto compromisso — reforça "isto foi medido".
- **Motivo de curva de força:** um traço SVG estilizado (curva de aceleração/força ao longo do tempo) usado como elemento gráfico recorrente entre seções, substituindo os atuais blobs de gradiente/blur (`bg-emerald-600/10 rounded-full blur-3xl`).
- **Marcas de registro (crosshair):** pequenas marcas técnicas nos cantos de fotos e do card mais importante de cada seção — como marcas de calibração de câmera — reforçando "instrumento", não "cartão de produto".
- **Numerais como protagonistas:** os números que já existem no conteúdo (as 4 etapas da metodologia, o horário 06h-12h/17h-20h, os ratings, o "01" da avaliação) ganham tratamento de placar — grandes, tabulares, únicos na página onde aparecem, em vez de pequenos e decorativos como hoje.

### 2.6 Fotografia (enquanto o conteúdo real não chega)

Aplicar a toda imagem (mesmo o stock atual) um tratamento uniforme: duotone entre `ink` e `paper` (dessaturação + mapeamento de dois tons), moldura com marca de registro nos cantos. Isso cria coesão de sistema mesmo com fotos temporárias — mas **não resolve** a lacuna de autenticidade registrada em `PRODUCT.md`; é só o motivo pelo qual o stock não deveria ficar com a cor original de banco de imagens.

### 2.7 Movimento

Um único vocabulário de movimento, não hovers soltos por toda parte:
- Números que "contam" ou "correm" como um cronômetro/placar ao entrar na tela (etapas da metodologia, horário, avaliação).
- Uma única transição de entrada de seção (wipe/reveal medido), não fade-in independente por card.
- Preservar `prefers-reduced-motion` (já tratado em `src/index.css`) e os `focus-visible`/`aria-*` existentes — isso já está correto e não deve regredir.

### 2.8 O que preservar do sistema atual

- Toda a informação e hierarquia de seções validada em `docs/03-page-strategy.md` (ordem das 14 seções) — não reordenar sem motivo novo.
- Todo o conteúdo real de `CLIENT_INFO` (endereço, telefone, WhatsApp, horários, Wellhub) — inalterado.
- O padrão de CTA que sempre leva ao WhatsApp — inalterado em comportamento, só em tratamento visual.
- Os padrões de acessibilidade já implementados (`aria-expanded`, `aria-label`, foco visível, alvos de toque `min-h-[44px]`, semântica HTML5) — preservar e estender ao novo sistema, nunca remover.

---

## 3. Instruções Técnicas — Tech Lead

Ordem de leitura: fundação de tokens primeiro, depois seção por seção na ordem de `App.tsx`.

### 3.1 Fundação — `tailwind.config.js`

- Remover as chaves de cor que hoje não cobrem o sistema (`dark`, `navy`, `surface`, `card`, `light` podem ser redefinidas) e declarar explicitamente os três papéis novos: `ink`, `paper`, `signal`, mantendo `emerald` (institucional) como cor estrutural secundária.
- Remover `boxShadow.dark-glow` e qualquer sombra com "glow" — o novo sistema não usa brilho difuso.
- Remover `backgroundImage.radial-gradient` e `backgroundImage.grid-pattern` no formato atual (blob radial + grid quase invisível) e substituir por um token de "grade técnica" com contraste suficiente para ser um elemento estrutural visível, não um ruído de fundo a 3% de opacidade.
- Trocar `fontFamily.display` (hoje `Outfit`) pela grotesca condensada/expandida escolhida em 2.4; trocar `fontFamily.sans` (hoje `Plus Jakarta Sans`) pela grotesca de corpo escolhida; manter `fontFamily.mono` (`JetBrains Mono`).

### 3.2 `src/index.css`

- Remover `.glass-header-dark` se não for mais usado no novo header (ver 3.4), e remover `.editorial-card`/`.editorial-divider` se o novo grid substituir esse vocabulário — confirmar uso antes de apagar.
- Adicionar a classe utilitária de substrato de grade técnica (o "papel milimetrado") como elemento reutilizável para as zonas de alto compromisso.
- Adicionar a classe utilitária de marca de registro (crosshair) para cantos de imagem/card.
- Substituir `@keyframes pulse-emerald` por uma animação de "tick" de cronômetro para o status "Agendamento Aberto", mantendo o bloqueio por `prefers-reduced-motion` já existente.
- Garantir `font-variant-numeric: tabular-nums` em qualquer elemento que exiba números-placar (horário, contagem, etapas).

### 3.3 `index.html`

- Atualizar o link do Google Fonts para as famílias escolhidas em 2.4 (remover `Outfit` e `Plus Jakarta Sans`, manter `JetBrains Mono`, adicionar as novas famílias com os pesos necessários para títulos extrabold/black).
- Revisar `meta name="theme-color"` (se adicionado) para refletir a cor `ink`.

### 3.4 `Header.tsx`

- Remover o logotipo em quadrado `bg-slate-900` arredondado (mesmo tratamento genérico usado em outras seções) — o mark do "E" deve ganhar um tratamento próprio, coerente com a assinatura de placar/mono (ex.: numeral/letra tratada como um dado tabular, não um ícone decorativo).
- O estado "scrolled" hoje usa `glass-header` (blur sobre fundo claro); avaliar troca por um fundo `ink` sólido ou quase-sólido (sem blur) para reforçar o registro "instrumento" em vez de "app translúcido".
- Links de navegação: considerar tratamento de "aba de dado" (rótulos mono, uppercase, com um separador tipo régua) em vez de texto simples com hover de cor.

### 3.5 `Hero.tsx` — prioridade máxima (hoje quebrado)

- Corrigir primeiro os bugs: nenhuma classe referenciando tokens inexistentes (`brand-electric`, `glass-panel`, `shadow-glow-*`, `text-gradient-emerald`) deve sobrar — todas substituídas pelos tokens novos de 3.1.
- Badge de status "Agendamento Aberto": trocar o glow por um indicador `signal` chapado com o "tick" de 3.2.
- Título: aplicar a nova grotesca de display; a palavra de destaque usa `signal` (chapado), não gradiente de texto.
- Bullets de destaque (4 itens): considerar reformatá-los como uma pequena "ficha técnica" (rótulo + valor mono) em vez de lista com ícone de check repetido.
- Cartão de imagem à direita: aplicar moldura com marca de registro (2.5) e duotone (2.6); o badge "Wellhub Gold" e o overlay inferior perdem o `glass-panel` indefinido e passam a usar um painel `ink` sólido real.
- CTA primário: preenchimento `signal` chapado, sem `shadow-glow`.

### 3.6 `BrandPositioning.tsx`

- A comparação "modelo comercial vs. CT E Perform" já é a peça mais forte da página em termos de conteúdo (contraste direto). Reforçar isso como uma **ficha técnica comparativa de duas colunas** (rótulo/dado, régua fina entre linhas) em vez de "card claro vs. card escuro arredondado" — o formato atual já é bom, só precisa perder o arredondamento genérico (`rounded-2xl`/`rounded-3xl`) em favor de cantos retos ou levemente chanfrados, coerentes com o registro técnico.

### 3.7 `TargetAudience.tsx`

- Substituir os 4 tiles idênticos (ícone em quadrado escuro + card branco arredondado — o mesmo padrão usado em `FacilityGallery`) por um layout de "escalação" (roster): lista numerada/tabular, cada perfil como uma linha de dado com régua fina, não um card isolado.

### 3.8 `Methodology.tsx`

- Já tem a base certa (números "01"-"04"). Ampliar a escala desses numerais para tratamento de placar (grande, mono, tabular, cor `signal` quando em foco), reduzindo o peso do card ao redor (menos sombra, mais régua).

### 3.9 `Services.tsx`

- Grid de cards de serviço: manter a estrutura funcional (grid + modal acessível), mas aplicar o tratamento de foto (2.6) nas thumbnails e substituir o badge colorido (`bg-emerald-700` pill) por uma etiqueta técnica (mono, contorno, sem preenchimento chapado colorido repetido 5 vezes).
- Modal: preservar todo o comportamento de acessibilidade (`role="dialog"`, `aria-modal`, `autoFocus`, fechar com Escape) — mudar apenas tratamento visual de cantos/sombra/tipografia.

### 3.10 `Technology.tsx`

- Os 4 blocos de "tech features" hoje são cards `bg-slate-50` idênticos ao padrão repetido em outras seções — reformatar como uma lista de especificações (rótulo mono + descrição), reservando o card/sombra apenas para a imagem à direita.

### 3.11 `FacilityGallery.tsx`

- Fotos: aplicar duotone + marca de registro (2.6).
- Bloco de "amenities" (4 itens com ícone em quadrado `bg-slate-900`): mesmo problema de repetição de padrão de `TargetAudience`; reformatar como uma linha de ícones simples sem o quadrado escuro repetido, ou integrá-los como rodapé mono da própria galeria.

### 3.12 `Team.tsx`

- Retrato do coach: moldura com marca de registro; remover o overlay de gradiente escuro genérico (`from-slate-950/80`) em favor de um tratamento de legenda mono fixa (como uma etiqueta de ficha, não uma legenda de app).
- Bloco de citação: já usa borda lateral (`border-l-4 border-emerald-600`) — manter a ideia, mas alinhar cor/tipografia ao novo sistema (mono para a atribuição, grotesca de corpo para a citação).

### 3.13 `SocialProofLocation.tsx` — segundo arquivo quebrado

- Mesma correção de bugs do Hero: remover todas as classes de tokens inexistentes.
- Cards de depoimento: reformatar fora do padrão "card branco arredondado" repetido; ao redesenhar, **não alterar o conteúdo dos textos nem implicar que são reais** — eles continuam marcados como placeholder em `PRODUCT.md` até serem substituídos por depoimentos verdadeiros.
- Selo Wellhub Gold: manter o asset real (`wellhub-gold-badge.svg`), sem alterar seu conteúdo; ajustar apenas o container ao redor.
- Mapa (iframe do Google Maps): manter funcionalidade e `title`; aplicar moldura coerente (marca de registro) em vez do tratamento `grayscale`/`opacity` atual isolado.

### 3.14 `FAQ.tsx`

- Trocar o acordeão de blocos `rounded-2xl bg-slate-50` por linhas com régua fina entre perguntas (registro de "lista de especificações"), mantendo toda a lógica de `aria-expanded`/`aria-controls` intacta.

### 3.15 `CTASection.tsx`

- É a seção que já mais se aproxima do tom certo (fundo escuro, mono, mensagem direta). Trocar o glow de fundo (`bg-gradient-to-r from-emerald-950/40 ...`) pelo motivo de curva de força (2.5) e o botão `emerald-600` por preenchimento `signal`.

### 3.16 `Footer.tsx`

- Já é escuro e funcional; apenas realinhar tokens de cor (`slate-950`/`emerald-*`) para `ink`/`emerald` estrutural/`signal` (uso mínimo, só em algum destaque pontual).

### 3.17 `QuickWhatsAppFloat.tsx`

- Alinhar cor do botão ao novo `signal`/`emerald` estrutural; sem mudança estrutural.

---

## 4. Ordem de execução sugerida

1. **Fundação de tokens** — `tailwind.config.js`, `src/index.css`, fontes em `index.html`. Nada abaixo funciona sem isso.
2. **Corrigir os dois arquivos quebrados** — `Hero.tsx` e `SocialProofLocation.tsx` (bug + nova direção ao mesmo tempo, já que ambos precisam ser reescritos de qualquer forma).
3. **Seções institucionais** — `BrandPositioning`, `TargetAudience`, `Methodology`, `Technology` (aplicar nova gramática de layout/tipografia).
4. **Seções com imagem** — `Services`, `FacilityGallery`, `Team` (tratamento de foto + moldura).
5. **Fechamento** — `Header`, `FAQ`, `CTASection`, `Footer`, `QuickWhatsAppFloat`.
6. **QA final**: rodar o detector mecânico da Impeccable (`node .claude/skills/impeccable/scripts/detect.mjs --json`) nos arquivos alterados; validar nos breakpoints já documentados em `IMPECCABLE.md` (360/390/768/1024/1440); checar contraste do novo `signal` sobre `paper` e sobre `ink`; validar `prefers-reduced-motion`.

---

## 5. Não fazer

- Não inventar fotos ou depoimentos reais — tratar apenas visualmente (duotone/moldura) o que já existe como placeholder.
- Não reordenar a arquitetura de seções sem motivo novo — a estrutura de 14 blocos já foi validada estrategicamente em `docs/03`.
- Não remover nenhum padrão de acessibilidade já implementado; estendê-los ao novo sistema.
- Não alterar dados reais em `CLIENT_INFO` (endereço, telefone, horários, Wellhub) — são fatos confirmados, não decisão de design.
