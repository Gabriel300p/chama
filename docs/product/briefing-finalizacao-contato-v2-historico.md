> **Histórico superado em 17/11/2026.** Gabriel rejeitou esta experiência após a primeira publicação. O drawer com sete resultados não é a regra atual. Consulte o [briefing vigente](briefing-finalizacao-contato.md). Evidências desta versão são históricas.

# Registro de retorno e contestação · B11

Situação: **Publicado · 17/11/2026**. Alinhamento com Gabriel em **17/11/2026**. Após a documentação e o dimensionamento, Gabriel autorizou construir e publicar esta fase. Este documento mantém as decisões de produto; a validação e a publicação são registradas em [evidências B11](../evidence/chama-retornos/README.md).

## 1. Necessidade desta fase

Hoje, a confirmação do entregador encerra uma solicitação sem registrar resultados alternativos, como uma tentativa sem resposta ou um impedimento. A Loja não dispõe de um caminho para contestar uma confirmação indevida. O Admin acompanha o estado final, mas não encontra esses acontecimentos estruturados.

A revisão deve dar significado ao gesto, tornar tentativas e impedimentos visíveis e permitir corrigir um encerramento. O fluxo deve continuar curto: um drawer com resultado e comentário, sem aceite obrigatório da Loja em todos os contatos.

O benefício esperado é melhorar a compreensão e a possibilidade de correção dos registros. Essa expectativa ainda precisa ser validada com pessoas dos três perfis; documentação e testes técnicos não demonstram benefício operacional.

## 2. Decisões de negócio

- **Atendido:** o entregador declara que conversou com a Loja. Isso não exige resolver o problema da entrega.
- **Pendente:** ainda é necessário obter o retorno. Registrar uma tentativa ou impedimento não encerra a solicitação.
- **Dispensado:** o entregador informa que a Loja não precisa mais do retorno. É um estado final próprio, separado de Atendido.
- A confiança adotada é o relato do entregador com possibilidade de contestação pela Loja. Abrir o discador, deslizar ou escrever um comentário não comprova automaticamente uma ligação.
- Somente a Loja pode reabrir um contato encerrado. Entregador e Admin não desfazem o encerramento por conta própria.
- Reabrir corrige um encerramento indevido do mesmo contato. Uma necessidade nova gera outra solicitação.
- A confirmação bilateral B09 permanece como alternativa histórica. Esta fase escolhe registro pelo entregador e contestação pela Loja.

## 3. Entregador · registrar o resultado

Deslizar abre um drawer identificado com pedido e Loja. O drawer pergunta como foi o contato, apresenta um select sem opção previamente marcada, um comentário e as ações Voltar e Registrar. O gesto de abrir esse painel não registra atendimento.

| Opção do select | Situação após registrar | Informação para acompanhamento |
| --- | --- | --- |
| Contato realizado | Atendido | Conversa declarada pelo entregador, horário e comentário, quando informado. |
| Loja não atendeu | Pendente | Tentativa sem resposta, horário e comentário, quando informado. |
| Responsável indisponível | Pendente | Houve tentativa, mas não foi possível tratar do assunto com a pessoa responsável. |
| Problema com o telefone | Pendente | Número incorreto, indisponível ou ligação que não completou. |
| Esse pedido não é comigo | Pendente | Divergência de responsabilidade a conferir com a operação. Não comprova erro no vínculo nem reencaminha o contato automaticamente. |
| A Loja não precisa mais do retorno | Dispensado | Dispensa informada pelo entregador, com horário e comentário, quando informado. |
| Outro motivo | Pendente | Impedimento descrito em comentário obrigatório. |

O comentário é opcional nas seis primeiras opções e obrigatório em Outro motivo. Uma escolha é obrigatória para registrar. Voltar ou fechar sem registrar não altera o contato.

Depois de o app salvar o registro, o drawer fecha, apresenta um retorno curto sobre o resultado e avança automaticamente para outro contato pendente. Havendo outras pendências, o contato recém-registrado é ignorado nessa escolha, preservando a ordem atual da fila. Isso não remove uma tentativa sem sucesso da fila.

Se houver apenas um contato e ele continuar pendente, ele permanece em foco, agora com o resultado e o horário visíveis. Se o último pendente for atendido ou dispensado, mostrar o estado de tudo em dia. Finalizados continuam consultáveis em Recentes, com indicação de Atendido ou Dispensado.

A mensagem original permanece disponível. A fila e o cartão mostram o último registro; o histórico preserva todos os anteriores. Tentativas são apresentadas como tentativas, enquanto divergências de responsabilidade e Outro motivo são impedimentos declarados, sem afirmar que houve ligação.

