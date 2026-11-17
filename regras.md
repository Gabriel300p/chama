# Regras do Chama

**Revisão: 17/11/2026.** Fonte: [briefing da WeFit](https://drive.google.com/file/d/1ItUDhsEGV5JfOsER3X8_MwW1Jv9NjNKq/view). [Critérios de aceite](docs/product/criterios-aceite.md) · [Histórico de decisões](docs/product/historico-decisoes.md).

## 1. Perfis e atendimento

- **Loja:** solicita retorno e acompanha o contato, sem acessar o telefone pessoal do entregador.
- **Entregador:** recebe o contexto, conversa com a loja e confirma o atendimento.
- **Admin:** acompanha registros, indicadores e configurações.

**Atendido é uma conversa realizada, declarada pelo Entregador.** Ler o aviso ou abrir o discador não confirma atendimento nem solução da entrega. Os perfis são fictícios, sem autenticação.

## 2. Regras do desafio

| ID | Regra |
| --- | --- |
| RN01 | Referência livre, sem consultar ou exigir a existência do pedido. |
| RN02 | Encaminhamento direto ao entregador associado à loja, sem escolha intermediária. |
| RN03 | Cada envio aceito cria um registro compartilhado pelos três apps. |
| RN04 | Aviso ao Entregador pelo canal definido em P04. |
| RN05 | O Admin consulta todos os contatos e identifica os atendidos. |
| RN06 | O Admin filtra contatos por status, no mínimo. |
| RN07 | O telefone de retorno pertence ao solicitante; o telefone interno do entregador aparece somente no Admin. |
| RN08 | Login não é obrigatório. |
| RN09 | Cada perfil possui interface e ações próprias. |

## 3. Decisões adotadas

| ID | Decisão |
| --- | --- |
| P01 | Somente o Entregador confirma a conversa, por ação explícita. Loja e Admin não confirmam, cancelam ou reabrem contatos no fluxo atual. |
| P02 | O Admin combina status, busca, loja, entregador e período. Filtrar não remove registros. |
| P03 | Sem pendências, o Entregador mostra ilustração e orientação: “Por aqui, tudo em dia.” Carregamento e falha têm estados próprios. |
| P04 | No desafio, o aviso é interno e simulado, sem provedor externo. Registrar o envio não comprova recebimento, leitura ou conversa. |

## 4. Solicitação e repetição

| Campo | Validação |
| --- | --- |
| Referência | Obrigatória; 1–40 caracteres. `0` é válido. |
| Mensagem | Obrigatória; 5–500 caracteres. |
| Telefone | Obrigatório; DDD e 10 ou 11 dígitos, sem formatação. |
| Nome | Opcional; até 60 caracteres. Vazio aparece como “Equipe da loja”. |

Remover espaços externos. Não verificar existência do pedido ou titularidade do telefone.

Revisar antes de enviar. Nome e telefone ficam por loja na sessão; sucesso limpa referência e mensagem. Consultas preservam o rascunho.

Duplicidade entre pendências da mesma loja exige confirmação de reenvio. Comparar referências diferenciando caixa, espaços internos e zeros à esquerda. Contatos atendidos não bloqueiam novo envio.

Bloquear cliques durante o envio. Repetir a mesma tentativa recupera o registro; reutilizá-la com dados diferentes é rejeitado. Sucesso exige resposta do serviço; falhas preservam campos e respostas incertas exigem reconsulta. Sem fila offline ou reenvio automático. Reconfirmar não gera novo horário ou evento.

## 5. Administração

- **Consultas:** dashboard, filtros combinados, ordenação, paginação, detalhes e CSV. Lojas e Entregadores são somente leitura.
- **Pausa por loja:** exige motivo e bloqueia novos contatos no servidor; retomar libera envios sem apagar os anteriores.
- **Tempo de atenção:** inteiro positivo, inicialmente 15 minutos; destaca pendências, sem confirmação automática ou SLA validado.
- **Configurações:** salvar no servidor, preservar rascunhos e informar atualizações recebidas. A última escrita aceita prevalece.
- **Limpar/restaurar:** confirmar antes de afetar toda a operação. Ambos restauram configurações e invalidam tentativas; restaurar repõe exemplos com horários renovados.

Indicadores contam criações no período; pendências incluem qualquer data. Atividade recente usa a última mudança real no período do evento.

## 6. Compartilhamento e memória

Os três apps usam a mesma API HTTP/SSE. Recarregar ou reconectar reconsulta o estado; falhas não substituem a API por dados locais silenciosamente.

A operação pública compartilha até 500 contatos entre dispositivos. Dados ficam na memória do servidor e podem se perder em reinícios. Rascunhos não são persistência operacional. Previews e cenários de revisão são separados do público.

## 7. Recorte de avaliação e evolução publicada

O desafio exige **notificações simuladas**, sem envio externo, banco durável, confirmação automática, histórico de entregas, avaliação do entregador, mapas ou rastreamento. O histórico de solicitações no Admin faz parte do MVP. Para esse recorte, use a [execução local](README.md#executar-localmente) sem configuração de envio externo.

A publicação acrescenta PWA e **Web Push real opcional**, fora do recorte original. Depende de configuração, suporte e permissão; falhar no push não desfaz o contato. Não ativá-lo em um navegador não impede avisos em outros aparelhos da operação compartilhada.

## 8. Próxima fase · B11

**Briefing definido; implementação pendente.** O [registro de retorno e contestação](docs/product/briefing-finalizacao-contato.md) prevê sete resultados, estados Pendente/Atendido/Dispensado e reabertura somente pela Loja, em até 24 horas corridas do encerramento mais recente. Tentativas e impedimentos mantêm a pendência, com histórico nos três perfis.

B05 integra B11; aceite bilateral B09 permanece histórico. O comportamento atual ainda não muda. Demais propostas estão no [backlog](docs/entrega-chama/backlog-produto.md).
