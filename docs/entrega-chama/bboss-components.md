# Solicitante: componentes originais da B-Boss

> Registro de etapa histórica. Decisões, comandos e verificações abaixo correspondem à revisão indicada; consulte a [entrega consolidada](../entrega-final/README.md) para o estado atual.

Gabriel apontou que a tabela e os filtros originais não estavam em uso. A implementação anterior eram adaptações simplificadas. O plano aprovado foi portar a família original e ligar o solicitante diretamente a ela, preservando o tema escuro Chama e o escopo da loja.

## Implementação

Origem local: `gabriel300p/bboss`, revisão c88dee28c0b56e6f3fb91a08c1dbac6319ac37f6. Foram portados 24 módulos de CRUD, primitivas, animações e toast. O [manifesto](../../packages/ui/bboss-port.json) registra paths, hashes e adaptações; a [auditoria de origem](../evidence/chama-bboss-components/source-audit.json) confere os hashes dos arquivos originais contra os objetos Git disponíveis. Não afirma atualização do remoto.

A loja usa `ResponsiveCrudDataTable`, `OptimizedTable`, `CrudMobileList`, `CrudPagination`, `TableSort`, `CrudTableFilters`, `TextFilter`, `Funnel`, `ToastProvider`, `ToastViewport` e `ToastItem`. Filtros abrem Popover/Command pesquisável; a tabela mantém controles ASC/DESC e páginas numeradas; cartões têm expansão individual/global. Toasts mantêm barra de progresso, expansão de descrição e ação, com pausa por mouse/foco, cleanup de timers e movimento reduzido.

Consulta, URL, colunas, CSV e regras ficam na loja. Seleção em lote está desabilitada. `ColumnVisibility` e exportação são componentes próprios do Chama. Os nomes antigos permanecem como adaptadores para consumidores existentes. O admin e entregador não foram migrados.

A única dependência nova é cmdk, exigida pelo filtro original; sem serviço novo, custo contratado, credencial ou regra da B-Boss. O projeto compila sem o checkout doador. As alterações da Central até 60f2dfa foram incorporadas. Seus exemplos de busca e toast foram ajustados às APIs portadas; o catálogo descreve agora os componentes reais.

## Verificação

- Lint, typecheck, testes e builds nos 13 projetos: passaram; 57 testes em 15 arquivos, incluindo 22 testes de UI.
- Fronteiras: 297 arquivos, sem imports entre apps ou dependências proibidas de UI/domínio.
- Solicitante no navegador: 14 grupos passaram; desktop 1440/1024 e móvel 390/320, teclado, filtros pesquisáveis e combinados, expansão, URL/recarga/voltar, ordenação, paginação, colunas, CSV completo/protegido, vazios, validação, duplicidade e ação/pausa dos toasts. Auditorias WCAG 2 A/AA e 2.1 AA sem violações detectadas nos estados exercitados.
- Suíte completa dos três apps: 8 grupos passaram, incluindo os 14 grupos detalhados do solicitante, gestos do entregador e controles do admin. Sem erros de página.
- Pixels inspecionados: tabela desktop, popover aberto, cartões móveis expandidos e toast. Superfícies e campos mantêm o tema Chama; os controles e a estrutura vêm da implementação original. Não equivale a pesquisa/homologação com usuários.

[Relatórios e capturas](../evidence/chama-bboss-components). Integração em API isolada: oito grupos passaram, incluindo criação/recebimento/confirmação nas duas lojas, métricas, reenvio idempotente, desconexão/reconexão e reinício. A API principal não foi reiniciada. A biblioteca interativa da Central passou em claro/escuro: dois grupos e 14 auditorias, sem erros ou violações detectadas, cobrindo tabela, paginação, filtros, colunas, CSV e os quatro tipos de toast. O destino [Tailscale](https://pure-pandora.tail323ebb.ts.net:17443/contatos) foi conferido com TLS válido: HTML/assets idênticos aos builds, tabela/filtro original operáveis, desktop/móvel sem overflow e download real de CSV. A API principal manteve processo 586309, sessão e snapshot de 184 contatos, com 93 da Loja da Esquina. Nenhum registro foi criado/removido nessa conferência.

Os builds mantêm aviso de chunks acima de 500 kB. Esta correção não inclui divisão do bundle nem homologação com usuários. [Resumo verificável](../evidence/chama-bboss-components/checks.json).

## Ajustes do histórico — 16/11/2026

Feedback posterior de Gabriel: retirar o contorno laranja da busca ao abrir filtros, apresentar colunas somente com engrenagem à direita da primeira linha, colocar exportação ao lado e alinhar o cabeçalho Mensagem à esquerda. A busca do Command usa indicação neutra no separador inferior durante o foco. A engrenagem mantém nome acessível “Colunas”; o componente oferece iconOnly opcional. CrudTableFilters recebe ações opcionais na primeira linha e mantém limpeza junto aos chips para liberar essa linha. No celular, os controles se distribuem em linhas sem overflow.

Filtro por data específica ou intervalo personalizado ficou registrado como melhoria futura B08 em [decisões e backlog](../definicao-chama/04-decisoes-backlog.md). Não foi implementado nesta revisão; os períodos prontos continuam disponíveis.

Lint e tipos passaram em loja/UI; build da loja passou. Conferência no Tailscale com TLS válido em 1440, 1024, 390 e 320 px: alinhamento desktop, engrenagem sem texto, foco neutro, busca/limpeza de filtro, seleção/restauração de colunas e download de CSV. Auditoria WCAG 2 A/AA e 2.1 AA no popover sem violações detectadas. [Evidências](../evidence/chama-history-refinements/report.json).
