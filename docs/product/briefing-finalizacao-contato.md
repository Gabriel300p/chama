# Retorno do entregador e decisão da Loja · B11

**Publicado · revisão de 17/11/2026.** Decisão aprovada em 17/11/2026. Este é o briefing vigente. Substitui a [versão com sete resultados](briefing-finalizacao-contato-v2-historico.md), rejeitada por Gabriel após a primeira publicação. A situação da entrega fica nas [evidências da revisão](../evidence/chama-confirmacao-loja/README.md).

## 1. Necessidade e direção

O entregador precisa de um gesto simples para declarar que conversou. A Loja precisa decidir se ainda necessita de retorno sobre aquele assunto. O Admin precisa distinguir essa decisão de uma declaração do entregador ou de um encerramento por prazo.

**O app Entregador volta ao deslize direto. A decisão final passa à Loja.** Finalizar significa que a Loja não precisa de outro retorno sobre o assunto; não significa que toda a entrega foi concluída ou que o problema foi resolvido. Nenhum gesto, abertura do discador, descrição ou aceite comprova tecnicamente uma ligação.

Não há mais formulário de sete resultados, select de motivos ou dispensa declarada pelo entregador. Os registros anteriores permanecem no histórico, identificados como fluxo anterior.

## 2. Estados e transições

| Situação | Quem pode agir | Ação | Próxima situação |
| --- | --- | --- | --- |
| Aguardando entregador | Entregador | Deslizar para confirmar a conversa | Aguardando Loja; inicia prazo de 24 horas |
| Aguardando entregador | Loja | Não preciso mais do retorno, com descrição obrigatória | Encerrada · dispensada pela Loja; sem contar conversa |
| Aguardando Loja | Loja | Finalizar solicitação; descrição opcional | Encerrada · finalizada pela Loja |
| Aguardando Loja | Loja | Reabrir solicitação, com descrição obrigatória | Aguardando entregador, no mesmo contato |
| Aguardando Loja | Sistema | Decorrerem 24 horas sem decisão | Encerrada automaticamente · Loja não confirmou |
| Encerrada, qualquer origem | Loja | Reabrir, com descrição obrigatória, até 24 horas inclusivas do encerramento | Aguardando entregador, no mesmo contato |
| Encerrada há mais de 24 horas | Loja | Consultar histórico; criar outra solicitação para nova necessidade | Contato anterior permanece encerrado |

O diagrama interativo da ficha B11 representa esses caminhos. Os três estados internos são `pending`, `awaiting_store` e `closed`. A origem do encerramento diferencia `store_confirmed`, `automatic`, `store_dismissed`, `legacy_attended` e `legacy_dismissed`.

Todas as descrições têm até **500 caracteres após remover espaços nas pontas**. Finalizar admite descrição vazia; reabrir e dispensar exigem texto não vazio. Não é necessário escolher um motivo adicional.

## 3. Entregador

O deslize salva diretamente. Apenas após a resposta aceita mostra **Conversa confirmada** e avança para o próximo pendente. Essa confirmação retira o contato da fila do entregador e o coloca nos anteriores, mantendo mensagem e histórico disponíveis. A solicitação global ainda aguarda a Loja. Os recentes mostram apenas imagem, loja, pedido, ícone e horário; estados, descrições e demais eventos ficam no Histórico do contato, sem resumos repetidos no cartão.

Se não houver outra pendência, mostrar o estado de tudo em dia. Reabrir devolve o mesmo contato à fila, com a descrição da Loja. O entregador não decide pela Loja, não finaliza globalmente, não dispensa e não reabre.

A ordem e a seleção existentes são preservadas; atualizações não substituem o contato que está sendo lido. Falhas não mostram sucesso nem avançam. Resposta incerta exige consulta antes de repetir; não existe repetição automática de escritas nem fila offline.

## 4. Loja

