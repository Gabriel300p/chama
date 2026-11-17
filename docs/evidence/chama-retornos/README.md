> **Versão histórica, superada.** Gabriel rejeitou esta experiência de sete resultados. Esta trilha preserva a primeira entrega; a [revisão vigente](../chama-confirmacao-loja/README.md) atribui a decisão final à Loja. O roteiro de navegador atual foi atualizado para a revisão.

# B11 · registro de retorno e contestação

Implementação autorizada por Gabriel após o [briefing histórico](../../product/briefing-finalizacao-contato-v2-historico.md). Base inicial: `f42345b0f9dfc9032da89702a768e622b3bcd5c0`, em worktree própria e com dependências do lockfile. Situação: fluxo implementado, validado e publicado nos destinos existentes. Este registro será atualizado com os resultados e a leitura dos destinos.

## Escopo

Domínio, Mock, Transport, Data e API compartilham três estados, sete resultados, comentários de até 500 caracteres, eventos estáveis, versão por contato e recibos de operação. A Loja reabre em até 24 horas inclusivas; Admin consulta exceções e indicadores separados. A API conserva confirmações legadas e pode suspender escritas/exportar um handoff privado com recibos.

O Entregador abre o drawer pelo gesto, registra e só então avança. A Loja acompanha, recebe aviso sem perder seu formulário e contesta no acompanhamento/detalhe. Os componentes de UI permanecem apresentação, sem dependência do domínio.

## Direção visual e revisão

Foram inspecionadas as referências locais [Entregador](../code-quality-refinement/courier-after.png) e [Loja](../code-quality-refinement/loja-after.png). A primeira contribui com tipografia, superfícies escuras, cartão e Recentes; a segunda com formulário, espaçamento e hierarquia de acompanhamento. O drawer existente de QR Code fornece o padrão Vaul, foco e área segura. A direção preserva Bricolage/Manrope e os tokens do projeto; dispensa tem indicação neutra, distinta do atendimento.

Skills aplicadas: `design-references`, `pandora-playwright`, `vercel:react-best-practices` e `vercel:deployments-cicd`. Revisão React foca formulários validados, efeitos restritos à assinatura/avisos, bloqueio durante gravação, foco e cache após recibo aceito.

## Validação e limites

Os testes de escrita e reset usam apenas a API exclusiva em loopback (`49630`) e previews `49620`–`49624`, sem configuração de push. Chrome executa sob usuário sem privilégios, com sandbox. O roteiro B11 em `tools/quality/contact-lifecycle-browser.mjs` complementa a regressão existente.

A operação continua em memória, sem autenticação de produção ou banco durável. Não houve contratação de serviço, nova automação externa ou pesquisa com usuários. Testes e inspeção visual não demonstram melhoria operacional nem certificam aparelhos físicos.

## Resultados locais

- Typecheck: 13 projetos; lint: 14; build dos seis destinos; fronteiras e auditoria do repositório aprovados. Inventário técnico regenerado e conferido.
- 240 testes Vitest aprovados, além dos testes da política de arquitetura. Incluem sete resultados, vínculo, trim/limite dos comentários, prazo inclusivo, nova janela, recibos, conflito, sessão, snapshot legado e handoff v2. [Saída](tests.log).
- [Roteiro B11](flow-results.json): sete cenários integrados aprovados, inclusive perda da resposta e duas abas contestando sem apagar o rascunho. Sem erros JavaScript.
- [Regressão existente](regression.json): dez verificações aprovadas, incluindo criação, CSV, configurações, Central, Marca e PWA.
- [Revisão responsiva](responsive-results.json) e capturas: drawer escuro no desktop/celular, contestação pelo acompanhamento em 390 px com comentário longo, Admin móvel e ausência de overflow. Axe não encontrou violações sérias/críticas nos estados auditados. Não é uma auditoria completa de todos os estados ou dispositivos.

Capturas inspecionadas: [drawer no celular](courier-drawer-mobile.png), [drawer no desktop](courier-drawer-desktop.png), [Loja reaberta](store-reopened-desktop.png), [contestação no celular](store-contestation-mobile.png), [Admin com dispensas](admin-dismissed-desktop.png) e [Admin móvel](admin-reopened-mobile.png).

## Publicação

API, Loja, Entregador e Admin foram publicados a partir de `c6e048344a7fd3702ee30038e895a78bc553c241`, após integrar a apresentação e o tom teal do Admin da revisão paralela `b8a3563a4299e0864daa07e45ed251d455aee9b8`. A Central também entrega os apps pelas rotas legadas. Seus assets anteriores, inclusive os da publicação paralela, foram preservados. A ficha B11 é encerrada em uma atualização editorial da Central, sem alterar novamente a API ou os três frontends independentes.

- [Conferência dos candidatos](stage-verification.json): HTML/release por HTTP autenticado e identidade de todos os arquivos estáticos na Vercel. A verificação autenticada do candidato não prova acesso público; a leitura dos domínios é registrada separadamente.
- [Handoff](handoff.json): os **65 contatos existentes** conservaram todos os campos legados, eventos, horários, identidade da operação e revisão 12, além das configurações. Um processo isolado validou a migração antes da troca; a API pública produziu o mesmo snapshot migrado.
- [Operação da troca](rollout.json): gravações suspensas por **92 segundos**, de 20:59:07 a 21:00:39 UTC. Somente o proxy da API no ingresso foi temporariamente alterado; demais handlers e controles do serviço foram preservados. Backup e configuração privados permanecem fora do repositório.
- [Leitura pública](public-readback.json): HTML e revisão dos quatro domínios, API no protocolo 2 e HTTP 426 com recarga para leituras legadas. Marca independente permaneceu na revisão anterior. Nenhum contato foi criado, finalizado, reaberto, limpo ou restaurado na verificação pública.
- O navegador público faz o bootstrap compatível `POST /api/demo/session`, que apenas devolve a identidade comum: não cria sala, cookie, contato ou outra operação. As interações de validação do negócio ocorreram exclusivamente na API isolada.

Destinos: [Loja](https://chama-loja.vercel.app), [Entregador](https://chama-entregador.vercel.app), [Admin](https://chama-admin.vercel.app) e [B11 na Central](https://chama-central.vercel.app/product/backlog/registro-retorno-contestacao).

A API mantém usuário `chama-api`, bundle somente leitura fora do checkout, `ProtectHome`, `ProtectSystem=strict` e limite de 512 MiB. O novo export privado de handoff conserva recibos v2 para uma atualização futura. Não retornar ao runtime legado descartando eventos após novas escritas. Reiniciar ainda encerra vínculos temporários de push conforme o limite já documentado; não houve certificação física de notificações.


### Encerramento editorial da Central

A ficha B11 está **Publicada** na revisão `61f783f8a3c282df06c3f5aa93587f5c5101c47a`, que também preserva a remoção paralela dos resumos repetidos. [Candidato conferido](central-closeout-stage.json), [leitura final dos domínios](final-public-readback.json) e [navegador público](final-public-browser.json). Os [222 arquivos dos quatro apps embutidos](legacy-app-preservation.json) permaneceram idênticos à publicação anterior; frontends independentes e API continuam na revisão funcional `c6e0483`. Nenhum dado de contato foi alterado nessa conferência.
