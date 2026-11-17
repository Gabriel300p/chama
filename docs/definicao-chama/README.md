# Chama — definição de produto e design

> Registro de etapa histórica. Decisões, comandos e verificações abaixo correspondem à revisão indicada; consulte a [entrega consolidada](../entrega-final/README.md) para o estado atual.

**Entrega 01 · versão 0.1 · 15/11/2026 · para revisão de Gabriel.**

Um serviço para a loja solicitar contato, o entregador retornar e a operação acompanhar. Esta entrega organiza o raciocínio e os fundamentos da evolução do piloto para o desafio WeFit. Não representa funcionalidades novas já implementadas nem pesquisa com usuários.

## Apresentação ao cliente

1. **Entender o valor:** problema, públicos e resultados no [brief de produto](01-brief-produto.md).
2. **Conferir o compromisso:** fronteiras e rastreabilidade em [escopo e aceite](02-escopo-aceite.md).
3. **Percorrer a experiência:** [jornadas, navegação e user flows](03-jornadas-fluxos.md).
4. **Revisar escolhas:** [matriz de decisões, backlog e questões abertas](04-decisoes-backlog.md).
5. **Avaliar a direção visual:** [guia inicial de marca](05-guia-marca.md) e [fundamentos do design system](06-fundamentos-design-system.md).
6. **Combinar a próxima etapa:** [plano de telas e validação](07-plano-telas-validacao.md).
7. **Inspecionar o processo:** [síntese do uso de IA](08-ia-sintese.md), [diário detalhado](09-ia-diario.md) e [verificação da entrega](10-revisao-entrega.md).

**Material visual atual:** [Chama no Paper](https://app.paper.design/file/01M7FP0VWP1QVRYY52KR1T4E76/p-1-0), com três pranchas editáveis: Contexto e fluxos, Marca, Fundamentos. [PDF para apresentação](entrega-01-pranchas.pdf), [versão HTML portátil](pranchas.html) e [manifesto de design](design-manifest.json).

**Rascunho substituído:** o [arquivo Figma inicial](https://www.figma.com/design/0G5yyph7AKcV6z9oCW461b) contém problemas de Auto Layout e não é a versão visual para revisão. A cota Starter bloqueou a correção. Gabriel propôs Paper e conectou o Desktop; o material foi reconstruído e conferido no Paper, sem contratar outro plano. A mudança de ferramenta preserva o escopo e está registrada no diário.

## O que está e o que não está sendo entregue

| Situação | Conteúdo |
| --- | --- |
| Definição acordada | Escopo, jornadas, critérios de aceite e direção de marca registrados nesta entrega. |
| Proposta para revisão visual | Desenho do logo, valores de cor, tipografia, ilustração e espécimes claro/escuro. Aprovação da direção não aprova automaticamente cada execução visual. |
| Próxima etapa | Telas principais, avaliação, redirecionamento, variações completas e catálogo de componentes em código. |
| Estudo posterior | Viabilidade de deploy, condições da conta de hospedagem e detalhes de infraestrutura. |
| Implementação existente | Piloto descrito em [primeira versão](../primeira-versao.md), com dados na memória de uma aba. Esta documentação não muda esse comportamento. |

## Fontes e governança

- **S01 — demanda:** [briefing WeFit](https://drive.google.com/file/d/1ItUDhsEGV5JfOsER3X8_MwW1Jv9NjNKq/view), consultado durante o alinhamento; regras fixas RN01–RN09 em [regras.md](../product/rules.md).
- **S02 — decisões:** conversa de definição com Gabriel, consolidada em 15/11/2026. As revisões são preservadas na matriz de decisões; não são validação externa de produto.
- **S03 — piloto:** documentos de requisitos, implementação e evidências de 12/11/2026, preservados como histórico.

Gabriel revisa direção, prioridades e materiais. A IA prepara, confronta e verifica os artefatos. Toda alteração de escopo deve informar decisão anterior, nova escolha, justificativa e impacto no fluxo, nos dados e no aceite.

## Marcos de revisão

| Marco | Evidência para avançar |
| --- | --- |
| M1 — produto e fundamentos | Material completo, contradições resolvidas ou identificadas, revisão de Gabriel e escolha visual registrada. |
| M2 — três telas principais | Loja, entregador e Admin comparáveis; avaliação visual e de usabilidade; redirecionamento registrado. |
| M3 — variações e interação real | Estados completos, protótipo funcional, avaliação independente e verificação em navegador. |
| M4 — handoff | Arquivo de design, catálogo e documentação relacionados, com assets, estados e comportamentos verificáveis. |

O presente pacote entrega os materiais de M1 para revisão; a aprovação e a escolha do tema principal continuam pendentes de Gabriel. Não antecipa M2–M4.
