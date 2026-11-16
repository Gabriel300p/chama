# Admin Chama · dashboard e consulta de contatos

Implementação de 16/11/2026, no checkout `chama-requester-architecture`, sobre a base `18a420b566aaf88aaa2552c0e3e05cb48bd95983`, preservando alterações concorrentes de loja, central e marca. Escopo definido em conversa antes da implementação; nenhuma mudança foi feita durante o planejamento.

## Decisões e resultado

- Arquitetura do painel da barbearia B-Boss adaptada para Chama; frontend com serviço mockado, sem backend novo.
- Brand Chama existente e guia escuro; a aparência da B-Boss foi expressamente excluída.
- Dashboard com total, pendentes, conversas confirmadas e média até confirmação; volume, distribuição por loja, pendências e atividade.
- Indicadores por criação no período, Brasília; atividade por data do evento. Todas as pendências, mais antigas primeiro, independem do período. “Ver todos” abre contatos pendentes em Todos os períodos.
- Tabela com busca por referência, filtros combinados, ordenação, páginas de 10/25/50, URL recuperável, cards móveis e detalhe em diálogo central. Telefones da loja e do entregador permanecem distintos.
- Admin consulta; não cria, edita, exclui nem confirma atendimento. Apoio, pausa, exportação, personalização de colunas e autenticação permanecem fora desta entrega.

## Origem e referências

Revisão B-Boss: `c88dee28c0b56e6f3fb91a08c1dbac6319ac37f6`, disponível localmente e confirmada no remoto durante o planejamento. Foram inspecionados MainLayout, DashboardShell/DashboardLayout, HomeExecutiveDashboardSection e BarbershopStaffDataTable; padrões de organização e composição foram adaptados ao npm/Nx/Biome do Chama.

