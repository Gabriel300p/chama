# Fundamentos do design system

**v0.1 · fundações propostas; biblioteca completa e catálogo em código pertencem às próximas etapas.**

## Contrato entre design e engenharia

O [arquivo de tokens](tokens.json) é a referência explícita dos valores propostos nesta entrega. O Paper apresenta tokens CSS e espécimes editáveis correspondentes; o [CSS exportado](assets/design-tokens.css) relaciona os mesmos papéis a primitivos. O piloto atual preserva seus próprios estilos; nenhuma equivalência de implementação é alegada.

O material atual tem três pranchas no Paper, após a substituição do rascunho Figma bloqueado pela cota Starter. Claro e escuro são comparados por espécimes equivalentes, sem publicação paga de biblioteca. Somente um tema principal será levado à implementação inicial, após revisão.

## Cores e semântica

Separar primitivos (`orange/500`, `graphite/900`) de papéis (`color/background`, `color/text/primary`, `color/action/background`). Papéis semânticos apontam para primitivos; um mesmo significado não muda conforme o público. Sucesso, atenção e erro sempre possuem rótulo e orientação além da cor.

| Papel | Claro | Escuro |
| --- | --- | --- |
| Fundo | `#FAF9F6` | `#191C20` |
| Superfície | `#FFFFFF` | `#252A31` |
| Texto principal | `#20242A` | `#F7F8FA` |
| Texto secundário | `#5B616A` | `#BFC4CB` |
| Ação principal | `#FF6A2B` | `#FF6A2B` |
| Texto da ação | `#20242A` | `#20242A` |
| Link/ênfase textual | `#B83C12` | `#FF9669` |
| Borda de controle | `#7B828C` | `#7B828C` |
| Foco | `#B83C12` | `#FF9669` |

Decoração pode usar borda sutil, mas a fronteira necessária para identificar controles deve ser testada separadamente. Cores e contrastes efetivamente calculados constam na revisão da entrega.

## Escala e composição

| Fundamento | Proposta inicial |
| --- | --- |
| Espaçamento | Base 4px; 4, 8, 12, 16, 24, 32, 48 e 64px. |
| Raios | 8px em controles, 12px em superfícies e 20px no painel inferior; evitar arredondamento indiscriminado. |
| Tipografia | Título principal Manrope 36/44; seção 28/36; subtítulo 22/30; corpo Inter 16/24; apoio 14/20; metadado dispensável 12/18. |
| Controles | Altura inicial 48px e área de acionamento mínima proposta de 44×44px. |
| Conteúdo móvel | Margem inicial de 16px; respeitar áreas seguras; mensagem e telefone não ficam sob ações fixas. |
| Conteúdo desktop | Margem inicial de 32px; largura da tarefa controlada pela legibilidade; densidade maior no Admin. |
| Movimento | 150–220ms para estados comuns; movimento reduzido elimina deslocamentos dispensáveis. |

Os pontos de quebra serão definidos a partir do conteúdo na etapa de telas. Larguras de avaliação: 360, 390, 768, 1024 e 1440px; avaliar redimensionamento e zoom, sem tratar esses números como únicos dispositivos suportados.

## Inventário de componentes para a próxima etapa

| Família | Estados e propriedades a especificar | Uso |
| --- | --- | --- |
| Button e IconButton | Primário, secundário, discreto; padrão, hover, foco, pressionado, carregando e indisponível; rótulo acessível. | Ações dos três apps. |
| Field, Input e Textarea | Rótulo, ajuda, valor, erro, foco, preenchido e indisponível; nome/telefone separados da referência. | Solicitação e contato habitual. |
| Status e Feedback | Pendente, atendida, espera, apoio, desconexão, sucesso e erro; ícone/texto além da cor. | Acompanhamento e retorno de operações. |
| ContactSummary e ContactDetail | Loja, referência, espera, trecho/mensagem, telefone, seleção e ações pertinentes. | Loja, entregador e Admin. |
| Sheet | Recolhido, parcial e expandido; botão equivalente ao gesto, foco, rolagem e fechamento. | Lista inferior do entregador. |
| Dialog | Confirmar/cancelar, progresso e erro; foco inicial/restaurado e Escape quando possível. | Atendimento e mudanças sensíveis. |
| Filter e ContactList | Status obrigatório, resultado vazio, carregamento e erro; seleção preservada. | Admin e lista do entregador. |
| Timeline e Activity | Evento, horário, ator e contexto; ausência de eventos e atualização. | Histórico operacional. |
| EmptyState | Sem recebidos, sem pendentes, sem resultado e indisponibilidade distintos. | Orientação contextual. |

Este inventário não afirma que os componentes já foram construídos no arquivo de design ou no app. Nesta entrega, os espécimes demonstram fundamentos, não uma biblioteca final de produção.

## Regras de acessibilidade e comportamento

- Garantir contraste de texto comum de pelo menos 4,5:1 e de texto grande/indicadores relevantes de pelo menos 3:1; os cálculos de cor são uma parte da avaliação, não certificação.
- Oferecer navegação por teclado, foco visível, sequência de leitura coerente, nomes acessíveis e mensagens de erro associadas ao campo.
- Não depender apenas de arrastar, cor, animação ou ícone para concluir tarefas.
- Atualizações de dados não roubam foco ou trocam o contato selecionado durante leitura.
- Avisos de progresso, erro e confirmação têm anúncio apropriado; evitar anúncios incessantes do tempo de espera.
- No aparelho, conferir teclado virtual, zoom, rolagem interna do painel e retorno do discador.

## Handoff previsto

Manter nomes de tokens e componentes alinhados, estados enumerados, conteúdos reais, assets vetoriais e exemplos de uso. O handoff final relacionará elementos do arquivo de design, componentes do catálogo e critérios E01–E14. Publicação de biblioteca e implementação de dois temas não integram esta entrega de fundamentos. Os exports JSX desta etapa são fontes de documentação, não componentes de produção já integrados.
