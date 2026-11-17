# Chama · decisões de produto

**Responsável:** Gabriel Andrade · **Atualizado em:** 17/11/2026

Registro das escolhas adotadas para as pendências P01–P04 do [desafio](https://drive.google.com/file/d/1ItUDhsEGV5JfOsER3X8_MwW1Jv9NjNKq/view), com seus fundamentos e revisões. As hipóteses operacionais ainda precisam de validação com usuários.

## Decisões adotadas

| Pendência | Decisão | Fundamento |
| --- | --- | --- |
| **P01 · Atendimento** | O Entregador registra o resultado. Somente **Contato realizado** conta como Atendido; tentativas permanecem Pendentes e dispensa é um encerramento distinto. A Loja pode contestar o encerramento em até 24 horas. | Explicita o resultado declarado e permite corrigir um encerramento indevido, sem exigir aceite bilateral em todos os contatos. Abrir o discador não comprova conversa; conversar não comprova solução da entrega. |
| **P02 · Filtros do Admin** | Combinar status, busca, loja, entregador, período e identificação de contatos reabertos. | Oferece alternativas quando o código do pedido não está disponível e permite investigar exceções sem perder o contexto da operação. |
| **P03 · Estado vazio** | Informar ausência de pendências com ilustração e “Por aqui, tudo em dia.”, orientando que novos contatos aparecerão ali. Carregamento e falha têm estados próprios. | Distingue falta de demanda de indisponibilidade do serviço e informa o próximo evento esperado. |
| **P04 · Notificação** | No recorte do teste, aviso simulado dentro do app, com referência, mensagem e telefone de retorno. | Permite demonstrar o fluxo sem contratar ou configurar um canal externo. A Loja recebe a confirmação do registro; o Entregador acompanha os avisos no app. |

## Evolução das decisões

| Data | Revisão | Motivo |
| --- | --- | --- |
| **12/11** | Primeira versão com confirmação manual pelo Entregador e aviso interno simulado. | Tornar demonstrável o percurso completo entre os três perfis. |
| **16/11** | Estado da mesma aba substituído por API HTTP/SSE compartilhada. | Fazer a solicitação e suas alterações aparecerem entre apps e dispositivos. A operação continua em memória. |
| **16/11** | PWA e Web Push real opcional acrescentados à evolução pública. | Explorar o alcance fora do app. Essa evolução excede o recorte de notificação simulada do desafio; falha do push não desfaz o registro. |
| **17/11** | P01 ampliada pelo [registro de resultado e contestação — B11](docs/product/briefing-finalizacao-contato.md). | A confirmação simples não explicava tentativas sem resposta e não permitia à Loja corrigir um encerramento. Foi adotado relato com contestação, em lugar de aceite bilateral obrigatório. |
| **17/11** | [Comportamento das notificações](docs/product/notificacoes-entregador.md) consolidado. | Receber ou abrir um aviso não registra atendimento. A validação física de H01/H02/V02 permanece pendente. |

## Hipóteses para alinhamento com Produto

| Hipótese no protótipo | Validação pendente |
| --- | --- |
| Vínculos fictícios entre loja e entregador já definidos. | Quem mantém esses vínculos e como tratar divergências de responsabilidade na operação real. |
| Telefone de retorno informado pela Loja, sem verificar titularidade. | Como garantir que o número pertença a alguém disponível para atender. |
| Atenção após 15 minutos e contestação em até 24 horas. | Adequação à rotina das lojas, critérios de escalonamento e eventual SLA. |
| Aviso no app; Web Push opcional na evolução pública. | Dispositivos atendidos, permissões, confiabilidade e custo do canal. |

**Rastreabilidade:** [histórico das decisões](docs/product/historico-decisoes.md) · [especificação e critérios de B11](docs/product/briefing-finalizacao-contato.md) · [registro de implementação](docs/evidence/chama-retornos/README.md).
