# Verificação independente R7

Base 6ccd019, diff R7; build index-DkqFDQvO.js / index-B8D4O9Jc.css. Data 2026-11-29.

- Orquestrador: 34 testes Playwright PASS mobile/desktop; toolchain Node24.16/npm11.13, typecheck, lint, quatro testes infra e build PASS. npm audit: zero vulnerabilidades. Fotos existentes conferidas pelos testes e diff.
- r7_tests (sem autoria dos componentes auditados): App/Header/Footer/CTA/contato/CSS aptos. Chromium em porta local efêmera, cinco larguras 360/390/768/1024/1440, seis âncoras únicas, destinos/atributos WhatsApp corretos, nenhuma seção removida presente, zero overflow/pageerrors. Alvos CTA final/Wellhub/contato/footer 56/48/48/44px. Foco lime corrigido e verificado. Não auditou mapa/Lighthouse.
- r7_sections (sem autoria dos componentes auditados): Serviços/Estrutura/Equipe aptos. Diff do efeito/portal preserva foco, inert e scroll lock. Chromium com arquivos locais e terceiros simulados somente nesta auditoria isolada: 25 aberturas de modal (cinco serviços × cinco larguras), Tab/Shift+Tab/Escape/restauração e limpeza corretos; fotos preservadas e decodificadas, CTA >=44px. Esta simulação não valida rede de terceiros; medição real permanece obrigatória.
- r7_cards (sem autoria dos componentes auditados): posicionamento/público/metodologia sem bloqueante estático de conteúdo ou conversão. Recomendação visual de suavizar a foto de kettlebell atendida com máscara radial; alt da nova panorâmica corrigido para equipamentos e pesos, sem presumir pista sintética.

Detector Impeccable executado, exit1: aviso gray-on-color cruza classes independentes na declaração CSS compartilhada (intro slate700 e hover lime300 de botão; não coexistem no mesmo componente); contraste real será coberto por Lighthouse e inspeção. Advisory de grade técnica refere-se à utilidade anterior, não a nova camada do redesign. Nenhuma regra suprimida.

A medição integral ainda está em execução. Duas tentativas pararam ao aguardar o mapa em 768px; nenhuma foi declarada PASS. Diagnóstico em artifacts/map-debug.png confirmou mapa renderizado após rolar especificamente o iframe para a área visível. A ferramenta foi ajustada para exercitar o iframe antes de exigir os mesmos controles/tiles; não alterou thresholds, timeouts ou condições de aceite.

Verificação integral concluída: `npm run measure` exit0. Medianas de três execuções: mobile Performance/Accessibility 100/100, LCP754ms, CLS0,00078; desktop 100/100, LCP205ms, CLS0,00398. Cinco larguras sem overflow/alvos insuficientes; todos os controles automatizados passaram. Orquestrador inspecionou capturas desktop/mobile e intermediárias; mapa verificado em capturas dedicadas (captura fullpage pode deixar iframe vazio fora da área visível). Resumo rastreável em local-baseline.json; relatórios Lighthouse brutos locais em artifacts/baseline, reproduzidos pela CI com retenção de 30 dias.

Auditoria da ferramenta por r7_tests: em 768×900 iframe estava y=932,75, após scroll y=259,75; controle visível e 14 tiles decodificados, zero falhas de requests. Patch aprovado sem redução de gates. Quatro testes infra passaram novamente.
