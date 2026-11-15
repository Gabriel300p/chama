# Jornadas e blueprint

**J01–J03 / B01 · v0.5 · proposta para revisão.**

As jornadas são hipóteses de uso e tarefas previstas; não resultados de pesquisa observacional. Não há emoções, tempos médios, metas ou avaliações de satisfação inventados.

## J01 · Pessoa da loja

| Etapa | Tarefa | Informação necessária | Continuidade e risco a conferir | Artefato |
| --- | --- | --- | --- | --- |
| Entrar | Selecionar a própria loja | Identidade fictícia e vínculo predefinido | Não herdar dados de outra loja | F00 |
| Solicitar | Explicar a ocorrência e conferir retorno | Referência livre, mensagem e telefone | Pausa ou erro mantém rascunho | F01, F05 |
| Revisar repetição | Consultar pendente existente ou reenviar | Mesma referência pendente na mesma loja | Reenvio consciente é diferente de retry | F01.2, F01.3 do Marco 01 |
| Acompanhar | Entender se ainda aguarda retorno | Pendente, apoio solicitado e atendimento | Ciência não significa conversa concluída | F03, S01 |
| Continuar | Salvar contato habitual se desejar | Dados da preferência por loja/navegador | Agora não ou falha não desfaz pedido | F06 |

## J02 · Entregador

| Etapa | Tarefa | Informação necessária | Continuidade e risco a conferir | Artefato |
| --- | --- | --- | --- | --- |
| Reconhecer | Identificar a maior espera | Lista e destaque da loja vinculada | Não impor expansão da lista antes de ler | F02.1 |
| Escolher | Ler o contato que pretende retornar | Loja, referência, mensagem, espera e telefone | Novo aviso não troca seleção manual | F02.1 |
| Retornar | Abrir o discador e conversar | Telefone de retorno da loja | Voltar preserva contato; não inventar ligação realizada | F02.1 |
| Pedir apoio | Avisar operação quando necessário | Contato ainda pendente | Pedido único; ciência opcional | F03 |
| Confirmar | Declarar que a conversa ocorreu | Contato certo e resultado da confirmação | Cancelar/falhar mantém pendente | F02.2, A03 |
| Recuperar | Entender conexão e sessão | Última consulta identificada e aviso de mudança | Não tratar dado antigo como atual | F08 |

Uso do aparelho com o veículo parado permanece uma premissa do cenário, não uma observação de campo validada.

## J03 · Operação

| Etapa | Tarefa | Informação necessária | Continuidade e risco a conferir | Artefato |
| --- | --- | --- | --- | --- |
| Situar | Entender o cenário e a espera | Indicadores com recorte identificado | Não confundir total do cenário com resultado filtrado | F04.1 |
| Localizar | Combinar referência, status, loja e entregador | Filtros separados e quantidade de resultados | Combinação impossível fica vazia, sem ajuste silencioso | F04.1 |
| Inspecionar | Reconstituir o que aconteceu | Contexto, responsáveis, eventos, atores e horários | Ciência não comprova ajuda externa | F04.2, F03 |
| Reconhecer apoio | Registrar ciência quando cabível | Pedido existente e contato ainda pendente | Não atende pelo entregador; não repetir evento | F03 |
| Alterar disponibilidade | Pausar ou retomar uma loja | Loja correta, efeito e confirmação | Outras lojas e contatos anteriores permanecem | F05, S02 |
| Retornar | Continuar a consulta anterior | Busca, filtros, foco e posição | Não perder contexto depois do detalhe | F04.2 |

## B01 · Blueprint

O diagrama separa ações no produto, processamento, trabalho fora do aplicativo e recuperação. Apoio é uma etapa opcional e paralela. A conversa acontece fora do produto; solução da entrega continua fora do escopo. O aviso é interno e simulado. Não há chat ou push externo entregue como fato do sistema.

## Responsabilidade por ação

| Ação | Loja | Entregador | Operação |
| --- | --- | --- | --- |
| Criar solicitação | Da própria loja | Não | Não |
| Ver contexto | Próprios contatos | Loja vinculada | Todos do cenário |
| Ver telefone de retorno | Próprio contato | Para retornar à loja | Identificado pelo papel |
| Ver telefone interno do entregador | Não | Contexto próprio, se necessário | Distinto do telefone de retorno |
| Confirmar conversa | Não | Próprios contatos pendentes | Não |
| Pedir apoio | Não | Uma vez por contato pendente | Não |
| Registrar ciência | Não | Não | Uma vez por pedido enquanto pendente |
| Pausar/retomar | Acompanha efeito | Mantém acesso aos anteriores | Uma loja por ação |

Identidades fictícias demonstram isolamento e recorte de uso; esta matriz não representa autorização segura de produção já implementada.
