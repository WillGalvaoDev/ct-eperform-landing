# CT E Perform — Revisão exclusivamente textual

## Escopo obrigatório

Substituir somente os textos indicados abaixo. Preservar App.tsx, ordem das seções, quantidade de elementos, cards, ícones, imagens, links, animações, classes CSS, tipografia, spans de destaque e comportamento dos componentes. Não criar novos campos ou seções. Os títulos abaixo usam `|` para indicar a separação entre o texto normal e o span de destaque já existente; não renderizar o separador. Manter os demais textos e dados não indicados.

A revisão se baseia no código público da branch main, consultado em 28/11/2026. A página publicada não forneceu texto renderizado ao leitor web; não foi possível verificar a equivalência exata do deploy nem o encaixe visual. Validar no navegador após as substituições, encurtando textos se necessário, sem alterar estilos.

## 1. Hero — Hero.tsx

- H1: manter A CIÊNCIA / DO MOVIMENTO, inclusive os spans atuais.
- Linha de apoio: FORÇA, CONDICIONAMENTO E PREPARAÇÃO ESPORTIVA
- CTA: manter AGENDAR AVALIAÇÃO.
- Régua inferior: manter os dados operacionais.

## 2. Barra técnica — HeroSpecBar.tsx

Manter quatro itens, na mesma ordem:

| Label | Valor |
|---|---|
| ATENDIMENTO | Horários Reservados |
| AVALIAÇÃO | Análise Biomecânica |
| RESPONSÁVEL | Eduardo Junior |
| PARCERIA | Wellhub Gold |

## 3. Posicionamento — BrandPositioning.tsx

- Sobretítulo: MODELO DE ATENDIMENTO
- H2: Além da academia convencional. | Um centro de treinamento.
- Apoio: Horários reservados e grupos reduzidos permitem que o treinador acompanhe de perto a execução dos exercícios e os ajustes necessários em cada sessão.

### Coluna convencional (manter cinco linhas)
- Rótulo: ACADEMIA CONVENCIONAL
- Selo: TREINO AUTÔNOMO
- H3: Rotina de treino com maior autonomia do aluno
- Possibilidade de espera por equipamentos nos horários de pico
- Rotinas de exercícios frequentemente padronizadas
- Orientação compartilhada entre vários praticantes
- Frequência de reavaliação variável
- Organização do treino a cargo do próprio aluno

### Coluna CT (manter cinco linhas)
- Rótulo: CT E PERFORM
- Selo: TREINO ORIENTADO
- H3: Sessões planejadas e acompanhadas
- Vagas organizadas por horário de atendimento
- Avaliação física antes da definição do programa
- Exercícios selecionados conforme a necessidade do aluno
- Orientação presencial sobre técnica e execução
- Ajustes de acordo com a resposta ao treinamento

Evitar generalizações depreciativas sobre concorrentes. A comparação descreve diferenças de modelo, não afirma que toda academia convencional opera da mesma forma.

## 4. Público-alvo — TargetAudience.tsx

- Sobretítulo: PERFIS DE ATENDIMENTO
- H2: Para quem é o | CT E Perform?
- Apoio: Da preparação para competições à retomada da atividade física, atendemos pessoas em diferentes estágios de treinamento.

| Item | Tag | Título | Subtítulo | Descrição |
|---|---|---|---|---|
| 01 | PREPARAÇÃO ESPORTIVA | Atletas e esportistas | Futebol, lutas e corrida | Para quem precisa desenvolver capacidades físicas exigidas pela sua modalidade e se preparar para treinos e competições. |
| 02 | APTIDÃO FÍSICA | Adultos ativos | Saúde, força e composição corporal | Para quem deseja ganhar força, melhorar o condicionamento ou retomar uma rotina regular de exercícios. |
| 03 | RETORNO AO TREINO | Pós-reabilitação | Joelho, coluna, ombro e tornozelo | Para quem recebeu liberação profissional após uma lesão e precisa retomar os exercícios de forma gradual. |
| 04 | BENEFÍCIO CORPORATIVO | Alunos Wellhub Gold+ | Acesso pelo Wellhub | Para beneficiários que desejam utilizar seu plano no CT. Consulte a elegibilidade e os horários disponíveis. |

Manter os quatro CTAs atuais.

## 5. Metodologia — Methodology.tsx e PILLARS em mockData.ts

