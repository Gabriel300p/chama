# Padrão e referências

**Marco 01 · v0.4 · em avaliação.**

## Linguagem visual

| Elemento | Uso |
| --- | --- |
| Raia | Responsabilidade por uma ação: Loja, Entregador, Operação ou Sistema. |
| Retângulo | Ação, escrita com verbo e objeto. O texto descreve uma tarefa, sem simular uma tela. |
| Retângulo com barras laterais | Subprocesso com detalhe em outra página identificada. |
| Losango | Decisão. Cada saída tem um rótulo que explica a condição ou escolha. |
| Círculo | Início ou término do percurso representado; o texto informa o resultado. |
| Hexágono | Continuidade identificada, inclusive retorno a outra página. Não significa sucesso. |
| Seta contínua | Sequência ou ação. |
| Seta tracejada | Informação ou atualização entre participantes; usada na visão geral. |

As raias organizam responsabilidade; o posicionamento horizontal orienta a leitura do processo. A visão geral contém informações em paralelo, não uma fila em que cada participante espera o anterior concluir tudo. Apoio e ciência são opcionais; não há passagem obrigatória pelo Admin para atender o contato.

Não se reivindica conformidade BPMN 2.0. O objetivo desta revisão é uma linguagem de fluxograma compreensível na apresentação do produto. Diagramas de estados e de arquitetura terão convenções próprias na expansão.

## Acabamento e acessibilidade

Página com margens de 56 unidades, cabeçalho, identificação e versão. Arial em todos os elementos para evitar dependência de fontes locais. Títulos de 42 unidades; tarefas de 19; decisões de 17; rótulos de 14. Notas complementares ficam fora do caminho das setas. As cores usadas são editoriais e não aprovam a marca.

Verde acompanha resultados confirmados; azul identifica processamento e continuidade; âmbar destaca decisões ou situações que exigem atenção. Texto, forma e rótulo preservam o significado sem depender da cor. “Ciência ausente” não é erro e não recebe tratamento de falha.

Conectores têm origem e destino vinculados aos elementos nativos. A revisão inclui alinhamento, leitura das ramificações, colisões, cortes de texto e exportação. Contagem de páginas ou ausência de erro no navegador não substitui a avaliação do conteúdo.

## Referências utilizadas

| Fonte | Princípio aplicado | Limite |
| --- | --- | --- |
| [draw.io · Flowcharts with swimlanes](https://www.drawio.com/docs/diagram-types/swimlane-diagrams/) | Separar etapas por responsabilidade e evidenciar transferências entre participantes. | A composição é própria do Chama; não se copia um processo genérico para preencher o quadro. |
| [Miro · Service blueprint](https://miro.com/templates/service-blueprint/) | Relacionar jornada, experiência visível e operação. Orienta o blueprint da etapa seguinte. | Blueprint não substitui o fluxo de decisões; ainda não foi reconstruído neste marco. |
| [C4 · System context](https://c4model.com/diagrams/system-context) | Separar a visão geral, adequada a públicos diversos, do detalhamento técnico. Orienta arquitetura posterior. | A visão V00 é de processo do serviço, não um diagrama C4. |
| [draw.io · XML e integração com agentes](https://github.com/jgraph/drawio-mcp) | Arquivos nativos, conectores editáveis e exportação que permite recuperar o original. | Nenhum plugin foi instalado nem se depende de cota do Paper. |

São referências de método e organização, não pesquisa com usuários. A escolha de Notion + draw.io foi confirmada por Gabriel nesta conversa. Telas, identidade final, design system visual e deploy continuam em suas etapas próprias.

## Avaliação do primeiro marco

1. É possível explicar a jornada e os responsáveis percorrendo V00?
2. As três páginas de F01 deixam evidentes as decisões e a recuperação, sem consulta obrigatória ao código?
3. O acabamento está adequado para apresentar e entregar a um cliente?

Registrar comentários com o identificador da página e o texto do elemento. A revisão permanece “para avaliação”; não foi inferida aprovação.
