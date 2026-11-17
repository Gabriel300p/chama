# Critérios de aceite — Chama

Base: [briefing da WeFit](https://drive.google.com/file/d/1ItUDhsEGV5JfOsER3X8_MwW1Jv9NjNKq/view), [requisitos](requisitos.md), [fluxos](fluxos.md) e [regras vigentes](../../regras.md).

**Histórico:** a execução de 12/11/2026 em [validacao-v1.md](../validacao-v1.md) corresponde ao primeiro protótipo e não comprova as revisões posteriores. A [auditoria do portfólio](../entrega-chama/portfolio-publico.md) também registra uma etapa anterior. As regras da entrega estão consolidadas no arquivo da raiz; propostas e escolhas substituídas permanecem no [histórico de decisões](historico-decisoes.md).

Classificações: **obrigatório** vem do briefing; **dependente de decisão** exige resolver a pendência indicada antes de fechar o resultado. Para registrar execução, incluir data, resultado, evidência e eventual pendência.

**Recorte da avaliação:** o briefing exige notificações sempre simuladas. Para CA03 e CA11, usar o serviço mockado integrado desta branch, sem envio externo. A evolução pública na Vercel tem Web Push real opcional e não comprova esse recorte de aceite. A [seção 7 das regras](../../regras.md#7-recorte-de-avaliação-e-evolução-publicada) registra a distinção; esta revisão documental não desabilita o push público.

**Fechamento atual do Admin (16/11/2026):** [avaliação e cobertura CA01–CA11](https://chama-central.vercel.app/engineering/admin), [evidências desta revisão](https://chama-central.vercel.app/engineering/admin). Publicação na Vercel não comprova submissão ao Classroom, que está fora deste fechamento.

## 1. Cenários funcionais

### CA01 — Separação dos perfis

**Obrigatório — RF01; RN08, RN09.**

- Dado o acesso ao protótipo, quando se entra em cada perfil, então há uma visão própria de Solicitante, Entregador ou Admin.
- As tarefas administrativas e o telefone interno do entregador não aparecem na visão do Solicitante.
- Login não é condição de aceite do MVP. Se for acrescentado, não deve impedir a demonstração dos três perfis.

### CA02 — Referência sem validação de existência

**Obrigatório — RF02; RN01.**

- Dado um código de referência que não pertence a qualquer cadastro, quando se solicita contato com os demais dados válidos, então o envio não é rejeitado por inexistência do pedido.
- Não ocorre consulta obrigatória de existência ou seleção de um pedido cadastrado.
- Regras de preenchimento/formato, se adotadas em L03, são verificadas separadamente e não passam a exigir um pedido real.

### CA03 — Registro e notificação direta

**Obrigatório — RF03, RF04, RF05; RN02, RN03, RN04. Depende de L01/P04 para destinatário e canal.**

- Dado o contexto fictício de destinatário definido, quando o Solicitante envia uma solicitação, então o serviço mockado cria o registro e gera o aviso simulado para esse entregador.
- Não existe lista intermediária para escolher destinatário.
- A confirmação visual de envio corresponde a uma solicitação efetivamente registrada.

### CA04 — Mesma solicitação nas três visões

**Obrigatório — RF04; RN03; RE01, RE02.**

- Dada uma solicitação criada pelo Solicitante, quando se acessam Entregador e Admin na mesma sessão, então ambos encontram o mesmo registro, com referência e dados coerentes.
- O cenário funciona com valores novos digitados durante a avaliação, sem depender apenas de registros estáticos previamente preparados.
- Alternar os perfis não apaga o registro. Sincronização entre abas só integra o aceite se for adotada em L05.

### CA05 — Telefones separados e contexto para retorno

**Obrigatório — RF05, RF09; RN07.**

- Dado um telefone fictício do solicitante diferente do telefone fictício do entregador, quando se abre a notificação, então o contato para retorno é o do solicitante.
- A notificação também contém referência do pedido e mensagem.
- O Admin consegue visualizar o telefone interno do entregador; esse dado não é exposto ao Solicitante.
- Os dois telefones permanecem distintos no estado compartilhado, inclusive após criar outra solicitação com outro contato de retorno.

### CA06 — Listagem completa e status

**Obrigatório — RF06; RN05.**

- Dadas múltiplas solicitações criadas na sessão, quando o Admin abre a lista sem filtros, então todos os registros estão disponíveis.
- Cada item permite identificar se a solicitação foi atendida ou não.
- Gerar ou visualizar uma notificação não muda automaticamente o atendimento.

### CA07 — Confirmação de atendimento

**Obrigatório quanto ao resultado — RF10; RN05. Dependente de P01 quanto à ação e ao responsável.**

- Dada uma solicitação não atendida, quando ocorre a confirmação definida em P01, então o registro compartilhado passa a atendido e o Admin vê a atualização.
- Passagem do tempo, envio ou leitura do aviso não substituem essa confirmação.
- O resultado deve ser verificado pela visão administrativa, não apenas pela mudança visual no botão de quem confirmou.

### CA08 — Filtro por status

**Obrigatório — RF07; RN06.**

- Dadas solicitações atendidas e não atendidas, quando o Admin seleciona um status, então apenas as correspondentes aparecem.
- Ao remover o filtro, todos os registros reaparecem.
- Se nenhuma solicitação corresponder, a interface informa ausência de resultados sem remover dados do serviço.
- Após confirmar atendimento, a solicitação deve aparecer no conjunto compatível com seu novo status.

### CA09 — Configurações administrativas

**Obrigatório quanto à existência — RF08. Dependente de L02 quanto ao comportamento concreto.**

- Dadas as configurações documentadas em L02, quando o Admin altera um parâmetro permitido, então recebe feedback e observa o efeito especificado durante a sessão.
- Para encerrar esse cenário, registrar os campos escolhidos e acrescentar ao critério um exemplo concreto de alteração e efeito. A área não pode ser aceita apenas por existir visualmente. No portfólio, pausar uma loja com motivo impede novos envios; retomar os permite, sem apagar contatos nem rascunhos. O tempo de atenção muda o destaque de pendências no Admin, sem confirmar atendimento. Essas escolhas substituem os campos da primeira v1 conforme a revisão mais recente de L02.

### CA10 — Ausência de solicitações no Entregador

**Dependente de P03 — RF05.**

- Dada uma sessão sem solicitações para o Entregador, quando ele abre sua visão, então vê o estado vazio definido em P03.
- Com dados carregados, o estado vazio mostra “Por aqui, tudo em dia.”, “Nenhum contato pendente.” e “Se uma loja chamar, você vê por aqui.”, acompanhados de ilustração.
- A interface distingue ausência de solicitações de falha de carregamento.
- Após o Solicitante criar um contato, o estado vazio dá lugar à solicitação recebida na mesma sessão.

### CA11 — Canal simulado e limites de persistência

**Obrigatório — RF05; RN04; RE02, RE03. Dependente de P04/L08 nos detalhes.**

- Dado o canal escolhido, quando uma solicitação é enviada, então seu aviso é demonstrável sem mensagem externa real, credenciais de provedor ou telefone real.
- O canal e sua justificativa constam de `regras.md`.
- O fluxo compartilhado funciona durante a sessão; persistência após reinício não é condição de aceite.
- Não interpretar a recusa de permissão em um navegador como garantia de ausência de envio externo: outros aparelhos podem estar inscritos na operação pública. Verificar o canal simulado na execução do mock indicado acima.

## 2. Cenários condicionais e cuidados sugeridos

Estes itens não são novas regras fixas. Se adotados, documentar a decisão e verificar o comportamento.

| Cenário | Dependência | Resultado a especificar/verificar |
| --- | --- | --- |
| Filtros adicionais | P02 | Correspondência da busca, intervalo, combinação com status e limpeza dos filtros. |
| Campos inválidos ou ausentes | L03 | Mensagens e validações locais, preservando RN01. |
| Envios repetidos | L06 | Política para duplo clique e reenvio intencional; não criar duplicidade acidental enquanto a mesma operação está em andamento. |
| Falha ao registrar ou notificar | L06 | Feedback verdadeiro, dados preservados e política de recuperação/consistência. Não comunicar atendimento ou entrega inexistentes. |
| Múltiplas abas | L05 | Verificar atualização entre abas somente se esse suporte for assumido. |
| Reinício da sessão | L08 | Comportamento coerente com os dados iniciais e a estratégia de memória documentada. |

## 3. Rastreabilidade das regras fixas

| Regra | Requisitos | Cenários |
| --- | --- | --- |
| RN01 | RF02 | CA02 |
| RN02 | RF03 | CA03 |
| RN03 | RF04 | CA03, CA04 |
| RN04 | RF05 | CA03, CA11 |
| RN05 | RF06, RF10 | CA06, CA07 |
| RN06 | RF07 | CA08 |
| RN07 | RF05, RF09 | CA01, CA05 |
| RN08 | RF01 | CA01 |
| RN09 | RF01 | CA01 |

Configurações (RF08/CA09), estado vazio (P03/CA10), documentação e apresentação são exigências do briefing fora da tabela RN01–RN09 e também precisam de verificação.

## 4. Checklist da entrega

- [x] Funcionalidades obrigatórias implementadas e verificadas com dados criados durante a sessão.
- [x] P01–P04 decididas com justificativa em `regras.md`; demais lacunas relevantes tratadas ou explicitadas.
- [x] Configurações L02 especificadas e seu efeito demonstrado.
- [x] Hipóteses e mudanças registradas durante o trabalho, preservando o histórico.
- [x] Uso real de IA explicado com exemplos do trabalho realizado, sem alegar funcionalidades ou verificações inexistentes.
- [x] Solução e documentação disponíveis no repositório do teste.
- [x] Instruções locais suficientes para outra pessoa executar o protótipo.
- [x] Cenários executados com data, resultado e evidência ou referência ao registro da verificação.
- [x] Apresentação preparada com fluxo, hipóteses, pendências para produto e até 15 minutos de interação pela pessoa avaliadora.

## 5. Roteiro de apresentação

1. Explicar o problema: exposição do celular pessoal e falta de controle dos contatos.
2. Na visão do Solicitante, criar um contato com referência livre e telefone fictício de retorno.
3. Na visão do Entregador, mostrar a notificação e conferir o contato correto.
4. Na visão do Admin, localizar o mesmo registro e mostrar que ainda não foi atendido.
5. Confirmar atendimento pelo fluxo decidido; retornar ao Admin e demonstrar a atualização e os filtros.
6. Demonstrar uma configuração e seu efeito, conforme L02.
7. Abrir `regras.md`, explicar as decisões P01–P04 e as questões que levaria para alinhamento com produto.
8. Reservar até 15 minutos para a pessoa avaliadora interagir e criar outra solicitação. Não afirmar envio externo, persistência ou recursos que não tenham sido implementados.

## B11 · registro de retorno e contestação

A evolução autorizada em 17/11/2026 amplia P01 e o ciclo acima. [Briefing canônico](briefing-finalizacao-contato.md), com os critérios completos; [validação da implementação](../evidence/chama-retornos/README.md).

- Deslizar abre o formulário sem salvar. Resultado obrigatório, comentário de até 500 caracteres; Outro motivo exige texto não vazio.
- Os sete resultados produzem Pendente, Atendido ou Dispensado conforme o briefing. Tentativas/impedimentos mantêm a pendência e a espera original. Avançar somente depois de salvar; o único pendente continua em foco.
- A Loja vê resultado, comentário, autor e horário; aviso de encerramento preserva formulário e foco. A contestação aparece no acompanhamento e no detalhe.
- Somente a Loja reabre os dois estados finais em até 24 horas inclusivas. Preservar identidade/histórico e renovar o prazo após novo encerramento.
- Admin filtra os três estados e contatos que já tiveram reabertura, inclusive refinalizados. Sinaliza divergência de responsabilidade e exporta histórico. Dispensas ficam fora das conversas e da média.
- Resposta perdida, reconexão, duplo clique ou outra aba não duplica evento nem sobrescreve versão nova. Falhas preservam os campos, não mostram sucesso e exigem consulta antes de repetir uma escrita incerta.
- Migrar o snapshot sem perder IDs, horários ou configurações. Recusar clientes antigos com pedido de recarga, sem converter Dispensado em Atendido.
