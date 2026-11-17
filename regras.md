# Regras do Chama

**Revisão: 17/11/2026.** Fonte: [briefing da WeFit](https://drive.google.com/file/d/1ItUDhsEGV5JfOsER3X8_MwW1Jv9NjNKq/view). [Critérios de aceite](docs/product/criterios-aceite.md) · [Histórico de decisões](docs/product/historico-decisoes.md).

## 1. Perfis e atendimento

- **Loja:** solicita retorno e acompanha o contato, sem acessar o telefone pessoal do entregador.
- **Entregador:** recebe o contexto e registra o resultado do contato.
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
| P01 | Somente o Entregador confirma a conversa, por ação explícita. Somente a Loja pode contestar e reabrir um encerramento em até 24 horas; o Admin acompanha. |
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

Duplicidade entre pendências da mesma loja exige confirmação de reenvio. Comparar referências diferenciando caixa, espaços internos e zeros à esquerda. Contatos atendidos ou dispensados não bloqueiam novo envio.

Bloquear cliques durante o envio. Repetir a mesma tentativa recupera o registro; reutilizá-la com dados diferentes é rejeitado. Sucesso exige resposta do serviço; falhas preservam campos e respostas incertas exigem reconsulta. Sem fila offline ou reenvio automático. Repetir uma operação aceita não duplica eventos; ações de uma versão antiga são rejeitadas.

## 5. Administração

- **Consultas:** dashboard, filtros combinados, ordenação, paginação, detalhes e CSV. Lojas e Entregadores são somente leitura.
- **Pausa por loja:** exige motivo e bloqueia novos contatos no servidor; retomar libera envios sem apagar os anteriores.
- **Tempo de atenção:** inteiro positivo, inicialmente 15 minutos; destaca pendências, sem confirmação automática ou SLA validado.
- **Configurações:** salvar no servidor, preservar rascunhos e informar atualizações recebidas. A última escrita aceita prevalece.
- **Limpar/restaurar:** confirmar antes de afetar toda a operação. Ambos restauram configurações e invalidam tentativas; restaurar repõe exemplos com horários renovados.

Dispensados são contados separadamente e não entram na quantidade de conversas ou na média de atendimento. Reabrir retira o encerramento dos indicadores atuais. Indicadores contam criações no período; pendências incluem qualquer data. Atividade recente usa a última mudança real no período do evento.

## 6. Compartilhamento e memória

Os três apps usam a mesma API HTTP/SSE. Recarregar ou reconectar reconsulta o estado; falhas não substituem a API por dados locais silenciosamente.

A operação pública compartilha até 500 contatos entre dispositivos. Dados ficam na memória do servidor e podem se perder em reinícios. Rascunhos não são persistência operacional. Previews e cenários de revisão são separados do público.

## 7. Recorte de avaliação e evolução publicada

O desafio exige **notificações simuladas**, sem envio externo, banco durável, confirmação automática, histórico de entregas, avaliação do entregador, mapas ou rastreamento. O histórico de solicitações no Admin faz parte do MVP. Para esse recorte, use a [execução local](README.md#executar-localmente) sem configuração de envio externo.

A publicação acrescenta PWA e **Web Push real opcional**, fora do recorte original. Depende de configuração, suporte e permissão; falhar no push não desfaz o contato. Não ativá-lo em um navegador não impede avisos em outros aparelhos da operação compartilhada.

## 8. Registro de retorno e contestação · B11

**Implementado; em validação para publicação.** O [briefing B11](docs/product/briefing-finalizacao-contato.md) define sete resultados. Deslizar abre o drawer; somente Registrar grava a escolha. Comentário e observação têm até 500 caracteres, com espaços externos removidos, e são obrigatórios em Outro motivo.

- Contato realizado: **Atendido**, conversa declarada pelo entregador, sem exigir solução da entrega.
- A Loja não precisa mais do retorno: **Dispensado**, sem contar como conversa.
- Loja não atendeu; Responsável indisponível; Problema com o telefone; Esse pedido não é comigo; Outro motivo: **Pendente**. Não reiniciar o contador de espera nem afirmar uma ligação quando houver apenas impedimento.
- Após salvar, avançar ao próximo pendente, ignorando o recém-registrado quando houver outro. O único pendente continua em foco; o último encerrado leva ao vazio de tudo em dia. Recentes distingue os dois estados finais.
- A Loja recebe aviso no app sem perder rascunho ou foco. Somente ela reabre Atendido ou Dispensado em até **24 horas corridas inclusivas** do encerramento mais recente, com motivo. Reabrir preserva identidade e histórico; nova finalização renova o prazo.
- O Admin vê os três estados, histórico, CSV, contatos que já tiveram reabertura e responsabilidade a conferir. A conferência do vínculo acontece fora do Chama.

Cada contato tem versão; cada operação aceita possui recibo e evento estável. Respostas incertas exigem consulta antes de tentar novamente. O protocolo 2 exige recarga dos consumidores antigos e desativa a antiga rota de confirmação.

B05 integra B11; aceite bilateral B09 permanece histórico. Sem expediente, comprovação de ligação, reencaminhamento automático ou nova infraestrutura. Demais propostas estão no [backlog](docs/entrega-chama/backlog-produto.md).
