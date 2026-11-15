# Plano de telas e validação

**v0.1 · plano prospectivo. As tarefas abaixo não foram executadas nesta etapa de definição.**

## Três composições prioritárias — próximo marco

| Tela principal | O que precisa comunicar | Critério de revisão |
| --- | --- | --- |
| Loja — solicitar e acompanhar | Formulário curto, contato preenchido/editável, ação “Solicitar contato” e contatos recentes. | Reconhecer tarefa, resultado e próximo passo sem ler um texto institucional extenso. |
| Entregador — contato em destaque | Loja, referência, espera, mensagem e telefone; painel de lista parcialmente visível e ação de expansão. | Encontrar quem espera e como retornar; distinguir abrir discador de confirmar conversa. |
| Admin — Agora e contatos | Resumo, pendências, maior espera, distribuição e lista com acesso a detalhe/atividade. | Explicar estado atual e responsável com base nos registros, sem interpretar gráficos decorativos. |

Primeiro avaliar uma composição de cada app. Registrar achados e redirecionamento antes de expandir todas as variações. Tema claro/escuro será escolhido com o mesmo conteúdo; comparar legibilidade, identidade e hierarquia, não apenas gosto de cor.

## Inventário de telas e estados para expansão

| Área | Estados que devem aparecer no projeto completo |
| --- | --- |
| Entrada por app | Identidade fictícia, participante selecionado, saída/retorno sem interferir nos demais apps. |
| Formulário da loja | Vazio, preenchido, erro local, envio, falha, repetição pendente e pausa. |
| Confirmação da loja | Registro confirmado, oferta Salvar/Agora não, preferência salva e falha de salvamento sem desfazer envio. |
| Acompanhamento da loja | Sem registros, pendente, operação avisada, atendida e detalhe. |
| Configurações da loja | Contato atual, edição, sucesso e erro. |
| Entregador | Sem recebidos, várias pendências, seleção manual, novo aviso durante leitura, sem pendentes e atendidos. |
| Painel inferior | Recolhido/parcial/expandido, lista longa, detalhe, foco e alternativa por botão. |
| Ações do entregador | Abrir discador, confirmação/cancelamento, progresso/erro, apoio solicitado e ciência registrada. |
| Admin | Agora/lista, filtro por status, vazio, sem correspondência, detalhe/linha do tempo, atividade e pedido de apoio. |
| Configurações Admin | Disponibilidade por loja, confirmação de pausa/retomada, sucesso e falha. |
| Transversais | Conexão perdida, última consulta desatualizada, recuperação, erro de consulta e reinício do mock. |

Os estados previstos não aprovam ainda novas áreas ou filtros opcionais: pendências Q01–Q07 constam na matriz de decisões.

## Avaliação independente e tarefas

Um revisor por IA deve receber o briefing, a matriz e as evidências do design sem participar da criação. Registrar modelo, entrada, saída, limitações e encaminhamento de cada achado. Gabriel avalia a direção visual. Essa avaliação não será chamada de teste com usuários.

| Tarefa | Evidência a produzir no marco apropriado |
| --- | --- |
| T01 — pedir retorno com referência nova | Percurso, confirmação e mesmo registro nos três apps; E01–E04. |
| T02 — corrigir preenchimento e repetir envio conscientemente | Mensagens locais, dados preservados e registros sem duplicação acidental; E07/E12. |
| T03 — atender e cancelar antes de confirmar | Estado permanece pendente até a confirmação explícita; E06. |
| T04 — pedir apoio e registrar ciência | Sinal e histórico coerentes; Admin não encerra o contato; E08. |
| T05 — pausar apenas uma loja | Outra loja continua disponível; anteriores e rascunho preservados; E09. |
| T06 — localizar maior espera e reconstituir eventos | Lista/indicadores coerentes e sequência compreensível; E05. |
| T07 — usar teclado, zoom e movimento reduzido | Foco, mensagens, gesto alternativo e conteúdo visível; E11/E13. |
| T08 — usar dois dispositivos e voltar do discador | Continuidade, isolamento e atualização após retorno; E01/E03/E11. |
| T09 — desconectar e reiniciar cenário | Erro distinto de vazio, recuperação e invalidação de dados da sessão anterior; E12/E14. |

## Severidade e critério para avançar

- **Crítico:** viola regra WeFit, expõe informação indevida ou impede o fluxo principal. Resolver antes de avançar.
- **Alto:** produz interpretação errada de sucesso/atendimento ou impede tarefa sem recuperação evidente. Resolver antes de ampliar as telas.
- **Médio:** gera esforço ou ambiguidade com caminho de recuperação. Registrar e priorizar antes do handoff.
- **Baixo:** polimento que não compromete compreensão. Resolver conforme o escopo do marco.

Cada achado precisa de tela/estado, descrição, evidência, recomendação e situação. Não encerrar revisão apenas por uma nota média ou por ausência de erro automatizado.

## Critério de conclusão por marco

**M1:** documentos e arquivo de design de fundamentos consistentes, links válidos, tokens e espécimes conferidos, decisões restantes explícitas. Ferramenta atual: Paper, conforme revisão durante a execução. Testes do app não são evidência dos novos comportamentos.

**M2:** Gabriel revisou três telas, registrou tema e redirecionamento; nenhum achado crítico/alto conhecido impede a direção escolhida.

**M3/M4:** critérios E01–E14 executados com data, ambiente e evidência; componentes e estados relacionados ao arquivo de design; limitações de teste em aparelho real/simulação declaradas. Sem alegar conformidade integral de acessibilidade por auditoria automatizada.
