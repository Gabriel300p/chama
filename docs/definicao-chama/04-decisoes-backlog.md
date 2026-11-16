# Matriz de decisões, backlog e questões abertas

**v0.1 · consolidação em 15/11/2026.** “Acordado” significa decidido com Gabriel para o protótipo; não significa implementado ou validado com usuários.

## Critérios de escolha

Priorizar aderência ao briefing, compreensão por pessoas não técnicas, esforço de uso, coerência entre públicos e capacidade de demonstrar o fluxo. Evitar pontuações numéricas sem evidência. Para comparar alternativas, registrar o benefício, a limitação aceita e o critério determinante.

| ID | Alternativas consideradas | Escolha e situação | Motivo e limitação aceita |
| --- | --- | --- | --- |
| D01 | Seletor global, entradas separadas, autenticação real | Entradas e identidades fictícias separadas; acordado. | Demonstrar papéis simultâneos sem introduzir autenticação de produção. |
| D02 | Uma dupla, vários participantes, cadastros | Várias duplas predefinidas; uma loja por entregador; acordado. | Exercitar isolamento e acompanhamento; não simular despacho logístico. |
| D03 | Referência consulta pedido, escolha de destinatário, vínculo fixo | Referência livre e vínculo fixo; regra WeFit + decisão. | Preservar RN01/RN02; a referência não escolhe o destino. |
| D04 | Tentativa, conversa ou resolução como encerramento | Conversa realizada e confirmação exclusiva do entregador; acordado. | Não confundir tentativa/aviso com atendimento, nem acompanhar solução da entrega. |
| D05 | Formulário único, etapas guiadas, motivo pré-selecionado | Formulário único e curto; acordado. | Favorecer atenção dividida; validar compreensão no estudo das telas. |
| D06 | Digitar sempre, contato fixo, preencher e editar | Preencher/editar e salvar preferência por loja no navegador; acordado. | Reduzir repetição com controle explícito; não sincroniza dispositivos. |
| D07 | Bloquear repetição, aceitar silenciosamente, avisar | Avisar sobre referência pendente da mesma loja e permitir reenvio; acordado. | Orientar sem impedir novo contexto legítimo; exige distinguir clique duplicado de novo envio. |
| D08 | Lista completa, um contato isolado, composição híbrida | Contato mais antigo em destaque e lista inferior deslizante; acordado. | Prioridade e visão de conjunto; gesto sempre tem alternativa por botão. |
| D09 | Fila técnica, mural de gráficos, resumo e lista | Resumo/lista juntos, atividade e detalhe; acordado. | Clareza operacional; indicadores derivados dos registros existentes. |
| D10 | Sem limiar, destaque por espera, SLA configurável | Atenção a partir de 15 minutos; hipótese acordada. | Facilita demonstração; não define atraso contratual ou promessa de retorno. |
| D11 | Pausa global, pausa por loja, gestão ampla | Pausa por loja; acordado após revisão. | Efeito funcional mínimo de configurações; não altera contatos anteriores. |
| D12 | Sem apoio, ciência, orientação ou atendimento pelo Admin | Pedido de apoio e ciência do Admin; acordado após revisão. | Sinalizar dificuldade; não criar chat nem encerrar pelo Admin. Loja vê “Operação avisada”. |
| D13 | Todos Chama, Admin WeFind, assinatura dupla constante | Chama nos três; WeFind como empresa responsável; acordado. | Coerência de produto, com layouts adaptados ao contexto. |
| D14 | Visual do piloto, ferramenta técnica, marca própria urbana | Laranja/grafite, rua e alto astral, chama mínima, ilustrações humanas; direção acordada. | Expressar proximidade sem sacrificar leitura. Execução visual ainda em revisão. |
| D15 | Design completo no editor, só código, híbrido | Materiais → três telas no arquivo de design → código/interação → variações/handoff; acordado. | Revisar direção antes de expandir; comportamentos reais dependem de navegador. O editor inicialmente escolhido foi Figma; a execução migrou para Paper conforme D20. |
| D16 | Um tema, dois temas completos | Comparar claro/escuro e implementar um principal; acordado. | Reduzir manutenção; tema escolhido ainda em aberto. |
| D17 | Revisão guiada, usuários reais, revisão independente | Revisor por IA e verificações, com revisão visual de Gabriel; acordado. | Avaliação especializada não substitui pesquisa com usuários. |
| D18 | Síntese única, diário único, materiais separados | Síntese e diário de IA separados; acordado. | Narrativa de apresentação e rastreabilidade têm profundidades diferentes. |
| D19 | Publicação local, serviço suspenso, remoto sempre ativo | Três deploys e mock remoto em memória; candidato Northflank; estudo adiado. | Acesso HTTPS autônomo e abertura pronta; elegibilidade/custo da conta não confirmados. |
| D20 | Corrigir Figma após mudança de plano, manter bloqueado, reconstruir no Paper | Paper conectado por Gabriel e usado para reconstruir as pranchas; execução atual. | Auto Layout incorreto no primeiro rascunho e limite Starter impediram concluir ali. Preservar documentos/tokens, verificar cada prancha e não tratar o Figma anterior como entrega validada. |