- Sobretítulo: ETAPAS DO TREINAMENTO
- H2: Da avaliação à | evolução física
- Apoio: O programa segue quatro etapas que orientam a escolha dos exercícios, a progressão e os períodos de recuperação.

| Etapa | title | subtitle | description |
|---|---|---|---|
| 01 | Avaliação inicial | Ponto de partida | Identificamos capacidades físicas, limitações de movimento e necessidades relacionadas ao objetivo do aluno. |
| 02 | Planejamento | Organização dos estímulos | Definimos exercícios, frequência e progressão considerando a rotina e o nível de preparo atual. |
| 03 | Execução do treino | Técnica e progressão | Orientamos os movimentos e ajustamos cargas, repetições e intervalos conforme a resposta do aluno. |
| 04 | Recuperação | Continuidade do programa | Equilibramos esforço e descanso e incorporamos exercícios de mobilidade conforme a necessidade. |

Preservar numeração, ícones e rótulos de etapa.

## 6. Serviços — Services.tsx e SERVICES em mockData.ts

- Sobretítulo: MODALIDADES DE TREINO
- H2: Programas de | preparação física
- Apoio: Conheça as modalidades e as capacidades trabalhadas em cada programa.

Manter os cinco cards e seus respectivos modais. Cada bloco abaixo corresponde aos campos já existentes. Benefícios são objetivos ou conteúdos do programa, não garantias de resultado.

### strength-conditioning
- title: Treinamento de Força e Condicionamento
- category: Força e potência
- badge: Força muscular
- shortDescription: Desenvolvimento de força, potência e resistência muscular para a prática esportiva e as atividades do dia a dia.
- fullDescription: O programa combina exercícios resistidos e movimentos multiarticulares, com progressão de carga e estímulos adequados ao objetivo físico de cada praticante.
- benefits (quatro):
  - Desenvolvimento de força e massa muscular
  - Exercícios de potência e estabilidade
  - Progressão de cargas e repetições
  - Aprimoramento da técnica de levantamento
- targetAudience: Adultos que buscam força e composição corporal e atletas que precisam desenvolver sua capacidade muscular.

### football-functional
- title: Futebol Funcional e Preparação Esportiva
- category: Preparação para o jogo
- badge: Futebol
- shortDescription: Exercícios voltados à aceleração, frenagem, mudança de direção e resistência aos esforços repetidos do futebol.
- fullDescription: O programa trabalha as demandas físicas das partidas, combinando exercícios de força com movimentos de campo, deslocamentos curtos e estímulos de velocidade.
- benefits (quatro):
  - Treino de arrancadas e desacelerações
  - Fortalecimento de adutores e musculatura posterior da coxa
  - Exercícios de equilíbrio e controle nas mudanças de direção
  - Atividades em pista sintética com bola e resistência
- targetAudience: Praticantes amadores e atletas de futebol, society e futsal.

### functional-conditioning
- title: Condicionamento Funcional
- category: Resistência e mobilidade
- shortDescription: Exercícios para desenvolver capacidade cardiorrespiratória, coordenação e mobilidade.
- fullDescription: Sessões que combinam exercícios com peso corporal, kettlebells, ergômetros e movimentos funcionais para ampliar a capacidade de sustentar esforços físicos.
- benefits (quatro):
  - Desenvolvimento da resistência aeróbica
  - Exercícios de mobilidade de quadril e coluna torácica
  - Trabalho de coordenação e equilíbrio
  - Intensidade ajustada ao nível de condicionamento
- targetAudience: Pessoas que buscam mais disposição, mobilidade e condicionamento geral.

### biomechanics-assessment
- title: Avaliação Biomecânica e Análise de Movimento
- category: Avaliação física
- badge: Avaliação inicial
- shortDescription: Observação dos padrões de movimento, mobilidade articular e diferenças funcionais entre os lados do corpo.
- fullDescription: A avaliação reúne informações sobre a execução dos movimentos e o perfil físico do aluno para orientar a seleção de exercícios e estabelecer referências para comparações futuras.
- benefits (quatro):
  - Observação de limitações de movimento
  - Avaliação da amplitude articular
  - Registro de referências para o planejamento
  - Comparação do desempenho em reavaliações
- targetAudience: Novos alunos e atletas que desejam conhecer suas condições físicas de partida.