Falhas preservam resultado e comentário. Não mostrar sucesso nem avançar antes de salvar. Resposta incerta exige consultar o estado atual antes de repetir a ação; não criar fila offline ou repetição automática.

## 4. Loja · acompanhar e contestar

O acompanhamento deve comunicar quem declarou o resultado:

- Pendente: **Aguardando retorno**, com o último resultado, horário e comentário disponíveis. Exemplo: Gabriel tentou às 14h32 · Loja não atendeu.
- Atendido: **Retorno informado**, com a explicação de que o entregador informou que conversou e em qual horário.
- Dispensado: **Dispensado**, com a explicação de que o entregador informou que a Loja não precisava mais do retorno.

Quando houver atendimento ou dispensa e a Loja estiver com o app aberto, atualizar o registro e mostrar um toast com referência e acesso ao contato. Preservar rascunho e foco; não substituir o formulário em uso. Tentativas e impedimentos atualizam o acompanhamento e o histórico.

### Contestação do encerramento

A Loja pode reabrir um Atendido ou Dispensado em até **24 horas corridas**, contadas do encerramento mais recente. A mesma regra vale para os dois estados. Uma nova finalização após reabertura começa uma nova janela de contestação. Decorrido o prazo, uma nova necessidade usa outra solicitação; a correção anterior permanece no histórico.

Abrir a ação de contestar apresenta select de motivo e campo de observação. Motivo é obrigatório; observação é obrigatória em Outro motivo e opcional nas demais opções. O formulário explicita que a confirmação devolverá o contato às pendências.

Motivos previstos: Não recebi o retorno; Houve tentativa, mas não conseguimos conversar; Não solicitei a dispensa do retorno; Outro motivo. O último exige uma explicação não vazia. A ação de dispensa oferece a mesma possibilidade de correção do atendimento.

Confirmar a reabertura devolve o mesmo contato à fila do entregador, mostra a justificativa e preserva todos os eventos anteriores. Reabrir novamente um registro já pendente não cria outra reabertura. O motivo e a observação ficam disponíveis para Entregador, Loja e Admin.

## 5. Admin · acompanhar as exceções

- Mostrar os três estados em listagem, filtros, detalhes e exportação.
- Sinalizar contatos reabertos na lista e permitir filtrar os que tiveram reabertura, inclusive se já foram finalizados novamente.
- Destacar Esse pedido não é comigo como responsabilidade a conferir. O Admin verifica a situação com a operação fora do Chama; não há nova tela de troca de entregador nesta fase.
- Mostrar no detalhe resultado, horário, responsável pela declaração, comentário e sequência de tentativas, impedimentos, encerramentos e reaberturas.
- Contar Dispensados separadamente de Atendidos. Dispensas não entram na quantidade de conversas realizadas nem na média de tempo até confirmação.
- Uma reabertura devolve o registro às pendências e retira seu encerramento anterior dos indicadores de situação atual; o evento histórico permanece.

## 6. Tempo, compartilhamento e limites

Preservar o contador de espera desde a criação original. Tentativas e reaberturas não reiniciam esse contador. Os indicadores de período mantêm a referência de criação já adotada pelo produto; o histórico informa as datas reais de cada mudança.

As 24 horas são tempo decorrido, não horas úteis. Não cadastrar expediente nem estado de Loja aberta ou fechada. A pausa manual de novas solicitações pelo Admin não passa a representar horário de funcionamento nem suspende esse prazo.

As mudanças precisam ser reconhecidas pelos três apps por meio do estado compartilhado. Repetir uma mesma ação não pode duplicar eventos; uma confirmação antiga não pode sobrescrever uma reabertura posterior. Preservar os limites atuais da demonstração em memória, sem prometer histórico durável ou autenticação de produção.

## 7. Dimensionamento

**Documentação desta fase: porte P. Implementação: porte G.** São estimativas relativas de abrangência e integração, não prazos, horas, pontos de equipe ou orçamento. O porte G decorre da alteração do ciclo compartilhado nos três apps, e não da quantidade de campos no drawer.

| Frente | Entrega necessária | Porte relativo |
| --- | --- | --- |
| Documentação atual | Briefing, decisões, critérios, dimensionamento, ficha B11 e publicação da Central. | P |
| Estado compartilhado | Resultados e comentários, terceiro estado, encerramento, reabertura, eventos e proteção contra duplicidade e escrita desatualizada. | M |
| Entregador | Drawer, validação, feedback, avanço automático e consulta de registros anteriores. | M |
| Loja | Acompanhamento por resultado, aviso de encerramento, contestação com prazo e preservação do rascunho. | M |
| Admin | Sinalizações, filtro de reabertura, detalhes, exportação e indicadores com dispensa separada. | M |
| Integração e validação | Fluxo entre perfis, reconexão, concorrência, prazo e revisão de uso móvel. | M |

