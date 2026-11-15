# Experiências e estados dos apps

**Entrega 02 · v0.3 · para revisão de Gabriel.**

## Revisão vigente · v0.3

Gabriel rejeitou Brasa e Sinal e pediu para adiar as telas. A loja é **web desktop responsiva**, o entregador é **PWA orientado ao celular** e o Admin é **web desktop responsivo**. A base de componentes será **shadcn/ui**, aproveitando os componentes já presentes no Chama e a arquitetura de referência da B-Boss. A pesquisa e os estudos rejeitados ficam como histórico; não há direção visual aprovada.

O trabalho atual concentra produto, fluxos, matrizes, contratos e referência arquitetural. O logo permanece na exploração paralela. O limite semanal do Paper mantém a sincronização visual parcial.



## Ordem de expansão

Telas adiadas por orientação de Gabriel. A loja será estudada primeiro em desktop e depois adaptada; o entregador parte do celular; o Admin parte do desktop. O inventário abaixo especifica o trabalho futuro, sem tratar os estudos rejeitados como base.

| ID | Tela / conjunto | Estados essenciais | Critérios |
| --- | --- | --- | --- |
| L01 | Solicitar e acompanhar | Vazio, preenchido, foco/erro, enviando, falha, confirmação | E02/E03/E07/E12 |
| L02 | Referência já pendente | Consultar, reenviar, cancelar; rascunho preservado | E07 |
| L03 | Preferência de contato | Salvar, agora não, progresso, salvo e falha independente do envio | E10 |
| L04 | Detalhe de contato | Pendente, operação avisada e atendida | E04/E06/E08 |
| L05 | Configurações | Contato habitual, aparência e loja pausada | E09/E10/E15 |
| E01-T | Contato em destaque | Primeiro pendente, seleção manual, novo aviso e tudo atendido | E06/E13 |
| E02-T | Lista inferior | Recolhida, parcial, expandida, longa e sem resultados | E13 |
| E03-T | Confirmar conversa | Abrir, cancelar, confirmar, progresso e falha | E06 |
| E04-T | Apoio | Disponível, solicitando, solicitado, ciência e histórico após atendimento | E08 |
| E05-T | Aparência e PWA | Sistema/claro/escuro, conexão e instrução de instalação pertinente | E11/E15 |
| A01 | Agora e contatos | Resumo, busca, cada filtro, combinação vazia, carregamento e falha | E05/E16 |
| A02 | Detalhe e linha do tempo | Eventos, apoio, ciência e retorno preservado | E05/E08/E16 |
| A03 | Atividade | Lista cronológica, vazia, atualização e falha | E05/E14 |
| A04 | Disponibilidade | Escolher loja, pausar/retomar, cancelar, progresso e falha | E09 |
| A05 | Aparência | Sistema/claro/escuro com preferência do Admin | E15 |
| X01 | Entrada e troca de participante | Entrada própria, seleção fictícia e saída independente | E01 |
| X02 | Conexão e sessão | Última consulta, recuperação e reinício do cenário | E12/E14 |

## Densidade por contexto

Loja: formulário curto e confirmação junto do acompanhamento. Entregador: hierarquia entre loja, espera, mensagem e retorno; alvos confortáveis; lista acessível sem gesto obrigatório. Admin: mais informação simultânea, filtros identificados e tabela que se adapta sem esconder ações ou telefone.

## Responsividade que precisa ser especificada

Formulário e leitura cabem em 360px sem rolagem horizontal. Mensagens longas crescem; botões admitem texto sem corte. O painel inferior reserva área para conteúdo e teclado e respeita área segura. No Admin, linhas podem virar composição vertical no celular, preservando rótulos de dados. A decisão final de pontos de quebra depende das telas, com larguras de avaliação definidas.

## Conteúdo de demonstração

Cada imagem de estudo apresenta o mesmo retrato fictício. Contagem, espera, referência e participantes devem concordar entre lista, detalhe e resumo. A loja não exibe telefone pessoal do entregador. Os estudos não incluem números ou gráficos alegadamente reais.

[Voltar à central](https://app.notion.com/p/419e735a39f6818ab6b1f74079c5b6de)
