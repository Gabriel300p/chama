# Parecer da entrega consolidada — Chama

Conferência de 17/11/2026. As fontes examinadas estão em `sources.json`; o inventário registra os manifests, o lockfile e hashes dos arquivos de uso. O `release.json` identifica a publicação efetiva, que pode incluir uma revisão documental posterior à fonte de código examinada.

## Estado do produto

Loja, Entregador e Admin compartilham contatos e configurações por API HTTP/SSE. A base usa três lojas e um entregador fictícios. A confirmação declara conversa realizada. A operação não oferece banco, autenticação de produção ou fila de envio offline. O canal interno funciona sem envio externo; Web Push real é uma evolução opcional dependente de configuração e permissão.

## Consolidação

A entrega reúne a arquitetura refinada, as correções dos apps e a busca global da Central. Entradas, features, APIs públicas, UI, domínio, dados, transporte e assets possuem responsabilidades explícitas. A curadoria retirou relatórios brutos e instruções obsoletas da árvore atual; os marcos úteis, suas fontes e a evolução dos commits permanecem preservados.

O capítulo de processo criativo relaciona propostas, decisões de Gabriel, implementação e evidências. Ele não apresenta o diário seletivo como uma transcrição integral nem atribui à IA decisões humanas ou resultados de negócio que não foram medidos.

## Verificação

A [avaliação final](../entrega-final/README.md) é o registro dos cenários e da revisão conferida: checks nativos, navegação em todas as rotas, temas, responsividade, teclado, foco, downloads e integração dos três apps. Relatórios anteriores continuam identificados como históricos e não substituem a verificação da versão consolidada.

Os testes que limpam dados, criam contatos ou verificam notificações usam uma API isolada. A verificação pública confere navegação, identidade e recursos sem reset ou envio de avisos para inscritos.

## Operação e limites

A API instalada executa um bundle de código somente leitura sob usuário de serviço sem privilégios, com limites e configuração fora do Git. Um snapshot de atualização pode conservar contatos e configurações; não oferece persistência durável. A publicação é conferida antes da promoção e preserva um retorno para a versão anterior.

Os resultados sustentam os cenários efetivamente executados. Não são certificação de acessibilidade, pesquisa com usuários ou medição de ganho de desempenho. Instalação e permissão Android foram relatadas por Gabriel; o ciclo físico completo de push e o iPhone continuam fora da comprovação dos testes de navegador.

## Manutenção

`node tools/quality/technical-inventory.mjs` atualiza a proveniência da fonte; `--check` verifica os hashes e o lockfile sem editar. Atualize o registro da entrega e a identidade de publicação quando houver nova revisão. Não atribua ao endpoint de saúde uma revisão que ele não informa.
