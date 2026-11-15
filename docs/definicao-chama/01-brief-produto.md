# Brief de produto

**Chama · v0.1 · para revisão · fontes S01/S02/S03 do índice.**

## Contexto e problema

A WeFind, empresa fictícia de entregas last-mile, atende lojas parceiras. Quando uma loja precisa falar com um entregador, procura seu celular pessoal. O cenário expõe o número do profissional e deixa a operação sem uma visão estruturada dos pedidos de contato e do atendimento.

O Chama organiza essa solicitação: a loja informa uma referência e um contato de retorno; o entregador recebe contexto; o coordenador acompanha os registros e suas mudanças. Uma solicitação é um pedido de conversa, não um pedido de entrega cadastrado.

## Objetivo e valor esperado

Permitir que cada público entenda o que precisa fazer e o que aconteceu com o contato. O resultado demonstrável é o fluxo compartilhado entre três experiências separadas, com registro efetivo no serviço mockado.

| Público | Situação de uso assumida | Necessidade | Resultado esperado |
| --- | --- | --- | --- |
| Operador da loja | Divide atenção com clientes e outras tarefas; usa portal web responsivo. | Solicitar contato sem procurar o número pessoal do entregador. | Envio curto, confirmação verdadeira e acompanhamento compreensível. |
| Entregador | Consulta o celular para retornar um contato; o dispositivo pode ir ao segundo plano ao abrir o discador. | Reconhecer quem aguarda, ler a mensagem e acessar o telefone da loja. | Retorno com contexto; confirmação consciente após conversar. |
| Coordenador | Acompanha contatos de várias lojas e entregadores pelo painel web. | Entender o momento atual e a sequência dos acontecimentos. | Identificar pendências, espera, responsáveis e pedidos de apoio. |

Estas descrições são hipóteses de contexto, não personas baseadas em entrevistas. Não foram definidos idade, renda ou nível de escolaridade.

## Resultados de usuário

- **Loja:** consigo pedir retorno sobre uma referência livre e entender se a solicitação está aguardando conversa ou já foi atendida.
- **Entregador:** consigo localizar o contato que espera há mais tempo, conversar com a loja e registrar que a conversa aconteceu.
- **Operação:** consigo localizar uma pendência, identificar seus participantes e reconstituir seus eventos sem depender de uma ligação externa.

## Proposta de experiência

Três apps da família Chama, com entradas e identidades de demonstração independentes. Os participantes compartilham os efeitos de negócio, sem um seletor global de papéis. Loja e Admin priorizam a web; o entregador tem PWA instalável. Android e iPhone serão referências de validação na implementação.

O cenário contém várias lojas e entregadores fictícios, com vínculo predefinido de uma loja por entregador. O código informado não consulta pedidos e não determina o destinatário. Telefones de loja e entregador são informações distintas.

## Significado de atendimento

**Atendido significa conversa realizada, declarada pelo entregador.** Não comprova solução do problema da entrega, satisfação da loja ou ocorrência técnica de ligação. Ler um aviso, abrir o discador, copiar o telefone ou solicitar apoio não muda o status de atendimento.

## Hipóteses e evidência necessária

| Hipótese | Como avaliar futuramente | Limite da conclusão |
| --- | --- | --- |
| Formulário único favorece quem divide a atenção. | Percorrer tarefa de criação; observar campos, erros, esforço e confirmação. | Revisão por IA/Gabriel não representa teste com operadores reais. |
| Destaque do contato mais antigo ajuda a priorizar. | Avaliar fila com vários contatos e seleção manual sem saltos de foco. | Não comprova redução de tempo operacional. |
| Painel de pendências e histórico aumenta clareza. | Pedir ao revisor que identifique responsável, estado e sequência de eventos. | Não demonstra ganho financeiro ou produtividade real. |
| Quinze minutos justificam atenção visual. | Comparar legibilidade e interpretação do destaque. | É limiar de demonstração, não SLA validado. |

## Sucesso e limites

O protótipo terá sucesso no aceite quando uma solicitação nova percorrer loja, entregador e Admin, preservando visibilidade por participante, distinção de telefones, confirmação manual e coerência do histórico. O plano detalhado está em [validação](07-plano-telas-validacao.md).

Redução de contatos repetidos, exposição de números e tempo de retorno são benefícios esperados a investigar; não existem metas quantitativas ou resultados medidos para esta evolução. A identidade selecionada no protótipo não constitui autenticação ou autorização de produção.
