# Decisões do Chama

Registro das hipóteses e escolhas feitas durante a construção. As regras fixas estão no [briefing do desafio](https://drive.google.com/file/d/1ItUDhsEGV5JfOsER3X8_MwW1Jv9NjNKq/view); aqui está o raciocínio adotado para completar o que ficou em aberto.

## Hipóteses de partida

- Cada loja já tem um entregador associado. Usei vínculos fictícios para permitir o envio direto sem inventar uma integração com pedidos.
- Quem solicita o retorno informa um telefone no qual consegue atender. O produto não verifica a titularidade desse número.
- As escolhas abaixo são hipóteses de produto; ainda não foram validadas com usuários.

## Decisões sobre as quatro pendências

**P01 · Quando considerar atendido?** Escolhi o relato explícito pelo Entregador no resultado Contato realizado: ele é quem pode declarar que retornou, enquanto leitura, tempo decorrido e abertura do discador não comprovam contato. Atendido não significa problema da entrega resolvido.

**P02 · Quais filtros oferecer?** Acrescentei busca, loja, entregador e período ao filtro de status, para o Admin localizar uma solicitação e recortar a operação sem percorrer a lista inteira.

**P03 · Como tratar o estado vazio?** Usei uma ilustração e a mensagem “Por aqui, tudo em dia.”, explicando que um novo pedido aparecerá ali; carregamento e falha têm estados próprios para não parecerem ausência de demanda.

**P04 · Como notificar?** Para o teste, escolhi um aviso simulado dentro do app: é simples de implementar, não exige provedor pago nem credenciais e mantém referência, mensagem e telefone no mesmo contexto. A Loja recebe a confirmação do registro; o Entregador precisa estar no app para acompanhar esse canal.

## Mudanças durante a construção

- **16/11 · Compartilhamento:** a memória da primeira versão, limitada à mesma aba, deu lugar à API HTTP/SSE para manter Loja, Entregador e Admin sincronizados entre dispositivos. Os dados continuam em memória, sem banco durável.
- **16/11 · Alcance dos avisos:** a evolução pública acrescentou PWA e Web Push real opcional. Isso vai além do recorte de notificação simulada do desafio; o aviso interno continua disponível sem configuração externa.
- **17/11 · Clareza dos avisos:** a [definição das notificações](docs/product/notificacoes-entregador.md) reúne o comportamento publicado e o roteiro físico de H01/H02/V02. Receber ou abrir não registra atendimento. A validação física segue pendente.
- **17/11 · Revisão de P01:** o gesto de confirmar não explica tentativas sem resposta nem permite corrigir um encerramento indevido. Implementamos o [registro de resultado e contestação pela Loja — B11](docs/product/briefing-finalizacao-contato.md). O fluxo foi publicado nos três apps em 17/11; a validação está no [registro da entrega](docs/evidence/chama-retornos/README.md).

## Como B11 funciona

- Deslizar abre o formulário; Registrar salva um dos sete resultados. Contato realizado fica Atendido; dispensa informada fica Dispensado; tentativas e impedimentos continuam Pendentes. Comentário e observação têm até 500 caracteres e são obrigatórios em Outro motivo.
- Somente a Loja reabre atendimento ou dispensa em até 24 horas corridas inclusivas do encerramento mais recente. Preservar identidade, histórico e espera desde a criação. Uma nova finalização inicia outra janela.
- Após salvar, o Entregador avança para outro pendente; o único pendente continua em foco atualizado. Falhas preservam os campos, e uma resposta incerta exige consulta antes de repetir. Ações antigas não sobrescrevem reaberturas.
- A Loja recebe aviso sem perder rascunho ou foco. O Admin consulta os três estados, histórico, CSV e contatos com reabertura; dispensa fica fora da quantidade de conversas e da média de atendimento. Divergência de responsabilidade é conferida com a operação fora do Chama.

## O que levaria ao alinhamento com Produto

- Como manter os vínculos entre lojas e entregadores atualizados em uma operação real?
- Qual tempo de espera justifica atenção ou apoio do Admin? Os 15 minutos atuais são uma hipótese.
- O aviso fora do app precisa alcançar quais dispositivos, com qual custo e garantia de entrega?
- A janela de 24 horas escolhida para contestação atende à rotina das lojas?

O [histórico de decisões](docs/product/historico-decisoes.md) preserva as etapas anteriores e suas justificativas.
