# Regras, hipóteses e decisões — Chama

## 1. Origem e convenções

Fonte: [desafio-wefit_3.pdf](https://drive.google.com/file/d/1ItUDhsEGV5JfOsER3X8_MwW1Jv9NjNKq/view), consultado em 12/11/2026, especialmente as seções 2, 3, 7, 8 e 9.

- **Regra fixa:** exigência explícita do briefing, preservada na implementação.
- **Pendência:** assunto sem definição suficiente no briefing.
- **Proposta:** alternativa documentada para discussão; ainda não é uma decisão nem um requisito obrigatório.
- **Decisão adotada:** escolha registrada durante a construção, com justificativa e impactos.

Este documento é atualizado durante o trabalho. O conteúdo inicial veio do briefing; as decisões da primeira versão estão na seção 5, preservando as propostas e o histórico originais.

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

P01–P04 foram **decididas para a primeira versão**, na seção 5. A tabela abaixo preserva as propostas iniciais para rastrear a evolução; não indica aprovação externa das escolhas.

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

Decisões de implementação adotadas em 12/11/2026 no pedido de primeira versão. São hipóteses do protótipo, abertas à avaliação de produto.

| ID | Decisão adotada e justificativa | Impacto verificável |
| --- | --- | --- |
| P01 | Somente o Entregador confirma atendimento após retornar o contato, em diálogo com confirmação/cancelamento. Admin acompanha; não reabre nem atende pelo Entregador. | Ler um aviso, copiar telefone ou esperar não muda status. Confirmar atualiza as três visões. |
| P02 | Status, busca parcial por referência/código/nome/loja sem distinguir maiúsculas e período de criação (toda a sessão ou hoje no fuso local). Filtros se combinam na URL. | Limpar filtros recupera a lista; busca vazia não exclui registros. |
| P03 | Estado inicial “Nenhuma solicitação recebida”, com orientação sobre novos avisos; filtro sem resultados tem mensagem diferente. | O primeiro envio substitui o vazio por um cartão de contato. Falhas não são apresentadas como lista vazia. |
| P04 | Caixa de avisos dentro do aplicativo, explicitamente simulada. Criação do registro e do aviso ocorre na mesma operação. | Sem SMS, ligação, push, WhatsApp, credenciais ou requisição externa. Telefone pode ser copiado; o protótipo não realiza retorno real. |
| L01 | Um entregador fictício associado à operação da demonstração, definido nas configurações. | Referência livre não consulta pedidos nem altera o destino. Não há lista intermediária de entregadores. |
| L02 | Admin altera nome da loja, nome/telefone interno do entregador e disponibilidade para novos contatos. | Novos registros capturam o novo contexto; anteriores preservam o contexto original. Pausar bloqueia novos envios sem apagar contatos; retomar permite enviar. |
| L03 | Referência obrigatória de 1–40 caracteres, mensagem de 5–500 caracteres e telefone brasileiro com DDD de 10–11 dígitos. Nome é opcional, até 60 caracteres; sem nome usa-se a loja. | Valida-se preenchimento/formato, nunca existência de pedido ou titularidade de telefone. Pontuação telefônica é removida; texto alfabético não é aceito. |
| L04 | Rotas `/`, `/entregador`, `/admin` e `/configuracoes`, com seletor de perfil para demonstração. | Informações próprias por visão; seleção de perfil não é autenticação. O protótipo não é uma fronteira de autorização para produção. |
| L05 | Um serviço em memória e assinatura por `useSyncExternalStore`, compartilhado pelas rotas na mesma instância/aba. | Navegar pelo seletor preserva dados. Abas/dispositivos independentes não sincronizam. Sem servidor de dados ou banco. |
| L06 | Botão de envio desabilitado durante a operação; sucesso após criação; erro mantém campos. Pausa e validação inválida não criam registros/avisos. | Duplo clique comum gera um registro, verificado no navegador. Reenvio intencional posterior pode criar outro contato; não se faz deduplicação por conteúdo. Reinício invalida operações em voo. |
| L08 | Sessão começa vazia. “Preencher com dados de exemplo” só preenche o formulário; enviar é uma ação separada. Recarregar apaga dados/configurações. Reinício explícito exige confirmação. | Nada é persistido entre sessões, e não há números operacionais fictícios na interface. |

L07 permanece pendente de alinhamento com a pessoa recrutadora: não assumimos um prazo ou uma interpretação para os dois horizontes citados no briefing. A implementação usa IA na composição, código, testes e revisão visual; não houve validação humana externa das hipóteses.

Documentos associados: [primeira versão](docs/primeira-versao.md), [fluxos](docs/fluxos.md), [requisitos](docs/requisitos.md), [critérios de aceite](docs/criterios-aceite.md) e [design](DESIGN.md).

## 6. Histórico de decisões e alterações

| Data | Referência | Registro | Motivo/impacto |
| --- | --- | --- | --- |
| 2026-11-12 | Documentação inicial | Requisitos e regras extraídos do PDF; P01–P04 e L01–L08 registrados em aberto. | Permitir construção com rastreabilidade, sem apresentar hipóteses como regras já validadas. |

| 2026-11-12 | Primeira versão | P01–P04 e L01–L06/L08 decididas; três perfis, serviço em memória e configurações implementados. | Tornar demonstrável o fluxo completo; L07 permanece em aberto. |

Para novas entradas: informar data, referência, decisão anterior quando houver, nova decisão, justificativa e impacto. Preservar o histórico mesmo quando a escolha anterior for substituída.