### injury-prevention-rehab
- title: Retorno ao Treino e Prevenção de Lesões
- category: Função musculoesquelética
- shortDescription: Fortalecimento e retomada progressiva dos exercícios após a alta ou liberação do profissional de saúde.
- fullDescription: O programa auxilia na recuperação da capacidade física para voltar a treinar, respeitando as orientações clínicas e as limitações individuais. Não substitui fisioterapia ou tratamento médico.
- benefits (quatro):
  - Progressão gradual do esforço
  - Fortalecimento muscular direcionado
  - Exercícios de estabilidade e controle motor
  - Adaptação de movimentos às limitações existentes
- targetAudience: Pessoas liberadas para retomar o exercício após uma lesão ou tratamento fisioterapêutico.

Manter ausência de badge nos cards que não possuem esse campo. Não alterar IDs, imagens ou botões de abertura dos modais.

## 7. Tecnologia — Technology.tsx

- Sobretítulo: PARÂMETROS DE AVALIAÇÃO
- H2: O que acompanha | sua evolução
- Apoio: A observação de variáveis físicas permite comparar o desempenho ao longo do programa e orientar os ajustes do treino.

| Código existente | Título | Descrição |
|---|---|---|
| SPEC-01 | Volume e intensidade | Cargas, repetições e intervalos ajudam a acompanhar a demanda de cada sessão. |
| SPEC-02 | Amplitude de movimento | Observamos a mobilidade necessária para movimentos como agachamentos, corridas e saltos. |
| SPEC-03 | Padrões de execução | Analisamos o controle corporal durante a realização dos exercícios. |
| SPEC-04 | Diferenças entre os lados | Observamos assimetrias funcionais que podem orientar a seleção de exercícios. |

Sobre a imagem, manter os quatro campos existentes:
- Selo superior: ANÁLISE / 04
- Rótulo inferior: REFERÊNCIA INICIAL
- Título inferior: Análise de movimento
- Descrição inferior: Registro das condições físicas de partida.

Não mencionar sensores, softwares ou instrumentos de medição não confirmados.

## 8. Estrutura — FacilityGallery.tsx

- Sobretítulo: AMBIENTES E EQUIPAMENTOS
- H2: Conheça nossa | estrutura de treino
- Apoio: Áreas destinadas ao trabalho de força, deslocamentos esportivos e mobilidade.

| Card | Categoria | Título | Descrição |
|---|---|---|---|
| 1 | ÁREA FUNCIONAL | Pista sintética | Espaço para arrancadas, deslocamentos curtos, exercícios com bola e trenó de carga. |
| 2 | ÁREA DE FORÇA | Pesos livres e racks | Racks, barras, anilhas e halteres para exercícios resistidos. |
| 3 | ÁREA DE RECUPERAÇÃO | Mobilidade e recuperação | Espaço para exercícios de mobilidade e liberação miofascial. |

Comodidades existentes, mesma ordem: Vestiários com chuveiro quente; Armários individuais; Wi-Fi; Estacionamento na região.

Confirmar comodidades, equipamentos e disponibilidade com o responsável antes da publicação definitiva. Não adicionar nem remover cards.

## 9. Equipe — Team.tsx e TEAM em mockData.ts

- Selo superior da foto: RESPONSÁVEL TÉCNICO (confirmar atribuição antes da publicação; não inventar número CREF).
- Rótulo inferior da foto: FUNDADOR
- Nome: manter Eduardo Junior.
- Descrição inferior da foto: Coordenador do treinamento
- Sobretítulo: EQUIPE
- H2: Quem conduz | seu treinamento
- bio: Eduardo Junior fundou o CT E Perform e coordena as avaliações físicas, o planejamento dos programas e a orientação dos treinos. Sua atuação reúne preparação esportiva, treinamento de força e análise de movimento.
- Rótulo das especialidades: ÁREAS DE ATUAÇÃO
- specialties: Biomecânica aplicada; Preparação física esportiva; Força e potência; Futebol funcional.
- role: Fundador e treinador (se exibido).
- Manter botões existentes. Não acrescentar formação, registro ou credenciais sem confirmação.

## 10. Wellhub, depoimentos e localização — SocialProofLocation.tsx

### Banner Wellhub
- Selo: PARCERIA WELLHUB
- H3: Treine com seu | Wellhub (Gympass)
- Parágrafo: O CT aceita o plano Gold. Consulte sua elegibilidade no aplicativo e combine seu horário pelo WhatsApp.
- CTA: Agendar pelo WhatsApp