O porte global não é uma soma dos portes da tabela. A estimativa precisa ser revista ao planejar a implementação, confrontando os contratos e as versões dos consumidores que estiverem ativos naquele momento.

### Sequência adotada para a implementação

1. Ajustar o modelo de resultados, encerramentos e histórico no domínio e no serviço compartilhado, incluindo idempotência e proteção entre ciclos.
2. Integrar o registro do Entregador e o acompanhamento da Loja sobre os mesmos dados.
3. Integrar contestação e reabertura, com janela de 24 horas conferida no servidor.
4. Alinhar Admin, filtros, indicadores e exportação aos três estados e aos novos eventos.
5. Validar os três perfis juntos e publicar consumidores e API de forma coordenada, evitando clientes antigos diante do novo estado Dispensado.

Não publicar parcialmente um novo estado que os outros consumidores ainda não entendam. Entrega por frentes serve à construção e validação, não representa autorização para alterar isoladamente a operação compartilhada.

## 8. Critérios de aceite da implementação

- Deslizar apenas abre o drawer. Sem escolha, Registrar não conclui; Voltar não altera o contato.
- Cada uma das sete opções produz a situação prevista na tabela. Outro motivo recusa comentário vazio; as outras opções permitem ausência de comentário.
- Tentativa sem resposta e impedimento preservam a pendência, exibem o último resultado e avançam para outro contato quando houver. O único pendente permanece em foco atualizado.
- Atendimento e dispensa saem das pendências e aparecem em Recentes com situações diferentes. Finalizar o último contato apresenta o vazio de tudo em dia.
- Loja e Admin veem os mesmos registros, comentários e horários. O aviso de encerramento permite consultar o contato sem perder um formulário em preenchimento.
- Somente a Loja reabre. Validar atendimento e dispensa antes, no limite de 24 horas e após o prazo; no limite, a reabertura ainda é permitida.
- Reabertura preserva identidade e histórico, apresenta justificativa ao entregador e atualiza fila, filtros e indicadores. Um novo encerramento inicia outra janela de contestação.
- O filtro de contatos com reabertura continua encontrando um contato atendido ou dispensado novamente.
- Dispensados são separados de Atendidos nas consultas e nos indicadores. A média de confirmação considera somente o atendimento vigente, desde a criação original.
- Uma resposta perdida, clique repetido, reconexão ou ação antiga em outra aba não duplica eventos nem desfaz uma reabertura posterior.
- Falha ao salvar preserva os campos, explica o problema e não mostra sucesso nem avança.
- Drawer e controles funcionam por toque e teclado, com foco previsível, nomes acessíveis e movimento reduzido. Revisar textos longos e telas pequenas.

## 9. Limites e decisões de implementação

Esta etapa altera o domínio, a API e os três consumidores de forma coordenada, mantendo a demonstração em memória. Não acrescenta banco, autenticação ou canal externo. O Web Push existente mantém o comportamento atual; reabrir atualiza o estado compartilhado e não cria uma nova automação externa.

Comentários e observações aceitam até 500 caracteres após remover espaços externos. Os eventos têm ID estável, ator, horário, resultado/motivo e comentário; confirmações legadas são preservadas. Operações carregam identidade da sessão, ID de tentativa e versão esperada do contato. A mesma operação recupera o recibo; outra escrita desatualizada exige revisar o contato.

O protocolo 2 declara compatibilidade em leituras e eventos. Consumidores antigos recebem mensagem explícita para recarregar; a rota antiga de confirmação deixa de escrever. O handoff privado migra o snapshot anterior e, no formato novo, conserva também os recibos. Suspender escritas durante a troca e não fazer rollback que descarte eventos B11.

Ficam fora: horário de funcionamento, comprovação técnica de ligação, reencaminhamento pelo Admin, chat, IA, mapas e rastreamento. O porte G registra a abrangência desta implementação, sem representar prazo ou orçamento. A melhoria operacional ainda depende de observação com pessoas dos três perfis.

Origem: briefing e brainstorm com Gabriel em 17/11/2026, documentação no repositório e na Central, seguidos de autorização para implementar e publicar. Relações: B05 (correção incorporada), B09 (alternativa bilateral histórica), B04 (apoio humano mais amplo) e B02 (gestão de vínculos fora desta fase).
