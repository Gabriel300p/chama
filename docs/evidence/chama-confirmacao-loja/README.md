# B11 revisado · decisão da Loja

Situação: implementação em validação, ainda sem nova publicação declarada nesta trilha.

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
