# Chama · entrega do portfólio público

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

A validação local desta integração está em [local-report.json](../evidence/chama-portfolio/local-report.json). A [primeira verificação HTTPS](../evidence/chama-portfolio/first-https-report.json) incluiu três minutos de SSE e isolamento de visitantes, antes da integração final das configurações. A evidência final da publicação será registrada com seu endereço, revisão e horário; relatórios históricos não a substituem.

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