## Histórico de revisões relevantes

| Ordem no alinhamento | Decisão anterior | Revisão | Efeito |
| --- | --- | --- | --- |
| 1 | Piloto com alternância de perfis na mesma aba | Apps com acessos independentes e compartilhamento de negócio. | Novos critérios de isolamento e uso simultâneo. |
| 2 | Referência Linear para organização operacional | Referência rejeitada por inadequação ao público não técnico. | Não usar Linear como direção visual; buscar familiaridade e linguagem cotidiana. |
| 3 | Entregador poderia atender várias lojas | Uma loja exclusiva por entregador no cenário. | Simplifica vínculo e avaliação do isolamento. |
| 4 | Apoio operacional e pausa por loja incluídos | Gabriel solicitou retirar ambos e registrar como backlog. | Registro preservado; não apagar a etapa da discussão. |
| 5 | Apoio/pausa retirados | Gabriel decidiu manter ambos ao revisar a necessidade de configurações; detalhes de participantes ficam no backlog. | Estado final deste pacote: ambos em escopo. Apoio é extensão; pausa atende configurações. |
| 6 | Deploy passou a conduzir a discussão | Foco devolvido a produto/design; deploy adiado. | Nenhum recurso ou plano de hospedagem contratado nesta entrega. |
| 7 | Fundamentos previstos no Figma | Gabriel apontou sobreposições e propôs Paper; conectou o Desktop ao Codex. | Pranchas reconstruídas no Paper; exports e documentação tornam o material portátil. |

## Backlog de ideias — sem compromisso de implementação

> Histórico preservado. A consolidação de 16/11/2026 está na [Central · Backlog e evoluções](https://chama-portfolio.vercel.app/product/backlog). B01–B08 mantêm seus identificadores; as fichas atuais distinguem oportunidades, implementação parcial, validação e frentes existentes. A tabela abaixo registra o contexto original, não o estado atual de entrega.

| ID | Ideia | Benefício a investigar | Condição para priorizar |
| --- | --- | --- | --- |
| B01 | Detalhes próprios de lojas e entregadores | Consultar contexto do participante além de um contato. | Demonstrar necessidade que o detalhe da solicitação não atende. |
| B02 | Cadastros e gestão de vínculos | Alterar a operação sem editar o cenário fictício. | Definir quem mantém os dados, permissões e efeito nos registros anteriores. |
| B03 | Um entregador atender várias lojas | Aproximar de outra organização logística. | Validar regra de associação sem infringir referência livre e envio direto. |
| B04 | Admin responder com orientação | Apoiar dificuldades com conteúdo explícito. | Validar necessidade de comunicação; avaliar custo de virar fluxo de suporte. |
| B05 | Reabrir ou corrigir atendimento | Recuperar confirmação equivocada. | Definir responsabilidade, histórico e efeito nas filas. |
| B06 | Dois temas implementados | Adaptar preferência de uso. | Validar benefício e orçamento de teste após escolher o tema principal. |
| B07 | Case de portfólio aprofundado | Explicar exploração, aprendizados e resultados. | Entrega WeFit concluída; evidências reais disponíveis. |
| B08 | Filtrar o histórico do solicitante por data específica ou intervalo personalizado, além dos períodos prontos. | Consultar solicitações de um dia ou intervalo escolhido. | Melhoria futura solicitada por Gabriel em 16/11/2026; definir seleção, limites e combinação com os demais filtros antes de implementar. Os períodos atuais permanecem disponíveis. |

## Questões para a revisão dos materiais e das telas

| ID | Questão | Encaminhamento para a próxima etapa |
| --- | --- | --- |
| Q01 | Qual tema principal e quais ajustes finais de cor, logo e tipo? | Comparar os espécimes do Paper; não tratar esta proposta como marca aprovada. |
| Q02 | Como pedir apoio e tratar repetição/encerramento do sinal? | Proposta inicial: pedido único por contato, ciência única e encerramento do destaque após conversa; revisar na tela de detalhe. |
| Q03 | Quais filtros adicionais oferecem valor real ao Admin? | Preservar status obrigatório; busca por referência, loja e entregador e período são candidatos a validar, não compromisso novo fechado. |
| Q04 | Como o painel inferior se comporta com teclado, rolagem e leitura assistiva? | Especificar e verificar no protótipo em navegador, Android e iPhone. |
| Q05 | Limites de formulário do piloto continuam adequados? | Referência 1–40, mensagem 5–500, nome opcional até 60, telefone com DDD 10–11 dígitos são base herdada para revisão; não validar existência do pedido. |
| Q06 | Prazo de sete dias versus sessão de duas horas no briefing? | Alinhar com recrutador; não atribuir data de entrega sem confirmação. |
| Q07 | Condições de conta e disponibilidade do deploy? | Estudo posterior; não bloquear revisão de produto/design nem provisionar cobrança. |

As questões acima são visíveis para revisão e delimitam o que ainda não está decidido. Não devem ser preenchidas silenciosamente como se tivessem aprovação externa.
