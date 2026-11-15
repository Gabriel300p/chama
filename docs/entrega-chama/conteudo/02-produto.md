# Produto e escopo

**Entrega 02 · v0.3 · para revisão de Gabriel.**

## Revisão vigente · v0.3

Gabriel rejeitou Brasa e Sinal e pediu para adiar as telas. A loja é **web desktop responsiva**, o entregador é **PWA orientado ao celular** e o Admin é **web desktop responsivo**. A base de componentes será **shadcn/ui**, aproveitando os componentes já presentes no Chama e a arquitetura de referência da B-Boss. A pesquisa e os estudos rejeitados ficam como histórico; não há direção visual aprovada.

O trabalho atual concentra produto, fluxos, matrizes, contratos e referência arquitetural. O logo permanece na exploração paralela. O limite semanal do Paper mantém a sincronização visual parcial.



## Problema e contexto

Uma mensagem isolada perde contexto, telefone e responsável. A pessoa da loja divide atenção com o atendimento presencial; o entregador consulta o celular entre outras tarefas, com o veículo parado; a operação acompanha vários contatos. A hipótese é que um pedido curto, dirigido ao responsável e com acompanhamento explícito reduza a necessidade de repetir contexto.

Esses contextos são premissas do projeto, não resultados de entrevistas. Não há pesquisa observacional nem métrica de impacto medida.

## Públicos e tarefas

| Público | Tarefa principal | Informação indispensável | Resultado compreensível |
| --- | --- | --- | --- |
| Loja | Pedir retorno e acompanhar | Referência, mensagem, telefone de retorno | Registro confirmado e situação atual |
| Entregador | Encontrar quem espera, ligar e confirmar conversa | Loja, referência, espera, mensagem e telefone | Confirmação explícita ou apoio solicitado |
| Operação | Localizar pendência e entender a sequência | Responsáveis, estado, maior espera, eventos | Ciência registrada ou disponibilidade alterada |

## Resultado esperado e medida futura

| Hipótese | Como avaliar na implementação | Sinal de problema |
| --- | --- | --- |
| Formulário curto reduz esforço | Concluir uma solicitação sem ajuda e explicar a confirmação | Procurar pedido ou destinatário sem necessidade |
| Destaque orienta prioridade | Identificar a maior espera e retornar ao contato após discador | Nova solicitação substituir a leitura em curso |
| Encerramento manual evita falsa conclusão | Distinguir abrir ligação de ter conversado | Interpretar tentativa de ligação como atendida |
| Operação consegue agir com contexto | Encontrar contato e reconstituir eventos | Confundir ciência, apoio e atendimento |

Não há metas numéricas de conversão, satisfação ou tempo de resposta inventadas. Atenção após 15 minutos é uma hipótese de demonstração, não SLA.

## Compromisso funcional

- Loja: formulário em uma página, dados de contato editáveis, acompanhamento, alerta de repetição, preferência local de contato e configuração de tema.
- Entregador: contato mais antigo em destaque, painel inferior de lista, seleção preservada, discador, confirmação, apoio e experiência PWA.
- Admin: resumo e lista, busca por referência, filtros separados de status/loja/entregador, detalhe/linha do tempo, atividade e pausa/retomada por loja.
- Compartilhado: cenário fictício com várias duplas exclusivas, erros recuperáveis, atualização e mudança de sessão claramente identificadas.

## Regras que a evolução preserva

| Regra | Compromisso |
| --- | --- |
| RN01 | Referência livre; validação local de preenchimento não consulta existência do pedido. |
| RN02 | Envio direto ao responsável predefinido, sem escolher entregador. |
| RN03 | Sucesso depende de registro no mock compartilhado. |
| RN04 | Aviso interno é explicitamente simulado. |
| RN05 | Admin consulta todos os contatos do cenário. |
| RN06 | Filtrar por status preserva os registros. |
| RN07 | Telefone interno do entregador é distinto do telefone de retorno da loja. |
| RN08 | Identidades de demonstração não são autenticação de produção. |
| RN09 | Cada público tem sua própria experiência, sem seletor global de papel. |

## Regras de preenchimento e comparação

| Campo | Regra funcional da evolução |
| --- | --- |
| Referência | Texto de 1–40 caracteres após remover espaços nas extremidades; “0” é válido. |
| Mensagem | Texto de 5–500 caracteres após remover espaços nas extremidades. |
| Nome | Opcional, até 60 caracteres após remover espaços nas extremidades. |
| Telefone | DDD + número, 10–11 dígitos; aceitar formatação usual na entrada. |

Repetição consciente compara literalmente a referência após remover espaços nas extremidades, somente entre contatos pendentes da mesma loja. Não converter em número, não retirar zeros à esquerda, não mudar maiúsculas/minúsculas nem remover espaços internos. Assim, “ 1042 ” equivale a “1042”; “001” não equivale a “1”; “ABC” não equivale a “abc”. Essa comparação não consulta ou valida existência de pedido. São limites herdados do piloto, registrados como base desta evolução.

## Fronteiras

Não inclui resolução da entrega, catálogo de pedidos, mapa, rota, rastreamento, chat, push externo, banco operacional, autenticação de produção, cadastro de participantes ou edição de vínculos. Deploy e infraestrutura continuam posteriores. A referência não comprova que um pedido existe.

## Prioridade e dependências

Primeiro: solicitar → disponibilizar contexto → conversar → confirmar → acompanhar. Apoio e pausa complementam esse ciclo e não substituem suas etapas. Telas foram adiadas; a biblioteca usará shadcn/ui como base. Logo e nova direção visual serão definidos posteriormente. Datas do desafio exigem alinhamento com o recrutador; não há prazo de projeto fabricado.

[Voltar à central](https://app.notion.com/p/419e735a39f6818ab6b1f74079c5b6de)
