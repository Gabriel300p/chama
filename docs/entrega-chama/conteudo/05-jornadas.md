# Jornadas e responsabilidades

## Revisão atual · Marco 02 v0.5

[Consultar produto e arquitetura no Notion](https://app.notion.com/p/419e735a39f68136b531c5fa661f63e3). Padrão aprovado por Gabriel; novos diagramas, jornadas e matrizes para revisão. Textos e imagens v0.3 abaixo são referência da revisão anterior. A apresentação final permanece posterior.

**Entrega 02 · v0.3 · para revisão de Gabriel.**

## Revisão vigente · v0.3

Gabriel rejeitou Brasa e Sinal e pediu para adiar as telas. A loja é **web desktop responsiva**, o entregador é **PWA orientado ao celular** e o Admin é **web desktop responsivo**. A base de componentes será **shadcn/ui**, aproveitando os componentes já presentes no Chama e a arquitetura de referência da B-Boss. A pesquisa e os estudos rejeitados ficam como histórico; não há direção visual aprovada.

O trabalho atual concentra produto, fluxos, matrizes, contratos e referência arquitetural. O logo permanece na exploração paralela. O limite semanal do Paper mantém a sincronização visual parcial.



## Jornada integrada proposta

| Etapa | Loja | Entregador | Operação | Evidência esperada |
| --- | --- | --- | --- | --- |
| Preparar | Preenche referência, telefone e mensagem | Consulta suas pendências | Enxerga o cenário | Rascunho local, ainda sem solicitação |
| Solicitar | Confirma envio válido | Recebe aviso interno simulado | Novo contato aparece | Registro criado, identificador e horário |
| Reconhecer | Acompanha pendência | Lê contexto e escolhe contato | Identifica espera e responsável | Mesmo registro nos três recortes |
| Retornar | Aguarda ligação | Abre discador; conversa acontece fora do app | Acompanha situação | Discador aberto não comprova ligação |
| Apoiar, se necessário | Vê “Operação avisada” | Solicita apoio uma vez | Registra ciência uma vez | Apoio e ciência com horário e ator |
| Confirmar | Vê “Atendida” | Confirma que conversou | Consulta mudança e histórico | Atendimento confirmado pelo entregador |

## Blueprint do serviço

| Camada | Solicitar | Reconhecer e retornar | Apoiar | Confirmar |
| --- | --- | --- | --- | --- |
| Ações visíveis | Loja preenche e envia | Entregador lê e abre telefone | Entregador pede apoio; Admin registra ciência | Entregador confirma; loja acompanha |
| Sistema | Valida e registra no mock | Disponibiliza aviso e atualiza consultas | Registra sinais paralelos | Atualiza atendimento e evento |
| Trabalho fora do app | Contexto da ocorrência na loja | Ligação e conversa | Ajuda operacional fora do produto, sem promessa de chat | Solução da entrega continua fora do escopo |
| Regra | Referência livre e vínculo fixo | Seleção preservada | Admin não confirma a conversa | Só confirmação explícita encerra pendência |
| Falha e recuperação | Dados preservados para tentar novamente | Consulta desatualizada é identificada | Falha não gera ciência antecipada | Cancelar ou falhar mantém pendente |

O blueprint representa a proposta de serviço. Não contém emoções, tempos médios ou práticas observadas inventadas. A linha entre sistema e conversa externa evita atribuir ao produto uma evidência que ele não tem.

## Responsabilidade por ação

| Ação | Loja | Entregador | Admin |
| --- | --- | --- | --- |
| Criar solicitação | Própria loja | Não | Não |
| Ver contexto | Próprios contatos | Loja vinculada | Todos do cenário |
| Ver telefone da loja | Próprio telefone | Para retorno | Identificado como telefone de retorno |
| Ver telefone interno do entregador | Não | Contexto próprio, se necessário | Distinto do telefone da loja |
| Confirmar conversa | Não | Próprios contatos pendentes | Não |
| Pedir apoio | Não | Uma vez por contato pendente | Não |
| Registrar ciência | Não | Não | Uma vez por pedido |
| Pausar/retomar | Acompanha efeito | Acompanha contatos anteriores | Uma loja por ação |

## Hipóteses de uso a observar

Reconhecimento sem vocabulário técnico; leitura em contexto de atenção dividida; distinção entre retorno e atendimento; consulta da operação sem gráficos decorativos. Essas hipóteses orientam as tarefas de avaliação, sem representar validação com usuários.

[Voltar à central](https://app.notion.com/p/419e735a39f6818ab6b1f74079c5b6de)
