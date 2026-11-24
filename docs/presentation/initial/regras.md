# Regras, hipóteses e decisões — Chama

## 1. Origem e convenções

Fonte: [desafio-wefit_3.pdf](https://drive.google.com/file/d/1ItUDhsEGV5JfOsER3X8_MwW1Jv9NjNKq/view), consultado em 12/11/2026, especialmente as seções 2, 3, 7, 8 e 9.

- **Regra fixa:** exigência explícita do briefing, preservada na implementação.
- **Pendência:** assunto sem definição suficiente no briefing.
- **Proposta:** alternativa documentada para discussão; ainda não é uma decisão nem um requisito obrigatório.
- **Decisão adotada:** escolha registrada durante a construção, com justificativa e impactos.

Este documento deve ser atualizado durante o trabalho, conforme solicitado no teste. Seu conteúdo inicial foi extraído do briefing; nenhuma decisão funcional foi adotada nesta etapa de documentação.

## 2. Regras de negócio fixas

Os identificadores originais foram preservados. As descrições abaixo sintetizam as regras da seção 8 do PDF.

| ID | Regra | Consequência para o produto |
| --- | --- | --- |
| RN01 | O código do pedido é uma referência livre, sem consulta ou validação de existência em base. | Não exigir pedido previamente cadastrado nem usar sua existência como condição de envio. Obrigatoriedade e limites do campo são uma definição separada, em L03. |
| RN02 | A solicitação gera a notificação diretamente para o entregador. | Não apresentar lista intermediária para escolher um entregador. O vínculo de destino ainda precisa da decisão L01. |
| RN03 | O envio cria um registro real no serviço mockado compartilhado. | Entregador e Admin leem a mesma solicitação criada pelo Solicitante; uma mudança de tela isolada não satisfaz a regra. |
| RN04 | O Entregador deve ser notificado da solicitação. | Escolher e justificar o canal em P04; o envio é sempre simulado. |
| RN05 | O Admin lista todos os contatos solicitados/mensagens disparadas e seu atendimento. | Cada solicitação precisa indicar se foi atendida ou não. |
| RN06 | O Admin pode filtrar a lista, pelo menos por status. | Disponibilizar o filtro de atendimento; filtros adicionais dependem de P02. |
| RN07 | Telefone do entregador e telefone do solicitante são dados distintos. | O primeiro é interno e visível no Admin; o segundo aparece na notificação para retorno. Não reutilizar um campo para os dois papéis. |
| RN08 | Login é opcional no teste. | O fluxo principal pode funcionar sem autenticação. |
| RN09 | As visões dos três perfis ficam separadas. | Cada perfil tem sua própria tela/contexto, com informações e ações pertinentes. |

Restrições adicionais da seção 2: notificações sem envio real; sem banco ou persistência entre sessões; sem confirmação automática de atendimento; sem histórico/avaliação do entregador ou mapas/rastreamento. O registro operacional exigido no Admin continua fazendo parte do MVP.

## 3. Pendências propositais do briefing

Todas as linhas estão **em aberto**. As sugestões permitem discutir alternativas concretas e não indicam aprovação.

| ID | Pergunta do briefing | Proposta inicial e justificativa | Impactos se adotada |
| --- | --- | --- | --- |
| P01 | O que define que uma solicitação foi atendida? | Marcação manual pelo Entregador após o retorno de contato. Reconhece uma ação humana e evita presumir atendimento por leitura, envio ou tempo decorrido. | Definir ação de confirmação, responsável e momento; refletir o novo status no Admin. A participação do Admin e a possibilidade de reabrir continuam por definir. |
| P02 | Que filtros o Admin tem além de status? | Busca por código do pedido e filtro por período de criação, para localizar um contato e acompanhar a operação de um intervalo. | Definir correspondência da busca, limites do período e combinação com status. Priorizar o filtro obrigatório antes dos adicionais. |
| P03 | Como é o estado vazio do Entregador? | Mensagem “Nenhuma solicitação recebida”, com orientação de que novos contatos aparecerão ali. Evita confundir ausência de demanda com erro. | Distinguir ausência inicial, lista sem pendentes e falha de carregamento. |
| P04 | Qual é o canal de notificação? | Notificação dentro da aplicação, simulada. Permite demonstrar a entrega sem credenciais, custo de provedor ou uso de telefone pessoal; o Solicitante recebe confirmação e o Entregador vê o contato no próprio produto. | Exige que o Entregador esteja no aplicativo. Em uso real, alcance fora da aplicação precisaria ser validado. Não usar SMS, push ou WhatsApp reais. |

## 4. Lacunas adicionais e hipóteses

| ID | Lacuna | Hipótese/proposta para avaliação | O que precisa ser definido |
| --- | --- | --- | --- |
| L01 | Como determinar o entregador sem validar o pedido e sem lista de escolha? | Um entregador fictício previamente associado ao contexto da loja/sessão de demonstração. O código permanece apenas uma referência. | Confirmar a regra de associação e como demonstrá-la. Não inventar consulta a uma base de pedidos ou derivar telefone a partir do código. |
| L02 | Quais configurações o Admin pode alterar? | Começar com configurações relacionadas ao canal simulado e ao contexto fictício de atendimento, caso façam sentido após L01/P04. | Definir campos, valores permitidos e efeito observável. A existência da área é obrigatória; esses campos são apenas sugestão. |
| L03 | Quais campos do formulário são obrigatórios e quais validações locais existem? | Código de referência, telefone de retorno e mensagem, com orientações claras. Nome do solicitante/loja pode facilitar identificação, mas não é exigência explícita. | Obrigatoriedade, formatos, limites e mensagens. Distinguir preenchimento/formato de consulta de existência do pedido, proibida como exigência pela RN01. |
| L04 | Como navegar entre os perfis sem login? | Entrada de demonstração com seleção de perfil e páginas separadas. | Forma de troca e contexto fictício. Separação visual não equivale a autorização real. |
| L05 | O compartilhamento deve funcionar também em abas distintas? | Navegação entre perfis na mesma instância, mantendo os dados em memória, atende a uma demonstração básica. | Confirmar se múltiplas abas são necessárias. Não prometer sincronização entre abas/dispositivos sem implementá-la. |
| L06 | Como tratar reenvio, duplicidade e falha de notificação? | Evitar múltiplos envios durante uma operação; preservar os campos quando houver erro. | Política de repetição, consistência entre registro e notificação e mensagem de recuperação. Falha de entrega não significa atendimento. |
| L07 | Qual prazo deve orientar o planejamento? | O PDF menciona 7 dias corridos para entrega e 2 horas para construção. | Confirmar com a pessoa responsável se as 2 horas são uma sessão específica e como entram a apresentação e os 15 minutos de uso. Não tratar as duas indicações como equivalentes. |
| L08 | Como a sessão começa e termina? | Coleção vazia no início para evidenciar a solicitação criada na demonstração. | Uso de dados iniciais, reinício e comportamento ao recarregar. Não exigir persistência entre sessões. |

As lacunas orientam o alinhamento e as escolhas durante a construção; não impedem documentar os requisitos explícitos. Não constituem autorização para aumentar o escopo do MVP.

## 5. Decisões adotadas

Nenhuma decisão funcional adotada até a criação desta documentação. Ao decidir uma pendência, registrar aqui o ID, a escolha, a justificativa e os documentos afetados; atualizar também seu status nas seções anteriores.

## 6. Histórico de decisões e alterações

| Data | Referência | Registro | Motivo/impacto |
| --- | --- | --- | --- |
| 2026-11-12 | Documentação inicial | Requisitos e regras extraídos do PDF; P01–P04 e L01–L08 registrados em aberto. | Permitir construção com rastreabilidade, sem apresentar hipóteses como regras já validadas. |

Para novas entradas: informar data, referência, decisão anterior quando houver, nova decisão, justificativa e impacto. Preservar o histórico mesmo quando a escolha anterior for substituída.
