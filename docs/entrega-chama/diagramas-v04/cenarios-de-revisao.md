# Cenários de revisão do conteúdo

**Marco 01 · v0.4. Revisão de especificação; não execução no aplicativo.**

| Cenário | Percurso esperado | Onde conferir |
| --- | --- | --- |
| Solicitação válida e inédita | Preencher → validar → ausência de repetição → enviar → criação confirmada → acompanhar pendente. | F01.1, F01.2, F01.3 |
| Loja já pausada | Informar pausa, manter rascunho e consulta dos anteriores; bloquear novo envio até retomada. | F01.2 e contexto da página F01 no Notion |
| Pausa depois da validação | Revalidar disponibilidade ao efetivar envio; recusa não apaga rascunho nem confirma sucesso. | F01.3 |
| Dados inválidos | Identificar os campos, focar o primeiro inválido após envio e permitir correção sem perder os outros dados. | F01.2 |
| Referência “0” | Aceitar texto válido; não tratar zero como ausência. | F01.2, nota de comparação |
| Mesma referência pendente na mesma loja | Apresentar a escolha entre consultar o existente e reenviar conscientemente. | F01.2 |
| Escolher consultar o repetido | Abrir contato existente e preservar rascunho; não criar outro registro. | F01.2 |
| Escolher enviar novamente | Seguir para F01.3 e criar nova solicitação quando confirmada; difere de repetir a mesma tentativa técnica. | F01.2 e F01.3 |
| Resposta incerta | Preservar os dados e informar incerteza; nova tentativa precisa reconhecer o mesmo envio. Não exibir sucesso sem confirmação. | F01.3 |
| Clique repetido | Bloquear novas ações durante processamento; não produzir criação ou evento extra pela repetição técnica. | F01.3, contrato de engenharia |
| Salvar contato falha ou “Agora não” | A solicitação já criada permanece válida; preferência é uma ação independente. | F01.1 e F01.3 |
| Conversa sem apoio ou ciência | Entregador pode confirmar diretamente após conversar; registro passa a atendido. | V00 |
| Apoio sem ciência | Solicitar apoio não altera o estado do contato e não impede posterior confirmação do entregador. | V00 e texto vigente de F03 |
| Apps independentes | Cada pessoa atua em sua experiência; não aparece seletor global de papel. Sessões, tema e identidade independentes continuam requisitos. | V00 e especificação E01/E15 v0.3 |

## Limites e pontos de atenção

O mock continua em memória. “Aviso interno simulado” não significa push externo entregue. Abrir o discador não comprova uma ligação realizada, e “conversa confirmada” não significa resolução da entrega.

Na implementação, definir o mecanismo que reconhece a mesma operação após resposta incerta. Este documento exige prevenção de duplicidade, mas não cria endpoint, formato de chave, política de retries ou garantia de persistência que o piloto não tem.

O F03 v0.3 apresenta ciência do Admin como uma etapa anterior à confirmação na linha principal. Essa interpretação foi identificada como defeito do desenho: o texto de produto define ciência como opcional. V00 separa os dois caminhos; a reconstrução detalhada de F03 ocorre após avaliação do padrão.
