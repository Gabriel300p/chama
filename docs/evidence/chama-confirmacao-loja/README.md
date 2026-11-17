# B11 revisado · decisão da Loja

Situação: **Publicado · revisão de 17/11/2026**. API e três apps publicados em 17/11; a Central registra este fechamento.

Fonte de produto: [briefing vigente](../../product/briefing-finalizacao-contato.md). A versão anterior e sua publicação ficam preservadas em [B11 anterior](../chama-retornos/README.md); suas evidências não validam esta revisão.

Direção visual reutilizada: `code-quality-refinement/courier-after.png` (hierarquia compacta e histórico do Entregador) e `code-quality-refinement/loja-after.png` (acompanhamento em cartões escuros, tipografia e ações da Loja). Essas imagens foram inspecionadas. Não houve escolha de uma nova direção visual.

Validação prevista: domínio/API, limites exatos de prazo, migração e recibos, fluxo no navegador entre os três apps, responsividade e publicação coordenada com conferência do estado vivo.


## Resultado da validação local

Typecheck, testes, lint, fronteiras, auditoria do repositório e build aprovados. [Registro dos checks nativos](native-checks.json).

- Nove cenários integrados aprovados: deslize real sem drawer, espera pela Loja, finalização sem descrição, reabertura obrigatória, dispensa antecipada, resposta perdida, concorrência entre abas, prazo automático e diagrama navegável.
- Regra de prazo exercitada com relógio controlado em API exclusiva, sem alterar o relógio do host ou a operação pública. Scripts próprios: `tools/quality/contact-lifecycle-browser.mjs` (executado com `node --import tsx`) e `tools/quality/architecture-browser.mjs`.
- Dez cenários de regressão geral aprovados: solicitação, HTTP/SSE, máscaras, revisão, filtros/CSV, foco por teclado, configurações, rotas/temas, Marca/PWA/downloads, duplicidade e recuperação de falha.
- Revisão de 360, 390, 768 e 1440 pixels sem transbordamento da página. Axe WCAG A/AA sem violações nos quatro apps examinados; sem erros JavaScript observados. Chrome com sandbox sob usuário sem privilégios.
- Inspeção visual: ações da Loja permanecem no acompanhamento, descrição tem rótulo e erro visível, o entregador conserva o gesto direto e o diagrama reutiliza seleção, zoom e leitura textual da Central. A correção de acessibilidade retirou `aria-hidden` do novo diagrama interativo; conceitos ilustrativos antigos permanecem como antes.

Resultados: [fluxo](flow-results.json), [regressão](regression.json). Capturas: [Loja aguardando](loja-awaiting-desktop.png), [reabertura móvel](loja-reopen-mobile.png), [Entregador](courier-direct-mobile.png), [diagrama desktop](central-flow-desktop.png), [diagrama móvel](central-flow-mobile.png).

Os testes escreveram somente em instâncias isoladas. Não comprovam pesquisa com usuários, adequação operacional dos prazos ou recebimento em aparelhos físicos. A operação pública mantém seus limites de memória e acesso demonstrativo.


## Integração da fonte concorrente

A revisão incorpora `fd5059b02490bf0a8c9836775492bfe81cb7bde2`, preservando recuperação de notificações, tokens da marca no Admin, remoção da moldura do gráfico, apresentação do produto e o guia de notificações. As referências aos estados anteriores foram conciliadas com protocolo 3. A fonte integrada passou novamente por typecheck, testes, lint, fronteiras, auditoria, build e os nove cenários do fluxo revisado.


## Publicação verificada

O rollout desta tarefa publicou os componentes de produto e a API a partir da fonte limpa `61f16abf7f9518039bc6517664bb33cdf027b000`. Os quatro artefatos foram preparados nos projetos existentes e conferidos por HTTP autenticado e hashes de todos os arquivos antes da promoção. A Central inclui 47 assets imutáveis preservados dos apps em rotas legadas, além dos assets anteriores da raiz. A Marca independente permaneceu na publicação existente.

O ingresso recebeu uma suspensão breve de escritas, e o runtime anterior exportou **o estado vivo**, já na revisão 18: **66 contatos, uma operação de criação e cinco recibos de ciclo de vida**. A revisão 17 observada antes não foi restaurada. A migração foi comparada integralmente em um processo de prova e no serviço instalado: contatos, histórico, sessão, revisão, configurações, assinaturas de operações e recibos correspondem à transformação prevista. Os arquivos completos ficam privados fora do Git; estes relatórios contêm apenas contagens e hashes.

A API instalada é o bundle autônomo em `/opt/chama-api/releases/61f16abf7f9518039bc6517664bb33cdf027b000`. Perfil existente preservado: usuário chama-api, ProtectHome=yes, ProtectSystem=strict, memória máxima de 512 MiB e 64 tarefas. O ingresso foi restaurado exatamente, sem alterar outros handlers, e as escritas retomadas. Nenhum novo serviço externo ou componente de infraestrutura foi contratado.

As URLs públicas foram conferidas: Central, Loja, Entregador e Admin entregam a fonte esperada, protocolo 3 e recarga explícita para consumidores anteriores. A revisão final no navegador observou fontes carregadas, imagens válidas, ausência de transbordamento e de erros JavaScript, sem escritas de produto. O bootstrap POST de sessão é contado à parte: ele apenas consulta a operação comum.

A integração final preserva também `6c8c1e62a4cb9746b8ba6bb4b5b6e2dd0ab3ca60` (teal e proporção do gráfico) e `f00a68328d7bef9c0fda3f4b68f9fd510e8aa16e` (fechamento das decisões/apoio). Após essa integração, os checks nativos passaram novamente, assim como **43 verificações de notificações e documentação** e **10 de regressão geral**. O roteiro de notificações foi adaptado à dispensa pela Loja e ao protocolo 3.

Relatórios: [migração de prova](handoff-probe.json), [migração instalada](handoff-live.json), [artefatos](stage-verification.json), [leitura pública](public-readback.json), [navegador público](public-browser.json), [notificações](notifications.json), [regressão integrada](regression.json).


No fechamento documental, uma publicação paralela de `f3fdbec90201b3ea15074cf583e8cd7447f8fec1` ajustou as alturas dos cartões do Admin e removeu o controle de valores do gráfico. Essa fonte foi incorporada e seus artefatos ativos preservados. Loja, Entregador e API mantêm a fonte 61f16ab; o Admin mantém f3fdbec. A Central é atualizada apenas para o registro publicado, conservando os arquivos dos quatro apps em suas rotas embutidas e os assets imutáveis anteriores. [Componentes preservados no fechamento](retained-apps.json).


## Fechamento público da Central

A Central publica `1bff3cd66047b7baffc7333cc279529a00211238`, com status Publicado, briefing vigente, diagrama navegável e histórico anterior acessível. Foram conferidos **1.990 arquivos** no artefato final e **246 arquivos dos apps embutidos** preservados. A leitura pública e o navegador confirmaram os quatro destinos, protocolo 3, 66 contatos e orientação de recarga para protocolo anterior, sem escritas de produto. A Marca independente continua preservada.

[Leitura pública final](final-public-readback.json) · [navegador final](final-public-browser.json) · [artefato final da Central](central-closeout-verification.json) · [captura pública móvel](central-public-mobile.png) · [referências inspecionadas e escopo do feedback](references.json).
