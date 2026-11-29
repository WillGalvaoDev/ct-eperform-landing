# Operação e publicação

Destino existente: **https://ct-eperform-landing.vercel.app/**, projeto associado ao repositório `WillGalvaoDev/ct-eperform-landing`. Não criar outro host/serviço. Responsável por release e registro: orquestrador; operador do host deve ter acesso comprovado antes da promoção. Autorização vigente: [R2–R6](tasks/R2-R6.md). Estado e resultados finais: [project-state.md](project-state.md).

## Implementado e pendente

- Implementado no repositório: workflow de validação, `vercel.json` (Vite, `npm run build`, `dist/`, cinco headers incluindo CSP), canonical/OG e imagem social local, robots/sitemap. O servidor estático local aplica a política de headers para testes.
- A CSP restringe scripts locais, permite somente o hash do handler de fontes, origens de Google Fonts/Maps e mídia local. `style-src 'unsafe-inline'` mantém os estilos dinâmicos atuais; não adicionar `unsafe-inline` a scripts. Alterar o handler `onload` exige recalcular seu hash e repetir testes.
- Pendente até evidência registrada: CI e preview remotos do SHA final, equivalência do build hospedado, headers/cache/compressão reais, acesso operacional Vercel, mecanismo de recuperação e promoção. Login CLI isolado não comprova acesso ao projeto; registro histórico de deployment também não.

## Sequência de release

1. Preservar fonte, lock e manifesto SHA256 do build comercial elegível. Executar toolchain, instalação limpa, typecheck, lint, `test:infra`, build, E2E e medição. Audit completo/runtime e auditoria independente devem estar resolvidos. R5 deve confirmar ausência de ficção comercial.
2. Criar branch/PR e executar `.github/workflows/validate.yml`. Conferir jobs `quality` e `dependencies` no SHA revisado; YAML presente não equivale a CI aprovada. Corrigir falhas sem desabilitar gates.
3. Inspecionar deployment preview gerado pela integração existente: identidade do projeto, commit, ambiente de build e URL. Verificar conteúdo, vídeo/pausa/reduced motion, teclado/modal, mapa, WhatsApp sem enviar mensagem, cinco larguras, assets e console. Rodar laboratório no preview com três medições por perfil; registrar diferenças para localhost.
4. Confirmar operador/acesso e procedimento de recuperação abaixo. Tratar merge/push em `main` como gatilho de produção. Promover somente após aceite dos passos anteriores; não presumir que GitHub Actions bloqueia automaticamente o deploy Vercel.
5. Registrar SHA, deployment ID/URL, ambiente, horário, aprovador técnico e hashes. Conferir alias público após promoção e executar smoke novamente. Manter artefato/evidências fora de caminhos temporários; evidência crítica deve sobreviver à expiração dos artifacts de CI.

Comandos de inspeção, sem publicação:

```powershell
gh pr checks <numero-pr>
gh run view <run-id>
gh api repos/WillGalvaoDev/ct-eperform-landing/deployments
curl.exe -I https://ct-eperform-landing.vercel.app/
curl.exe -I --compressed https://ct-eperform-landing.vercel.app/
curl.exe -I https://ct-eperform-landing.vercel.app/robots.txt
curl.exe -I https://ct-eperform-landing.vercel.app/sitemap.xml
curl.exe -I https://ct-eperform-landing.vercel.app/images/social.jpg
```

Substituir o alias pela URL de preview antes de promover. Conferir os cinco headers de `vercel.json`, HTTPS, tipos MIME corretos e conteúdo real, não somente status 200. Inspecionar compressão em JS/CSS com GET e `Accept-Encoding`; HEAD sozinho não comprova compressão. Assets com hash podem ser imutáveis; HTML e arquivos de mídia com nomes estáveis não devem receber cache imutável indiscriminado. A ausência de erro CSP no servidor local não comprova compatibilidade no host.

## Recuperação, rollback e suspensão

**`b35d88d` e seus deployments não são baseline comercial segura:** contêm depoimentos fictícios e atribuições indevidas. Não restaurá-los automaticamente. O primeiro artefato comercial validado nesta sequência deve ser preservado como baseline de recuperação, com fonte/lock/build/hashes e deployment identificados. Cópia local é backup, não prova de restauração no host.

Antes da primeira promoção, comprovar acesso ao projeto e capacidade de restaurar uma versão elegível ou suspender a publicação. Registrar operador, comando/ação exatos disponíveis nessa conta/plano e resultado do ensaio em preview/ambiente seguro. Sem essa capacidade comprovada, manter a promoção pendente; não alegar rollback ensaiado.

Gatilhos: indisponibilidade, conversão quebrada, conteúdo fictício/incorreto, incidente de segurança ou regressão bloqueante. O operador interrompe a promoção, restaura o deployment comercial elegível e confirma alias/headers/fluxos; se não existir versão elegível, executa suspensão pelo mecanismo previamente comprovado. Não inventar comando de suspensão nem mudar host como alternativa automática.

`git revert` pode preparar correção com checks, mas depende de novo build/deploy e não substitui recuperação no host. Reverter patches futuros sem ressuscitar conteúdo fictício. No Vercel, preview normalmente não é elegível para Instant Rollback, planos têm destinos elegíveis diferentes e rollback desativa a atribuição automática de domínio até nova promoção; confirmar condições na conta. [Procedimento oficial](https://vercel.com/docs/instant-rollback).

## Monitoramento proporcional

Após publicar e após cada mudança: verificar disponibilidade do alias, assets/console, conversão sem envio, vídeo/mapa e HTTPS/headers; registrar falhas com horário, URL, SHA e ação tomada. Usar logs/status já disponíveis no GitHub/Vercel, sem contratar monitoramento, adicionar analytics ou exportar dados pessoais. Não registrar tokens, cookies ou variáveis secretas. Medições Lighthouse são laboratório; INP de campo permanece não comprovado sem dados reais. Revisar dependências e operação antes de novas releases.