Após a confirmação do entregador, o acompanhamento mostra **Aguardando Loja**, quem informou o retorno, o horário e a data limite. A pergunta é **Deu tudo certo com o retorno?** As ações são Finalizar solicitação e Reabrir solicitação. A finalização usa o mesmo componente de deslizar do Entregador, com descrição opcional no acompanhamento. Reabrir abre um modal com descrição obrigatória, pelo botão ao lado do deslize. Antes do retorno, “Não preciso mais do retorno” fica à direita do cabeçalho e abre o modal de dispensa. O status semântico acompanha o número do pedido.

Finalizar confirma que não precisa de outro retorno sobre o assunto. Reabrir explica por que precisa de contato novamente. Antes da confirmação do entregador, a Loja pode escolher **Não preciso mais do retorno** e explicar por quê; isso dispensa a solicitação, sem declarar conversa.

Solicitações aguardando a Loja continuam visíveis entre as abertas e recebem prioridade no acompanhamento inicial. Um aviso de retorno informado ou encerramento automático oferece acesso ao detalhe, preservando formulário e foco em uso. Descrições permanecem no formulário em falhas e conflitos; a Loja confere o histórico atualizado antes de iniciar outra decisão.

## 5. Relógio, encerramento automático e reabertura

- A avaliação dura **24 horas corridas desde a confirmação do entregador**, independentemente de expediente ou pausa manual de novas solicitações.
- No instante do vencimento ou depois dele, o servidor encerra como automático. A interface diz **Loja não confirmou**; não atribui aceite à Loja.
- O servidor verifica o prazo em leituras e ações e faz varredura a cada minuto. Ao reiniciar, recupera os prazos vencidos. O horário de encerramento é a data limite original, mesmo se a varredura acontecer depois.
- Durante uma suspensão técnica de escritas para publicação, a varredura também fica suspensa. Ao retomar, os prazos originais continuam valendo.
- Aguardando Loja pode reabrir antes do vencimento. Depois do encerramento, qualquer origem pode reabrir até **24 horas inclusivas do próprio encerramento**. Um encerramento automático inicia essa janela na data limite original, não na hora em que alguém abriu o app.
- Uma decisão enviada no limite pode encontrar um encerramento já realizado pelo servidor. O app solicita conferir a situação atual; não transforma esse encerramento em aceite manual.
- Reabrir mantém **ID, criação original e todos os eventos**, limpa os horários e a origem do ciclo atual e volta à fila do entregador. O próximo deslize inicia outro prazo completo de avaliação. O tempo de espera continua ancorado na criação original.

## 6. Admin e indicadores

O Admin consulta os três estados, a origem do encerramento, o último registro e o histórico com ator, horário e descrição. Pode filtrar origem, retornos informados, dispensas e contatos que **já tiveram reabertura**, inclusive quando encerrados novamente. A exportação mantém esses dados, os horários de retorno e encerramento e o prazo vigente.

Os indicadores de situação atual mostram aguardando entregador, aguardando Loja e encerrados separadamente. A distribuição de encerrados inclui os tipos de encerramento, sem chamá-los coletivamente de aceites da Loja. Dispensa sem confirmação do entregador não conta conversa.

O tempo até retorno usa **confirmação do entregador menos criação original**. Não usa o horário da decisão da Loja. Reabertura retira a confirmação do ciclo atual dos indicadores, preservando o evento no histórico. Os períodos continuam baseados na criação original; atividade recente considera a data do evento. Admin é observador nesta fase: não decide ou reabre pela Loja.

## 7. Exemplos

| Caso | O que acontece |
| --- | --- |
| Entregador confirma às 10h; Loja finaliza às 10h15 sem descrição | Encerra como finalizada pela Loja; retorno continua registrado às 10h |
| Loja diz “Ainda preciso combinar o acesso” e reabre | Mesmo ID volta à fila do entregador; descrição e eventos ficam visíveis |
| Entregador confirma segunda às 10h; ninguém decide | Encerra automaticamente terça às 10h; não há aceite da Loja |
| Após esse automático, Loja abre quarta às 09h59 | Pode reabrir com descrição; quarta às 10h é o limite inclusivo |
| Servidor só retoma quarta às 12h | Registra automático com data de terça às 10h; janela de reabertura já terminou |
| Loja dispensa antes do retorno | Encerra com descrição obrigatória; não soma conversa; pode reabrir em 24h |
| Outra aba já decidiu enquanto a descrição estava aberta | Rejeita versão antiga, preserva texto e pede revisão; não sobrescreve a outra decisão |

