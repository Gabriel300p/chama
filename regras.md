# Decisões do Chama

Registro das hipóteses e escolhas feitas durante a construção. As regras fixas estão no [briefing do desafio](https://drive.google.com/file/d/1ItUDhsEGV5JfOsER3X8_MwW1Jv9NjNKq/view); aqui está o raciocínio adotado para completar o que ficou em aberto.

## Hipóteses de partida

- Cada loja já tem um entregador associado. Usei vínculos fictícios para permitir o envio direto sem inventar uma integração com pedidos.
- Quem solicita o retorno informa um telefone no qual consegue atender. O produto não verifica a titularidade desse número.
- As escolhas abaixo são hipóteses de produto; ainda não foram validadas com usuários.

## Decisões sobre as quatro pendências

**P01 · Quando considerar atendido?** Escolhi a confirmação explícita pelo Entregador depois da conversa: ele é quem pode declarar que retornou, enquanto leitura, tempo decorrido e abertura do discador não comprovam contato. Atendido não significa problema da entrega resolvido.

**P02 · Quais filtros oferecer?** Acrescentei busca, loja, entregador e período ao filtro de status, para o Admin localizar uma solicitação e recortar a operação sem percorrer a lista inteira.

**P03 · Como tratar o estado vazio?** Usei uma ilustração e a mensagem “Por aqui, tudo em dia.”, explicando que um novo pedido aparecerá ali; carregamento e falha têm estados próprios para não parecerem ausência de demanda.

**P04 · Como notificar?** Para o teste, escolhi um aviso simulado dentro do app: é simples de implementar, não exige provedor pago nem credenciais e mantém referência, mensagem e telefone no mesmo contexto. A Loja recebe a confirmação do registro; o Entregador precisa estar no app para acompanhar esse canal.

## Mudanças durante a construção

- **16/11 · Compartilhamento:** a memória da primeira versão, limitada à mesma aba, deu lugar à API HTTP/SSE para manter Loja, Entregador e Admin sincronizados entre dispositivos. Os dados continuam em memória, sem banco durável.
- **16/11 · Alcance dos avisos:** a evolução pública acrescentou PWA e Web Push real opcional. Isso vai além do recorte de notificação simulada do desafio; o aviso interno continua disponível sem configuração externa.
- **17/11 · Revisão de P01:** o gesto de confirmar não explica tentativas sem resposta nem permite corrigir um encerramento indevido. Definimos o [registro de resultado e contestação pela Loja — B11](docs/product/briefing-finalizacao-contato.md) para a próxima fase. O briefing está fechado; esse fluxo ainda não foi implementado nos apps.

## O que levaria ao alinhamento com Produto

- Como manter os vínculos entre lojas e entregadores atualizados em uma operação real?
- Qual tempo de espera justifica atenção ou apoio do Admin? Os 15 minutos atuais são uma hipótese.
- O aviso fora do app precisa alcançar quais dispositivos, com qual custo e garantia de entrega?
- A janela de 24 horas proposta para contestação atende à rotina das lojas?

O [histórico de decisões](docs/product/historico-decisoes.md) preserva as etapas anteriores e suas justificativas.
