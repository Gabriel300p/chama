# Fluxos e estados — Chama

> **Documento histórico:** veja a [primeira versão](../primeira-versao.md) e suas escolhas na seção 5 do [histórico de decisões](historico-decisoes.md). As seções abaixo preservam a especificação original. Para o comportamento da entrega, consulte as [regras vigentes](../../regras.md).

Fonte: [briefing da WeFit](https://drive.google.com/file/d/1ItUDhsEGV5JfOsER3X8_MwW1Jv9NjNKq/view), seções 1, 2 e 7–9. Referências: [requisitos](requisitos.md), [regras vigentes](../../regras.md) e [critérios de aceite](criterios-aceite.md).

Os fluxos descrevem comportamento esperado, ainda não implementado. O que depende de uma decisão é indicado pelo ID da pendência. Não fixam URLs, arquitetura de backend ou layout.

## 1. Fluxo integrado obrigatório

1. O Solicitante entra na sua visão e informa a referência do pedido e os dados de contato definidos para o formulário.
2. Ao enviar, o serviço mockado registra a solicitação e gera diretamente a notificação simulada para o entregador associado ao contexto.
3. O Solicitante recebe feedback do resultado da operação. A aparência de sucesso não substitui a criação do registro.
4. Ao acessar sua visão na mesma sessão, o Entregador encontra a solicitação com referência, contato do solicitante e mensagem.
5. Ao acessar sua visão, o Admin encontra o mesmo contato na lista, inicialmente sem atendimento registrado.
6. O atendimento é confirmado segundo a decisão P01, por uma ação explícita compatível com a exclusão de confirmação automática.
7. O Admin passa a ver a solicitação como atendida; o filtro por status deve refletir essa alteração.

A associação do entregador depende de L01. Não inserir seleção intermediária nem verificação de existência do pedido para resolver essa lacuna. O mecanismo de compartilhamento entre abas depende de L05; o mínimo aqui é a continuidade dentro da instância demonstrada.

## 2. Solicitante

| Etapa | Ação/necessidade | Resultado esperado |
| --- | --- | --- |
| Entrada | Acessar a visão de solicitação. | Apenas tarefas e dados pertinentes ao Solicitante. |
| Preenchimento | Informar referência e dados necessários ao retorno. | Orientação sobre os campos; obrigatoriedade e validação local definidas em L03. |
| Envio | Pedir contato. | Registro compartilhado e geração direta da notificação, sem escolha intermediária. |
| Resultado | Entender se a solicitação foi registrada. | Feedback coerente com o estado do serviço. Telefone pessoal do entregador permanece interno. |

Tratamentos sugeridos, sujeitos a L03/L06: indicar envio em andamento, impedir duplo clique durante o envio, manter os campos em caso de erro e permitir nova tentativa. Não exigir que o código exista em uma base.

## 3. Entregador

1. Acessar exclusivamente a visão do Entregador.
2. Receber/encontrar o aviso simulado pelo canal definido em P04.
3. Ler referência do pedido, telefone do solicitante e mensagem.
4. Ter os dados necessários para realizar o retorno. O teste não exige ligação ou mensagem externa real.
5. Confirmar atendimento somente se P01 atribuir essa ação ao Entregador; refletir a alteração no estado compartilhado.

O telefone mostrado para retorno pertence ao Solicitante. Ler a notificação ou iniciar uma ação de contato não confirma automaticamente que houve atendimento.

### Estados a especificar

| Estado | Comportamento esperado/decisão necessária |
| --- | --- |
| Sem solicitações recebidas | Definir conteúdo em P03; distinguir ausência de dados de erro. |
| Com solicitações | Exibir dados necessários ao retorno no contexto do destinatário. |
| Sem solicitações pendentes | Se houver lista por atendimento, não comunicar equivocadamente que nunca houve solicitações. Depende de P01/P03. |
| Falha de leitura ou atualização | Feedback e possibilidade de recuperação, conforme tratamento definido na construção. Não comunicar atendimento salvo se a alteração falhou. |

## 4. Admin

### Acompanhar e filtrar

1. Abrir a visão administrativa e consultar todos os contatos solicitados/mensagens disparadas.
2. Identificar a referência e o status de atendimento de cada solicitação.
3. Consultar o telefone interno do entregador sem confundi-lo com o telefone do solicitante.
4. Filtrar por status para ver atendidas ou não atendidas.
5. Remover o filtro para recuperar a listagem completa. A nomenclatura do controle fica para a interface.
6. Usar filtros adicionais somente quando P02 estiver decidido.

Se P01 atribuir confirmação ao Admin, incluir sua ação neste fluxo. Não criar esse poder implicitamente.

### Configurações

1. Acessar a área de configurações dentro do contexto administrativo.
2. Visualizar e alterar os parâmetros definidos em L02.
3. Observar feedback e o efeito previsto para a alteração durante a sessão.

Os campos ainda não foram definidos; uma tela sem efeito funcional não demonstra configuração. A verificação dessa parte depende da especificação de L02.

### Estados da listagem

| Estado | Comportamento esperado |
| --- | --- |
| Nenhuma solicitação | Informar ausência de registros. |
| Com registros | Exibir a listagem e o status de cada solicitação. |
| Nenhum resultado no filtro | Informar que não há correspondências e permitir rever o filtro. Não apagar registros do serviço. |
| Erro | Distinguir falha de leitura da ausência de contatos. Não apresentar lista vazia como se a leitura tivesse sido bem-sucedida. |

## 5. Ciclo de atendimento

| Situação | Evento | Resultado |
| --- | --- | --- |
| Solicitação ainda inexistente | Envio registrado com sucesso | Solicitação existe, ainda não atendida; notificação simulada gerada. |
| Solicitação não atendida | Geração ou leitura da notificação, passagem do tempo | Continua não atendida. |
| Solicitação não atendida | Confirmação conforme P01 | Solicitação atendida, refletida no Admin. |
| Solicitação atendida | Tentativa de reabrir ou confirmar novamente | Política ainda não definida; registrar antes de implementar. |

“Em envio”, “notificação lida” e “notificação gerada” não são substitutos do status de atendimento. O briefing exige distinguir atendimento ou ausência dele; estados técnicos adicionais são escolhas de implementação.

## 6. Continuidade e limites da demonstração

- Trocar de visão durante a sessão deve manter o registro compartilhado e permitir demonstrar seus efeitos.
- Cada perfil vê suas próprias tarefas e informações, mesmo que exista um mecanismo de alternância para avaliação.
- Recarregamento, reinício e eventual sincronização entre abas precisam seguir as decisões L05/L08. Não se exige persistência entre sessões.
- Todos os dados e notificações são fictícios. A demonstração não deve depender de contas, telefones reais ou serviços externos de envio.
