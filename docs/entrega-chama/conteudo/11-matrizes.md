# Matrizes e rastreabilidade

## Revisão atual · Marco 02 v0.5

[Consultar produto e arquitetura no Notion](https://app.notion.com/p/419e735a39f68136b531c5fa661f63e3). Padrão aprovado por Gabriel; novos diagramas, jornadas e matrizes para revisão. Textos e imagens v0.3 abaixo são referência da revisão anterior. A apresentação final permanece posterior.

**Entrega 02 · v0.3 · para revisão de Gabriel.**

## Revisão vigente · v0.3

Gabriel rejeitou Brasa e Sinal e pediu para adiar as telas. A loja é **web desktop responsiva**, o entregador é **PWA orientado ao celular** e o Admin é **web desktop responsivo**. A base de componentes será **shadcn/ui**, aproveitando os componentes já presentes no Chama e a arquitetura de referência da B-Boss. A pesquisa e os estudos rejeitados ficam como histórico; não há direção visual aprovada.

O trabalho atual concentra produto, fluxos, matrizes, contratos e referência arquitetural. O logo permanece na exploração paralela. O limite semanal do Paper mantém a sincronização visual parcial.



## Como usar

Cada linha conecta um compromisso a fluxos, telas e evidências. “Especificado” significa comportamento descrito; “verificado” exige execução na aplicação. Não herdar os resultados da v1 para a evolução.

| Aceite | Compromisso | Fluxos | Telas | Componentes | Evidência futura |
| --- | --- | --- | --- | --- | --- |
| E01 | Apps e recortes independentes | F00 / F08 | X01 | AppHeader, Navigation | Sessões simultâneas A/B/Admin |
| E02 | Referência livre e vínculo fixo | F01 | L01 | Field, Textarea, Button | Referência nova e “0”; limites de formulário; sem consulta de pedido |
| E03 | Registro comum e aviso simulado | F01/F02 | L01/E01-T/A01 | Feedback, ContactDetail | Mesmo identificador e conteúdo nos três apps |
| E04 | Telefones distintos por papel | F01/F02/F04 | L04/E01-T/A02 | PhoneInput, ContactDetail | Loja não vê telefone interno do entregador |
| E05 | Consulta e indicadores coerentes | F04 | A01/A02/A03 | FilterSelect, DataTable, Timeline | Contagens e eventos derivados do mock |
| E06 | Só confirmação atende | F02 | E03-T/L04/A02 | Dialog, StatusBadge | Ler/ligar/cancelar mantém pendente |
| E07 | Repetição consciente | F01 | L02 | Dialog, Alert, Button | Mesmo pedido pendente, reenvio distinto, clique repetido |
| E08 | Apoio único e ciência sem atender | F03 | E04-T/L04/A02 | Alert, Timeline | Pedido/ciência únicos; fim do destaque ao atender |
| E09 | Pausa só da loja selecionada | F05 | A04/L05 | Dialog, PausedNotice | A pausada, B ativa, rascunho preservado |
| E10 | Preferência local por loja | F06 | L03/L05 | PhoneInput, Feedback | Salvar/agora não/recarregar/trocar loja |
| E11 | PWA e retorno do discador | F02/F07 | E05-T | BottomSheet, ConnectionStatus | Continuidade em Android/iPhone |
| E12 | Falha distinta de vazio | F01/F08 | X02/L01 | Alert, EmptyState | Dados preservados e recuperação sem duplicar |
| E13 | Leitura e painel preservados | F02 | E01-T/E02-T | BottomSheet, ContactList | Novo aviso não rouba seleção; alternativa por botão |
| E14 | Mudança de sessão explícita | F08 | X02/A03 | ConnectionStatus, ActivityList | Registros antigos invalidados, preferência local preservada |
| E15 | Tema independente por app | F07 | L05/E05-T/A05 | ThemeControl | Sistema/claro/escuro sem mudar contexto |
| E16 | Busca e filtros separados | F04 | A01/A02 | SearchField, FilterSelect | Combinação, limpar filtros e retorno do detalhe |

E15/E16 são adições desta revisão. E01–E14 preservam identidade e recebem os refinamentos confirmados. RN01–RN09 se relacionam especialmente a E01–E05/E06; nenhuma regra fixa é substituída por um efeito visual.

## Cobertura de estados por papel

| Situação | Loja | Entregador | Admin |
| --- | --- | --- | --- |
| Criação confirmada | Sucesso e pendente | Novo aviso sem trocar leitura | Registro na lista e atividade |
| Apoio solicitado | Operação avisada | Apoio solicitado, sem repetir | Ação de ciência disponível |
| Ciência | Continua aguardando | Ciência registrada | Fato na linha do tempo |
| Atendimento | Atendida | Confirmação antes do próximo contato | Lista/indicadores e histórico atualizados |
| Pausa | Novos envios bloqueados, anteriores visíveis | Anteriores disponíveis | Disponibilidade da loja e evento |
| Sem conexão | Dados preservados | Última consulta identificada | Consulta desatualizada, sem falsa lista vazia |

## Critério de completude

Uma linha sem tela ou componente correspondente permanece lacuna. Um componente desenhado sem comportamento não encerra a especificação. Uma imagem aprovada sem execução não encerra o teste funcional. Links e versões precisam permitir reconstituir qual artefato foi revisado.

[Voltar à central](https://app.notion.com/p/419e735a39f6818ab6b1f74079c5b6de)
