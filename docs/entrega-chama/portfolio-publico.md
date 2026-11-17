# Chama · entrega do portfólio público

> Registro de etapa histórica. Decisões, comandos e verificações abaixo correspondem à revisão indicada; consulte a [entrega consolidada](../entrega-final/README.md) para o estado atual.

Recorte de 16/11/2026. A Central e os três perfis são publicados como arquivos estáticos na Vercel Hobby; o serviço mockado funcional permanece em memória na VPS existente. O [contrato de publicação](../architecture/public-portfolio.md) descreve rotas, sessões, operação e limites.

## Conferência com o briefing

Fonte consultada pelo conector Google Drive: [desafio-wefit_3.pdf](https://drive.google.com/file/d/1ItUDhsEGV5JfOsER3X8_MwW1Jv9NjNKq/view), modificação informada em 12/11/2026 às 20:24:28 UTC. O PDF exige três visões separadas, mesmo serviço mockado, registro funcional, notificação simulada, Admin com configurações/lista/filtro/status, telefones distintos e regras documentadas. Login, banco e envio externo não são obrigatórios. Não exige que o mock rode dentro do navegador; HTTP/SSE com memória no servidor preserva esse recorte.

| Critério | Comportamento desta revisão | Evidência executável |
| --- | --- | --- |
| CA01 | Rotas próprias, sem login; telefone interno somente na visão administrativa. | `portfolio-browser.mjs`: perfis/telefones e seis abas. |
| CA02 | Referência arbitrária nova é aceita, sem consulta a catálogo de pedidos. | Criação com referência `PORTFOLIO-*` digitada no formulário. |
| CA03 | API registra contato e evento `notified`; Entregador recebe o contexto por SSE. | Criação na Loja, detalhe administrativo e atualização sem reload. |
| CA04 | O mesmo contato aparece nos três apps desse visitante. | Criação/confirmação e isolamento de outro navegador. |
| CA05 | Telefone de retorno `11900000001` é distinto do interno `11900000011`. | Número visível no Entregador, dois campos no detalhe do Admin e ausência do campo interno na Loja. |
| CA06 | Lista administrativa preserva todos os registros, com paginação e status. | Suite de consulta do Admin, modelos de seleção e lista após criação. |
| CA07 | Só a confirmação explícita pelo Entregador muda para conversa confirmada. | Cancelamento/confirmação nas suites; Admin reflete o status. |
| CA08 | Filtro de status oculta/exibe o registro sem removê-lo da API. | Grupo CA01–CA08 e contagem do snapshot após limpar filtro. |
| CA09 | Pausa com motivo bloqueia novos envios; retomada libera o rascunho; tempo de atenção muda destaque. | Grupo CA09 no navegador e testes de configurações por sala na API. |
| CA10 | Sala vazia mostra “Nenhum retorno pendente”; novo envio substitui o vazio. | Reinício vazio seguido de criação no fluxo compartilhado. |
| CA11 | Aviso interno simulado, sem provedor externo; estado somente em memória. | Eventos, testes de expiração/capacidade e operação da unit dedicada. |

A validação local desta integração está em [local-report.json](../evidence/chama-portfolio/local-report.json). A [primeira verificação HTTPS](../evidence/chama-portfolio/first-https-report.json) incluiu três minutos de SSE e isolamento de visitantes, antes da integração final das configurações. A [validação pública final](../evidence/chama-portfolio/public-browser-report.json) passou nos dez grupos, incluindo três minutos de SSE no domínio permanente, sem login ou bypass. A [conferência HTTP](../evidence/chama-portfolio/public-readback.json) compara sete rotas com o build. Revisão, implantação, unit e limites estão em [publication.json](../evidence/chama-portfolio/publication.json). Relatórios históricos não substituem essa execução.

## Construção e verificações

A API original, transporte, dados, domínio, UI e apps passaram em typecheck, lint e testes nos 13 projetos Nx. A integração manteve a interface revisada do Admin, com origem registrada em [admin-import.json](../evidence/chama-portfolio/admin-import.json), adaptando seus providers ao HTTP normal e preservando cenários explicitamente locais. A cópia não alterou o checkout de origem ou seu preview.

Foram acrescentados testes de isolamento entre visitantes, cookie, limite de salas/contatos, idempotência no limite, expiração sem recriação automática, pausa/retomada por sala, validação e reinício de configurações. O transporte também verifica perda do evento SSE de expiração: a leitura HTTP identifica o 410 e aguarda retomada explícita.

O navegador exercita seis abas, criação e confirmação, rotas diretas, recarregamento, rascunho ao navegar, retry após resposta perdida, desconexão sem fila de envios, recuperação e configurações com efeito real. O teste prolongado tem flag própria: quando não executado, o relatório o marca como `skipped`, nunca como aprovado. Não são benchmarks; tempos registrados representam aquela execução.

## Apresentação e uso de IA

A trilha `/apresentacao` soma 12 minutos: problema (1), escolhas (2), produto (3), linguagem (1), construção (3) e evidências (2). O encerramento propõe até 15 minutos de uso real pela pessoa avaliadora: criar, conferir, confirmar, filtrar e experimentar pausa/retomada. Deve-se abrir `regras.md` e discutir associação de destinatários, canal operacional e controle de acesso.

A IA foi usada para implementar serviço/cliente/interfaces/documentação e executar verificações. Os registros da Central distinguem propostas da IA, revisão de Gabriel e resultado observado. Aqui, a revisão do comportamento encontrou a pausa ainda limitada ao Admin e a integrou à regra de criação no servidor. Testes também cobrem falhas e limites que uma mudança visual sozinha não demonstraria. Não houve pesquisa com usuários, impacto operacional medido ou apresentação já realizada à banca. O histórico iterativo não é apresentado como construção concluída em uma única sessão de duas horas; o alinhamento de prazo L07 permanece documentado.

## Operação e limites

Uma nova demonstração começa com exemplos. Limpar/restaurar afeta apenas seu visitante; duas horas de inatividade ou reinício do processo exigem retomada. Dados operacionais não vão para banco ou localStorage. Preferências visuais da tabela ficam no navegador. Há até 100 salas e 500 contatos por sala.

Não foi contratado plano pago ou novo servidor. Há consumo adicional de RAM/tráfego da VPS, Funnel e cotas Hobby. A disponibilidade da API depende desses componentes; não há SLA. Apoio integrado, autenticação de produção, persistência e notificações externas seguem fora desta entrega. Regras históricas foram preservadas com novas decisões anexadas; [regras.md](../../regras.md) oferece a entrada canônica pedida pelo briefing.


## Publicação concluída

Endereço público: https://chama-central.vercel.app. Build da revisão `09426acc1345348635eafcdfd16a4314740307c2`, com árvore limpa no momento da geração; deployment `dpl_3MBShk91jqr5NsTh7gSNANwNEyb9` promovido sem reconstrução. A branch de entrega contém os acréscimos posteriores de documentação e evidência, preservando os mesmos arquivos de apps/pacotes/configuração publicados.

A suite nativa final passou em typecheck/lint/test nos 13 projetos, com 90 testes, e as fronteiras passaram com 355 arquivos. Foram conciliados os componentes CRUD/toast, os cards 3D da Central e a conclusão do Admin com preferências/CSV. Os controles de demonstração e a integração HTTP/SSE foram preservados. O bypass temporário criado pela CLI para validar o deployment foi revogado; a proteção de deployments permaneceu inalterada. O acesso público foi demonstrado por navegador novo e requisições sem credenciais.

A API pública permanece habilitada em sua unit dedicada. O preview estático local usado nos testes pode ser encerrado sem afetar o site ou o serviço público. A tentativa de avisar a outra frente pela ferramenta de conversas foi recusada por `already has an active writer`; seus commits foram conciliados pelo Git e seus consumidores ativos foram preservados.

### Revisão visual posterior da Central

A publicação seguinte usa o runtime de `f0586d87f201f426273a4548a0016f36fd7ab394`, deployment `dpl_4zCScPR3wLBU4KsbRXhZPspuwHEz`, promovido sem reconstrução. Inclui sacola/terminal e prancheta/status/gráfico, título “O bairro chama.” e link para a landing React em `/marca/`. A [evidência específica](../brand/README.md#histórico-preservado) registra navegação pública sem credenciais, larguras/temas, prefixo de assets e readback do kit. O indicador de árvore pendente do build corresponde somente ao relatório privado de publicação; apps, pacotes e configuração estavam commitados na revisão indicada. As verificações operacionais anteriores permanecem históricas, sem nova alegação de execução dos três minutos de SSE nesta revisão visual.

A correção posterior do título completo e destaque da landing usa o runtime `0e7f5a2f38ccbff2d4d91410a2ae1adc4235e434`, deployment `dpl_9KMqkMV7CMawQbxx6w7yeWm8Ayyz`, no mesmo domínio. [Registro e verificações](../brand/README.md#histórico-preservado).

A revisão tipográfica seguinte usa o runtime de árvore limpa `0e8f59032b299757d28db4cb07ac991aaba37064`, deployment `dpl_6TXdaEJGHjaouYqyzBbppszGce5c`, no mesmo domínio: título em uma linha e pesos/ajustes da hero iguais aos da landing. [Verificação renderizada e publicação](../brand/README.md#histórico-preservado).

A revisão da navegação, hierarquia e ações dos apps usa o runtime de árvore limpa `f4810a0f6994172557dbc335918357bf061ece52`, deployment `dpl_E6ev9jAShEvfFM5UVaiHwdsYaMDd`, no mesmo domínio. [Implementação, capturas e verificações](../evidence/chama-home-navigation/README.md).