### Depoimentos
- Sobretítulo: EXPERIÊNCIA DOS ALUNOS
- H2: Relatos de | quem treina aqui
- Não reescrever falas, nomes, avaliações ou resultados como se fossem reais. O README informa que os depoimentos atuais são placeholders. Preservar a estrutura dos três cards; manter os dados atuais somente em ambiente demonstrativo até receber avaliações autênticas autorizadas. Não inventar substitutos. Esta pendência fica fora da implementação textual automática e impede o uso desses relatos como prova social real.

### Localização
- Usar título direto: Endereço e horários (somente substituir o H2 existente, respeitando seus spans).
- Preservar endereço, telefone, horários, mapa e links existentes. Simplificar apenas rótulos redundantes, se presentes, para Endereço, Atendimento e WhatsApp. Não alterar informações cadastrais.

## 11. FAQ — FAQ.tsx e FAQS em mockData.ts

- Sobretítulo: INFORMAÇÕES PRÁTICAS
- H2: Perguntas | frequentes
- Apoio: Saiba como reservar seu horário, utilizar o Wellhub e iniciar os treinos.

Manter seis perguntas, categorias e ordem:

1. Como reservo um horário?
   Entre em contato pelo WhatsApp para consultar a disponibilidade. As sessões são realizadas em grupos reduzidos, mediante agendamento.
2. Posso utilizar meu plano Wellhub?
   Sim. O CT aceita o plano Gold. Confirme a elegibilidade no aplicativo e reserve seu horário pelo WhatsApp.
3. Quais são os horários de atendimento?
   De segunda a sexta-feira, das 6h às 12h e das 17h às 20h.
4. Preciso ter experiência para começar?
   Não. A avaliação inicial orienta a escolha dos exercícios de acordo com seu nível de preparo, inclusive para iniciantes.
5. Onde fica o CT E Perform?
   Na Rua Ernesto Alves Filho, 65, Jardim Campos Elíseos, Campinas – SP, CEP 13060-057.
6. Como funciona o treino de futebol funcional?
   São exercícios fora da rotina de jogo voltados às exigências físicas do futebol, como velocidade, frenagem e resistência a esforços repetidos.

## 12. CTA final — CTASection.tsx

- Selo: PRIMEIRO ATENDIMENTO
- H2: Agende sua | avaliação inicial
- Apoio: Converse com nossa equipe, informe seu objetivo e consulte os horários disponíveis para conhecer o CT.
- CTA: Falar pelo WhatsApp
- Manter localização, Wellhub, informação de agendamento e telefone existentes.

## 13. Rodapé — Footer.tsx

- Descrição institucional: Centro de treinamento físico e preparação esportiva em Campinas, com atendimento mediante agendamento.
- Título da navegação: LINKS RÁPIDOS
- Manter demais rótulos, links e informações operacionais.

## 14. Header e QuickWhatsAppFloat

Sem alterações: preservar marca, navegação e botões flutuantes. A repetição de CTAs e informações essenciais de contato é funcional, não redundância editorial.

## Validação da implementação

- Alterar apenas strings existentes nos componentes e em mockData.ts; não modificar contratos de dados, CSS, estrutura JSX ou lógica.
- Verificar os spans coloridos e as quebras de títulos nos tamanhos 360, 390, 768, 1024 e 1440 px. Se necessário, reduzir o texto sem recorrer a alterações visuais.
- Conferir que os cinco serviços, quatro pilares, quatro públicos, quatro parâmetros, três ambientes, três depoimentos e seis perguntas permanecem presentes.
- Conferir a abertura dos modais, FAQ e links existentes; executar build, lint e typecheck.
- Não publicar depoimentos fictícios como reais. Confirmar com o CT a parceria Wellhub, equipamentos, comodidades, atribuições profissionais e demais afirmações operacionais que dependem de validação comercial. As sugestões são baseadas no conteúdo existente, não em verificação independente dos serviços.

## Referências consultadas

- https://ct-eperform-landing.vercel.app/ (sem texto renderizado disponível na consulta)
- https://github.com/WillGalvaoDev/ct-eperform-landing
- https://github.com/WillGalvaoDev/ct-eperform-landing/blob/main/src/App.tsx
- https://github.com/WillGalvaoDev/ct-eperform-landing/blob/main/src/data/mockData.ts
- https://github.com/WillGalvaoDev/ct-eperform-landing/tree/main/src/components
