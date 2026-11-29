# Verificação independente R7

Base 6ccd019, diff R7; build index-DkqFDQvO.js / index-B8D4O9Jc.css. Data 2026-11-29.

- Orquestrador: 34 testes Playwright PASS mobile/desktop; toolchain Node24.16/npm11.13, typecheck, lint, quatro testes infra e build PASS. npm audit: zero vulnerabilidades. Fotos existentes conferidas pelos testes e diff.
- r7_tests (sem autoria dos componentes auditados): App/Header/Footer/CTA/contato/CSS aptos. Chromium em porta local efêmera, cinco larguras 360/390/768/1024/1440, seis âncoras únicas, destinos/atributos WhatsApp corretos, nenhuma seção removida presente, zero overflow/pageerrors. Alvos CTA final/Wellhub/contato/footer 56/48/48/44px. Foco lime corrigido e verificado. Não auditou mapa/Lighthouse.
- r7_sections (sem autoria dos componentes auditados): Serviços/Estrutura/Equipe aptos. Diff do efeito/portal preserva foco, inert e scroll lock. Chromium com arquivos locais e terceiros simulados somente nesta auditoria isolada: 25 aberturas de modal (cinco serviços × cinco larguras), Tab/Shift+Tab/Escape/restauração e limpeza corretos; fotos preservadas e decodificadas, CTA >=44px. Esta simulação não valida rede de terceiros; medição real permanece obrigatória.
- r7_cards (sem autoria dos componentes auditados): posicionamento/público/metodologia sem bloqueante estático de conteúdo ou conversão. Recomendação visual de suavizar a foto de kettlebell atendida com máscara radial; alt da nova panorâmica corrigido para equipamentos e pesos, sem presumir pista sintética.

Detector Impeccable executado, exit1: aviso gray-on-color cruza classes independentes na declaração CSS compartilhada (intro slate700 e hover lime300 de botão; não coexistem no mesmo componente); contraste real aprovado por Lighthouse Accessibility100 e inspeção. Advisory de grade técnica refere-se à utilidade anterior, não a nova camada do redesign. Nenhuma regra suprimida.

Histórico de investigação antes do aceite: Duas tentativas pararam ao aguardar o mapa em 768px; nenhuma foi declarada PASS. Diagnóstico em artifacts/map-debug.png confirmou mapa renderizado após rolar especificamente o iframe para a área visível. A ferramenta foi ajustada para exercitar o iframe antes de exigir os mesmos controles/tiles; não alterou thresholds, timeouts ou condições de aceite.

Verificação integral concluída: `npm run measure` exit0. Medianas de três execuções: mobile Performance/Accessibility 100/100, LCP754ms, CLS0,00078; desktop 100/100, LCP205ms, CLS0,00398. Cinco larguras sem overflow/alvos insuficientes; todos os controles automatizados passaram. Orquestrador inspecionou capturas desktop/mobile e intermediárias; mapa verificado em capturas dedicadas (captura fullpage pode deixar iframe vazio fora da área visível). Resumo rastreável em local-baseline.json; relatórios Lighthouse brutos locais em artifacts/baseline, reproduzidos pela CI com retenção de 30 dias.

Auditoria da ferramenta por r7_tests: em 768×900 iframe estava y=932,75, após scroll y=259,75; controle visível e 14 tiles decodificados, zero falhas de requests. Patch aprovado sem redução de gates. Quatro testes infra passaram novamente.


Release: PR #3 integrada, CI46282074043 PASS. Árvore do head1f9f7e8, merge sintético CIa682eec e merge e763574 idêntica. Deployment Vercel dpl_CKzSpZdSTx26yTTT9kVsR51XRYD5 / ct-eperform-landing-7lg1r7isg-willgalvao.vercel.app Ready/Production, alias público confirmado. Smoke e HTTP arquivados. Mediana no host: Performance97 mobile/100 desktop, Accessibility100 ambos, LCP864/306ms, CLS0,00081/0,00380. Seis relatórios brutos de cada ambiente arquivados em gzip, sem cookies/autenticação.

Auditor independente r7_tests confirmou remotamente checks e igualdade de árvore; GET público sem credenciais confirmou hash idêntico ao CI para HTML/JS/CSS/seis WebP/pôster/badge, CSP/HSTS e ausência de Set-Cookie. URLs diretas de deployment protegidas respondem302; testes do produto usam o alias público e não dispensam proteção nem criam bypass. Rollback anterior seguro preservado.

Parecer final de release do auditor r7_tests: apto. GitHub deployment Production8147724651 vincula merge e763574 ao deployment7lg1r7isg com sucesso; alias público confirmado pelo CLI. Rollback anterior Production8143707180 vincula merge49c7043 ao deployment9bq9lomi4, Ready, evidência comercial segura em R2–R6. Auditoria somente leitura, sem ensaio de restauração em produção.
