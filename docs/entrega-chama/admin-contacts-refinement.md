# Contatos e cadastros de consulta · 16/11/2026

> Registro de etapa histórica. Decisões, comandos e verificações abaixo correspondem à revisão indicada; consulte a [entrega consolidada](../entrega-final/README.md) para o estado atual.

Implementação do plano escolhido por Gabriel em cinco etapas: consulta → toast → detalhe → cadastros → atividade da home. Admin e Loja compartilham `TableQueryActions`, `TableSortControls`, `TableSort`, `TextFilter`, `ContactDetail` e Toast em `packages/ui`; os apps mantêm composição, permissões de apresentação e navegação. Sem novos serviços ou dependências.

## Comportamento

- Contatos perde o subtítulo e o contador de resultados acima da tabela. A paginação mantém seu total. Atualização usa data real da consulta, com maior destaque.
- Busca por pedido ou trecho da mensagem, sem label visível e com nome acessível. Colunas são locais à URL; pedido e acesso ao detalhe são obrigatórios. CSV inclui todos os resultados filtrados/ordenados e somente as colunas visíveis.
- Detalhe central em duas áreas: mensagem/tempo/histórico e participantes. No celular, uma sequência com cabeçalho fixo e conteúdo rolável. Copiar tem resultado local; não dispara toast. Telefone interno é passado somente pelo Admin. A Loja preserva foco de retorno mesmo ao abrir pelo toast.
- Toast usa estrutura/movimento da B-Boss em `c88dee28c0b56e6f3fb91a08c1dbac6319ac37f6`, tokens Chama, controles compactos sem interferência da altura global, aviso único por item e pausa por mouse/foco. CSV informa “CSV gerado”, sem afirmar que o usuário salvou o arquivo.
- `/lojas` e `/entregadores` mostram os cadastros atuais, inclusive sem contatos. KPIs: cadastros encontrados, contatos criados no período, aguardando e confirmados. Período inicial Hoje. Busca, ordenação, colunas e CSV seguem o padrão compartilhado. Telefones, vínculos e disponibilidade vêm dos dados existentes; não há presença online ou indicadores inventados.
- Referências usam IDs exatos, preservam período e limpam filtros conflitantes. Contagens abrem Contatos com entidade/situação/período. Voltar recupera a URL anterior.
- Atividade fica na home: até cinco contatos, última mudança real por contato no período, pedido/loja/data e abertura do detalhe. Avisos simulados permanecem no dado original, mas saem desse resumo e do histórico apresentado. `/atividade` e `?view=activity` redirecionam para Contatos.

## Validação e limites

Typecheck/lint e 53 testes passaram: Admin 23, Loja 8, UI 22. Limites arquiteturais passaram. Cinco etapas tiveram verificações específicas de navegador e inspeção das capturas. A suíte mantida `tools/quality/contact-refinement-browser.mjs` cobre vínculos, detalhe compartilhado, cópia, foco, toast, atividade e cadastros em 1440/1024/390/320 px. A regressão do Admin passou nos seis grupos, incluindo filtros, paginação, CSV, erros, carregamento, foco e mensagem de 500 caracteres.

Os testes com criação de contato usam `scenario=normal`, que seleciona runtime local; a suíte verifica ausência de POST na API. O preview final é validado separadamente com a API real em leitura. A API compartilhada não precisa reiniciar, e nenhum reset é feito nesta rodada. Os cadastros continuam sendo os participantes definidos pela versão atual; não se adicionou CRUD nem banco de cadastros.

Builds de Admin e Loja mantêm aviso de chunks acima de 500 kB. Não há dependência nova nem alteração de infraestrutura. Isso não constitui uma otimização de carregamento ou homologação por usuários.

Referências externas foram inspecionadas como imagens: Linear contribui com conteúdo/histórico separados das propriedades; Intercom, com contexto dos participantes ao lado da mensagem. A marca permanece Chama. Escolha de Gabriel: duas áreas no diálogo, telefone interno somente no Admin, copiar e navegar, KPIs de cadastro/contatos, Hoje como início, atividade na home sem repetição. Imagens/hashes e notas ficam na [evidência da rodada](../evidence/admin-contacts-refinement/README.md). Não se afirma publicação dessas referências no corpus central.

## Publicação privada

Publicados e conferidos por HTTPS: Admin `:20443` e Loja `:17443`. A consulta real passou em 1440/390/320 px para Contatos, Lojas e Entregadores, sem overflow ou violações automáticas de acessibilidade. O detalhe da Loja foi conferido com dados da API e sem telefone interno. Configurações permanece disponível. Após inspeção visual, o card de Atividade foi compactado e deixou de esticar o painel de pendências ao lado; a revisão foi novamente validada no desktop, em 320 px e no destino.

Sessão/revisão, 184 contatos e hash do snapshot preservados antes/depois. Hashes dos índices servidos conferem com os builds. Publicação preserva chunks antigos e não altera Funnel público, Entregador ou API. Evidência: `deployment.json`, `readback.json` e `review/destination/report.json`.