O [registro de design](../design/README.md#admin--dashboard-e-contatos--16112026) identifica imagens vistas, suas contribuições e o feedback literal. Assets canônicos em `packages/assets`. Não foi adotada uma nova referência estética de mercado.

## Validação

O comando `npm exec -- nx run admin:test` verifica seleção, filtros combinados, períodos em Brasília, ordenação antes da paginação, limites de página, limpeza, parâmetros inválidos, métricas, média sem dados e pendências globais. `npm exec -- nx run admin:e2e` verifica o fluxo real sobre o serviço mockado, com Chrome sem privilégios e sandbox ativo. Aceita `CHAMA_ADMIN_ORIGIN`, `CHAMA_QA_OUTPUT` e `CHAMA_ADMIN_CHECK` para selecionar blocos do mesmo teste; o launcher é definido por `CHAMA_CHROME` quando necessário no host.

A suite geral de navegador consome o mesmo `verifyAdmin`, evitando expectativas desatualizadas sobre a interface anterior. Evidências finais e resultados são registrados após a revisão no navegador.

## Limites

Cada app continua com sua instância em memória. Recarregar restaura os exemplos. Não houve sincronização entre perfis, envio real, persistência ou validação com pessoas. No cenário `error`, o mock falha em todas as consultas, inclusive na nova tentativa; isso é intencional e não comprova recuperação de uma indisponibilidade externa.

Foi acrescentado TanStack Table 8.21.3 e seu table-core, além de declarações explícitas de dependências já usadas pelo workspace. Não há novo serviço, hospedagem ou custo recorrente. Os previews existentes foram preservados; nenhum deploy externo foi realizado.

## Resultado verificado

- Typecheck, lint, 10 testes do Admin e build passaram; bibliotecas UI/data/domain/demo passaram nos checks disponíveis (mais 14 testes). Loja, entregador e docs passaram em typecheck/lint/build; os 3 testes da loja também passaram no checkout observado.
- Fronteiras: 203 arquivos, sem violações de imports entre apps, repositórios, UI/data ou domínio/runtime.
- Cinco blocos de navegador passaram: dashboard; consulta/paginação/URL; filtros/detalhe/foco/scroll; responsividade/mensagem longa; vazio/carregamento/nova tentativa/links históricos. Chrome com sandbox, viewports de 320, 390, 1024 e 1440 px. O relógio do navegador foi fixado para testar o dia de Brasília sem depender da hora de execução.
- As verificações axe executadas não encontraram violações. Isso não constitui certificação de acessibilidade ou teste com pessoas.
- Build servido em `http://127.0.0.1:4425`: rotas diretas, logo compilado, fontes locais, detalhe e ciclo de foco conferidos. Na entrada direta de contatos, foi observado somente o chunk inicial; o chunk de gráficos foi solicitado ao navegar para o dashboard. A inspeção final não registrou erros de execução.
- O Vite ainda avisa sobre chunk inicial acima de 500 kB: 554,22 kB / 166,56 kB gzip; dashboard sob demanda 376,76 kB / 110,01 kB gzip. Não foi ampliado o escopo para uma otimização geral de bundle.

[Evidências e resultados](../evidence/admin-v1/verification.json). Revisão visual do build: [dashboard desktop](../evidence/admin-v1/dashboard-desktop.png), [dashboard no celular](../evidence/admin-v1/dashboard-mobile.png), [pendências no celular](../evidence/admin-v1/dashboard-mobile-pendencias.png), [tabela desktop](../evidence/admin-v1/contatos-desktop.png), [paginação](../evidence/admin-v1/contatos-paginacao.png), [contatos no celular](../evidence/admin-v1/contatos-mobile.png) e [diálogo](../evidence/admin-v1/detalhe-mobile.png).

A aplicação de desenvolvimento permanece em `http://localhost:4322`. O preview local do build usa 4425, preservando o preview anterior em 4422 e os serviços existentes. Nenhum commit, push ou deploy externo foi realizado por esta entrega.

## Acesso privado pelo Tailscale

Após a entrega, Gabriel pediu o link Tailscale. Foi adicionado um endpoint privado via Tailscale Serve, preservando os demais handlers: `https://pure-pandora.tail323ebb.ts.net:19443/`, com `/contatos` para a tabela. O destino é o preview em `127.0.0.1:4425`; o hostname exato foi incluído em `preview.allowedHosts`, sem liberar hosts arbitrários. Raiz, rota direta, JavaScript e CSS foram verificados por HTTPS na interface Tailscale, usando resolução explícita para o IP do próprio nó (o resolver DNS do host não resolve o nome MagicDNS). O acesso depende do preview em execução e do dispositivo conectado à tailnet; não foi habilitado Funnel ou acesso público.

## Evolução · configurações de operação e tabela

Escopo fechado em conversa: frontend do Admin, disponibilidade por loja com motivo obrigatório, tempo visual de atenção global e preferências da tabela. Motivo de 1–500 caracteres após remover espaços nas extremidades; minutos inteiros positivos, inicialmente 15. Pausa/retomada exigem confirmação, só alteram o estado após sucesso e preservam contatos. A retomada remove o motivo atual; não foi incluído histórico operacional.

Atenção aplica-se somente a pendências no limite ou depois do tempo configurado, com ícone e texto em dashboard, tabela e cards. Não altera status, filtros, ordenação, indicadores ou confirmação do entregador. Não representa SLA. A pausa demonstrada não bloqueia o app da loja; a integração entre perfis continua fora deste recorte.

Tabela: colunas Loja/contato, Entregador e Espera opcionais; Pedido/data, Situação e Detalhes sempre presentes. Densidade confortável/compacta e quantidade padrão 10/25/50. Salvar aplica e persiste preferências neste navegador; Descartar recupera a versão salva. Pausas, motivos e limiar continuam temporários. Rascunhos de Operação/Tabela sobrevivem à troca de aba e a saída com alterações pede confirmação. Falha de armazenamento não exibe sucesso ou perde o rascunho.

A URL explícita prevalece sobre a quantidade padrão salva. Ao voltar de Configurações para Contatos, usar o padrão e a primeira página, preservando filtros. O controle na própria lista permanece transitório. Aparência permanece a brand Chama já definida; nomes/telefones, consultas favoritas, personalização do dashboard, novos temas, apoio e autenticação não foram acrescentados.

Os contratos e hooks de operação são aditivos. Preferências de tabela têm provider do Admin com formato local versionado; não são persistidos contatos, disponibilidade ou motivos. `/__demo` passa a descrever os cenários realmente presentes no Admin. Nenhum serviço externo ou custo recorrente foi adicionado.

### Validação desta evolução

- Typecheck, lint e builds passaram para Admin, UI, data, domain, demo, loja, entregador e docs nos alvos disponíveis. Os 37 testes de Admin/domain/demo/data passaram. As fronteiras passaram com 233 arquivos e nenhuma violação.
- Quatro blocos de configurações passaram no build pelo endereço HTTPS privado do Tailscale: pausa/retomada, atenção/rascunhos, preferências/URL/armazenamento e carregamento/erros/nova tentativa/teclado. Dois blocos existentes de contatos também passaram, cobrindo paginação, filtros, ordenação, URL e diálogo.
- Foram realizadas 12 verificações axe sem violações nos cenários testados. Configurações foram verificadas em 320, 390, 1024 e 1440 px, com Chrome e sandbox ativo. Isso não constitui certificação de acessibilidade ou teste com pessoas.
- Raiz, Contatos e Configurações responderam por HTTPS; os nove assets servidos coincidem byte a byte com o build local. O certificado foi validado, usando resolução explícita do hostname para o IP Tailscale do próprio nó. O endpoint continua privado e depende do preview em execução.
- O chunk inicial mede 572,95 kB / 171,65 kB gzip; configurações sob demanda, 57,44 kB / 19,75 kB gzip. Permanece o aviso do Vite sobre chunk inicial maior que 500 kB.

O alvo `admin:settings-e2e` usa o runner do projeto. `CHAMA_SETTINGS_CHECK` seleciona blocos; `CHAMA_ADMIN_ORIGIN`, `CHAMA_QA_OUTPUT` e `CHAMA_CHROME` definem destino, evidências e executável. `CHAMA_BROWSER_HOST_RESOLVER` permite a resolução explícita no Chrome, sem desabilitar a validação TLS.

[Abrir Configurações no Tailscale](https://pure-pandora.tail323ebb.ts.net:19443/configuracoes). [Registro de verificação](../evidence/admin-settings/verification.json), [Operação](../evidence/admin-settings/operation-desktop.png), [pausa com motivo](../evidence/admin-settings/pause-dialog.png), [preferências](../evidence/admin-settings/table-settings-desktop.png) e [preferências no celular](../evidence/admin-settings/table-settings-mobile.png).

O resultado permanece no checkout e no preview existente; sem commit ou push nesta evolução. Pausas e tempo de atenção continuam simulados no Admin. Somente as preferências da tabela ficam salvas neste navegador.

## Consolidação e adoção da biblioteca B-Boss

Plano aprovado nesta conversa: sincronizar primeiro, preservar as entregas anteriores do Admin e adotar a biblioteca entregue pela frente `chama-bboss-components`. Esta frente é responsável pela integração/Admin/limpeza; a outra mantém a biblioteca. A base integrada observada inicialmente era `4c66cf470f42ceb7fc3599861dce6d529b71673b`. O trabalho do Admin veio de `chama-requester-architecture`, sobre `18a420b566aaf88aaa2552c0e3e05cb48bd95983`, sem editar sua worktree original. A Central concluída em `7f4512c8c72d1759d394d7f270a6e1e4314052f0` foi conciliada preservando ambas as decisões de design.

Decisões: consulta completa sem seleção em massa; filtros em popover pesquisável com um valor por filtro; preservar parâmetros e preferências; CSV de todos os resultados filtrados e ordenados, conforme colunas visíveis; avisos de conexão e toasts compartilhados. A identidade permanece Chama. Referência visual recuperada e inspecionada: captura anterior `docs/evidence/admin-v1/contatos-desktop.png`, para shell, superfícies, tipografia e conteúdo. A origem de código portado é registrada pela biblioteca, sem dependência de execução do repositório doador.

Conciliação operacional: a entrada normal do Admin passa a usar a API HTTP/SSE existente; cenários explícitos continuam isolados. Pausas e limiar continuam temporários neste Admin. Reinício da sessão compartilhada permanece disponível somente por confirmação em `/__demo`. Exportar não modifica contatos; o CSV exclui ações, IDs técnicos e campos não presentes nas colunas. Confirmações de gravação usam toasts, preservando foco e os erros dos formulários.

A validação desta consolidação, revisão publicada, readback da PR/previews e inventário da limpeza serão acrescentados após os checks finais. Resultados das seções anteriores descrevem suas revisões históricas.


## Integração posterior no portfólio público — 16/11/2026

O relato acima preserva o recorte e o preview da frente do Admin. Na integração posterior, o acesso normal passou ao HttpContactService compartilhado. Disponibilidade e tempo de atenção ficam na sala em memória do visitante, persistem ao recarregar e atualizam por SSE. Pausa é revalidada na criação de contatos da Loja; retomada permite usar o rascunho preservado. Cenários explícitos continuam locais e isolados. A interface foi importada por cópia somente leitura, sem alterar o checkout de origem. [Entrega integrada, critérios e evidências](portfolio-publico.md).
