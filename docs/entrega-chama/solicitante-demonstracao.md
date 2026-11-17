# Solicitante — fechamento para demonstração

> Registro de etapa histórica. Decisões, comandos e verificações abaixo correspondem à revisão indicada; consulte a [entrega consolidada](../entrega-final/README.md) para o estado atual.

Entrega de 16/11/2026, aprovada após alinhamento de escopo: experiência completa do solicitante, desktop prioritário, composição escura existente preservada. Histórico em tabela, recursos de consulta, escolha de colunas, CSV e toasts da B-Boss em componentes compartilhados. O admin poderá adotar a base posteriormente; não foi migrado nesta etapa.

## Implementação

- Histórico com busca por pedido/mensagem, situação, períodos, chips removíveis, limpeza, ordenação e 10/25/50 registros por página. Estado completo na URL, incluindo colunas, com recarga e voltar/avançar. Cartões abaixo de 768 px. Colunas fixas Pedido/Ação; mensagem, situação e data opcionais.
- CSV de todos os registros filtrados, ordenados, com dados completos das colunas visíveis. BOM UTF-8, ponto e vírgula, aspas/quebras preservadas e tratamento de fórmulas. Download indisponível sem resultados.
- Sucesso por toast com “Ver solicitação”, sem abrir modal automaticamente ou tomar foco. Pausa por hover/teclado, fechamento e cleanup. Mantidos validação/erros no formulário, contato na sessão, rascunho na navegação, idempotência e duplicidade explícita. A validação principal ocorre ao enviar, evitando marcar a referência recém-limpa como erro ao editar o contato.
- Modal do solicitante sem ID técnico, telefone formatado e atividade legível. Retorno de foco preserva o disparador da página ou retorna ao formulário quando o toast que abriu o detalhe já deixou de existir.
- [API e exemplos de uso dos componentes](../../packages/ui/README.md); [origem B-Boss](../../packages/ui/REUSE.md). A tabela/paginação iniciadas na worktree paralela foram reaproveitadas com propriedades opcionais de visibilidade, mantendo os argumentos anteriores. Essa worktree e suas alterações de admin permaneceram intactas.

A API compartilhada e a nova Central de Produto chegaram ao checkout principal durante o trabalho. Foram conciliadas sem substituir serviços por fixtures nem refazer essas frentes. A entrada normal continua usando HTTP/SSE; URLs explícitas de cenário são isoladas. Não foram criados backend, autenticação ou serviços pagos por esta entrega.

## Referências e revisão

Foram recuperadas as referências já escolhidas do Chama: guia escuro da marca para superfícies, contraste e ação laranja; capturas anteriores do solicitante para distribuição e remoção de bordas. Seus pixels foram inspecionados, preservando a direção aprovada. A B-Boss local em `c88dee28c0b56e6f3fb91a08c1dbac6319ac37f6` foi inspecionada como código para tabela responsiva, filtros e toasts; isso não prova estado remoto nem avaliação visual de uma instância B-Boss.

Na revisão renderizada foram conferidos tipografia, hierarquia, superfícies, alinhamento, overflow, foco e estados. Corrigidos retorno de foco após a ação do toast e precedência da animação com movimento reduzido. O relógio fixo dos testes de períodos foi isolado em outro BrowserContext para não afetar a física do painel do entregador. Não houve mudança no código desse painel.

## Evidências

- [Verificações de código](../evidence/chama-requester-polish/checks.json): lint, tipos, testes e build dos 13 projetos; 41 tarefas, com 29 resultados reutilizados pelo Nx. UI: 19 testes; modelos do solicitante: 8. Fronteiras: 252 arquivos, sem violações.
- [Regressão de produto](../evidence/chama-requester-polish/product-report.json): oito grupos, sem erros, incluindo entregador/admin.
- [Solicitante](../evidence/chama-requester-polish/requester-report.json): treze grupos; [novos recursos](../evidence/chama-requester-polish/polish-report.json): oito grupos. Auditorias Axe dos estados exercitados sem violações.
- [Integração HTTP/SSE](../evidence/chama-requester-polish/integration-report.json): oito grupos em API isolada, incluindo as duas lojas, confirmação, perda de resposta, reenvio e reconexão. A sessão em uso no Tailscale não foi resetada por esses testes.
- [Central de Produto](../evidence/chama-requester-polish/docs-report.json): dezesseis verificações de regressão, sem erros de console.
- [Temas compartilhados](../evidence/chama-requester-polish/theme-bridge-report.json): cores semânticas de sucesso, aviso e informação conferidas no CSS renderizado em claro/escuro, incluindo a ponte para os tokens `--chama-ui-*`. Lint e build dos 13 projetos passaram após esse ajuste de CSS.
- Capturas: [formulário](../evidence/chama-requester-polish/requester-1440.png), [histórico desktop](../evidence/chama-requester-polish/history-1440.png), [histórico móvel](../evidence/chama-requester-polish/history-390.png), [colunas](../evidence/chama-requester-polish/history-columns.png), [toast](../evidence/chama-requester-polish/toast-desktop.png), [toast móvel](../evidence/chama-requester-polish/toast-mobile.png) e [detalhe](../evidence/chama-requester-polish/details-refined.png).

Permanecem os avisos de tamanho de chunks do Vite e regras de especificidade herdadas de outros perfis. Testes automatizados e inspeção visual não equivalem a validação com usuários nem medição de benefício operacional. Não há promessa de durabilidade após reiniciar a API em memória.

## Destino privado verificado

A versão foi integrada por fast-forward no checkout que serve [o solicitante no Tailscale](https://pure-pandora.tail323ebb.ts.net:17443/), com build das seis aplicações atuais. No próprio HTTPS, os [treze grupos do solicitante passaram](../evidence/chama-requester-polish/tailscale/requester-report.json), incluindo os [oito grupos de refinamento](../evidence/chama-requester-polish/tailscale/polish-report.json). Esses envios usam cenários explícitos e isolados.

O [readback da entrada normal](../evidence/chama-requester-polish/tailscale/readback.json) comprova TLS válido, HTML/JS/CSS/favicon iguais ao build da revisão `23d2467`, API acessível pelo mesmo HTTPS, exportação do conjunto da loja e zero erros de página ou requisições HTTP inseguras. A sessão e o processo da API em uso foram preservados. As regras exibidas e baixadas na Central coincidem com a fonte canônica atual. Capturas reais: [solicitante](../evidence/chama-requester-polish/tailscale/requester-live-1440.png), [histórico desktop](../evidence/chama-requester-polish/tailscale/history-live-1440.png) e [histórico móvel](../evidence/chama-requester-polish/tailscale/history-live-390.png). As alterações posteriores a essa revisão apenas registram esta verificação.
