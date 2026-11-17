# Decisões do Chama

Registro das hipóteses e escolhas feitas durante a construção. As regras fixas estão no [briefing do desafio](https://drive.google.com/file/d/1ItUDhsEGV5JfOsER3X8_MwW1Jv9NjNKq/view); aqui está o raciocínio adotado para completar o que ficou em aberto.

## Hipóteses de partida

- Cada loja já tem um entregador associado. Usei vínculos fictícios para permitir o envio direto sem inventar uma integração com pedidos.
- Quem solicita o retorno informa um telefone no qual consegue atender. O produto não verifica a titularidade desse número.
- As escolhas abaixo são hipóteses de produto; ainda não foram validadas com usuários.

## Decisões sobre as quatro pendências

**P01 · Quando encerrar a solicitação?** O Entregador declara a conversa pelo deslize direto; isso inicia Aguardando Loja. A Loja finaliza quando não precisa de outro retorno sobre o assunto. Sem decisão em 24 horas, o sistema encerra como Loja não confirmou. Essa finalização não declara a entrega concluída nem comprova ligação.

**P02 · Quais filtros oferecer?** Acrescentei busca, loja, entregador e período ao filtro de status, para o Admin localizar uma solicitação e recortar a operação sem percorrer a lista inteira.

**P03 · Como tratar o estado vazio?** Usei uma ilustração e a mensagem “Por aqui, tudo em dia.”, explicando que um novo pedido aparecerá ali; carregamento e falha têm estados próprios para não parecerem ausência de demanda.

**P04 · Como notificar?** Para o teste, escolhi um aviso simulado dentro do app: é simples de implementar, não exige provedor pago nem credenciais e mantém referência, mensagem e telefone no mesmo contexto. A Loja recebe a confirmação do registro; o Entregador precisa estar no app para acompanhar esse canal.

## Mudanças durante a construção

- **16/11 · Compartilhamento:** a memória da primeira versão, limitada à mesma aba, deu lugar à API HTTP/SSE para manter Loja, Entregador e Admin sincronizados entre dispositivos. Os dados continuam em memória, sem banco durável.
- **16/11 · Alcance dos avisos:** a evolução pública acrescentou PWA e Web Push real opcional. Isso vai além do recorte de notificação simulada do desafio; o aviso interno continua disponível sem configuração externa.
- **17/11 · Revisão de P01:** o gesto de confirmar não explica tentativas sem resposta nem permite corrigir um encerramento indevido. Implementamos o [registro de resultado e contestação pela Loja — B11](docs/product/briefing-finalizacao-contato.md). O fluxo foi publicado nos três apps em 17/11; a validação está no [registro da entrega](docs/evidence/chama-retornos/README.md).

- **17/11 · Revisão após a primeira entrega:** Gabriel rejeitou o formulário do Entregador e definiu retorno pelo deslize, com finalização, dispensa e reabertura pela Loja. O briefing vigente substitui a regra anterior; sua publicação está sendo validada na trilha da revisão.

## Como B11 funciona · revisão vigente

- O deslize salva diretamente e tira o contato da fila do Entregador. A solicitação passa a Aguardando Loja por até 24 horas corridas desde essa confirmação. O formulário de sete resultados foi retirado.
- A Loja finaliza com descrição opcional ou reabre com descrição obrigatória. Antes do retorno, pode dispensar com descrição obrigatória, sem contar conversa. Textos têm até 500 caracteres após trim.
- Sem decisão no prazo, o servidor encerra automaticamente, com o aviso Loja não confirmou e o horário da data limite original. Não é aceite da Loja.
- Somente a Loja reabre: durante a espera por sua decisão ou até 24 horas inclusivas de qualquer encerramento, inclusive automático e legado. Mantém ID, criação e histórico. O próximo deslize inicia outro prazo.
- Falhas preservam contexto e descrições; resposta incerta exige consulta. Sessão, versão e recibos impedem duplicidade e escrita antiga. Protocolo 3 orienta recarregar abas anteriores.
- Admin consulta os três estados, a origem do encerramento, reaberturas, histórico e CSV. Tempo até retorno usa o horário do entregador, sem incluir o tempo da decisão da Loja. Dispensa sem conversa não entra nessa média.
- A migração preserva o estado vivo. Encerramentos anteriores ficam como fluxo anterior, sem criar aceite nem espera retroativa. A memória compartilhada continua sem persistência de produção.

A [especificação completa](docs/product/briefing-finalizacao-contato.md) é a fonte vigente. A [primeira versão](docs/product/briefing-finalizacao-contato-v2-historico.md), rejeitada por Gabriel, fica apenas como histórico.

## O que levaria ao alinhamento com Produto

- Como manter os vínculos entre lojas e entregadores atualizados em uma operação real?
- Qual tempo de espera justifica atenção ou apoio do Admin? Os 15 minutos atuais são uma hipótese.
- O aviso fora do app precisa alcançar quais dispositivos, com qual custo e garantia de entrega?
- Os prazos de 24 horas para decisão e reabertura atendem à rotina das lojas?

O [histórico de decisões](docs/product/historico-decisoes.md) preserva as etapas anteriores e suas justificativas.