## 8. Compartilhamento, migração e publicação

A API continua sendo a autoridade compartilhada em memória, com HTTP/SSE. Cada mudança valida participante, sessão, versão e operação. Reenvio do mesmo conteúdo recupera recibo sem novo evento; outro conteúdo com a mesma operação é rejeitado. Uma ação antiga não sobrescreve uma reabertura posterior.

A revisão usa **protocolo 3**. Abas com protocolo anterior recebem orientação de recarregar; rotas antigas de confirmação e registro dos sete resultados não escrevem. A atualização é coordenada entre API, Entregador, Loja, Admin e Central.

O handoff usa o estado vivo mais recente, preservando contatos, identidade da operação, revisão, configurações e recibos. Encerramentos anteriores continuam encerrados, com horários originais e origem **fluxo anterior**. Não são convertidos em espera da Loja nem ganham aceite inventado. Pendências e eventos anteriores também são preservados. O snapshot é recurso de publicação; não transforma memória em armazenamento durável.

## 9. Tamanho e limites desta fase

**Documentação P; implementação G**, estimativas relativas de abrangência, sem compromisso de horas, prazo ou orçamento.

| Frente | Necessidade | Porte |
| --- | --- | --- |
| Domínio e API | Três estados, origens, prazos, eventos, migração e concorrência | M |
| Entregador | Restaurar gesto direto, fila, histórico e recuperação segura | P |
| Loja | Decisão, descrição, dispensa, reabertura, prazo e acompanhamento | M |
| Admin | Estados, origem, filtros, histórico, CSV e indicadores corretos | M |
| Central | Briefing único, diagrama, regras, histórico e backlog conciliados | P |
| Integração | Testes dos limites, fluxos entre apps, revisão móvel e publicação preservando o estado vivo | M |

Ficam fora: banco de dados, novas contas ou permissões de produção, notificações externas novas, comprovação de ligação, expediente, reencaminhamento pelo Admin, chat, avaliação da entrega e acompanhamento de rota. B05 integra esta reabertura; B09 é antecedente da decisão atual, sem criar outra implementação.

O benefício esperado é dar responsabilidade clara à Loja preservando a simplicidade do entregador. Validação técnica e publicação não demonstram benefício operacional; compreensão, adequação dos prazos e uso real ainda exigem observação com os três perfis.

## 10. Critérios de aceite

1. Deslizar salva diretamente, sem drawer de resultados, e só avança após aceitação.
2. Confirmar tira da fila do entregador e entra em Aguardando Loja, com prazo correto.
3. Loja finaliza com descrição opcional, reabre ou dispensa com descrição obrigatória de até 500 caracteres.
4. Sistema encerra em 24h sem inventar aceite; varreduras não duplicam eventos ou ampliam prazos.
5. Reabertura respeita a janela inclusiva, preserva identidade e histórico e inicia novo ciclo apenas após outro deslize.
6. Loja, Entregador e Admin reconciliam as mudanças; falhas, reenvios e abas antigas não sobrescrevem decisões.
7. Admin distingue situação e origem, exporta histórico e mede retorno pelo horário do entregador.
8. Migração e publicação preservam o estado vivo e o legado; Central diferencia regra atual, histórico e validação pendente.

## Base de demonstração

Os 60 exemplos encerrados cobrem 14 dias, com volumes e participação das lojas desiguais, horários e tempos de resposta variados. Incluem finalização pela Loja, dispensa, automático identificado, reabertura anterior e uma pequena parcela de legado. Não criam pendências artificiais. Restaurar exemplos renova essa base; registros e configurações da operação em uso não são redefinidos por uma publicação.
