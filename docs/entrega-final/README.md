# Entrega final do Chama

Fechamento de 17/11/2026: código consolidado, documentação revisada, processo criativo e publicação a partir da mesma base. Gabriel definiu a curadoria, a preservação do histórico de commits e o encerramento dos previews antigos após a conferência pública.

## Resultado da avaliação

| Frente | Cobertura e resultado |
| --- | --- |
| Código | Typecheck, lint, testes e builds dos 14 projetos: aprovados nos alvos aplicáveis. 212 testes Vitest e cinco testes dos guardas de arquitetura passaram. |
| Central | 75 rotas, incluindo backlog e componentes, em 390/1440 px e temas claro/escuro: 300 verificações sem erro de página ou overflow horizontal. A análise Axe no conteúdo móvel dos dois temas não encontrou achados graves/críticos. O atalho para pular ao conteúdo também foi verificado por teclado e contraste nos dois temas. |
| Apps | 52 verificações de páginas e cenários: estado normal, vazio, carregamento, erro, chegada e conteúdo longo. Sem erro JavaScript ou overflow horizontal nos casos executados. |
| Fluxo integrado | Dez cenários, incluindo criação, máscara/revisão, HTTP/SSE, filtros/CSV, confirmação por teclado, foco, configurações, duplicidade e recuperação de falha no envio. |
| Componentes | Oito tons de MetricCard nos dois temas e navegação de subfluxos de diagramas. O contraste do indicador foi corrigido para os tokens semânticos. |
| Documentação | Links locais conferidos; regras, inventário e proveniência alinhados. Registros anteriores estão identificados como históricos. |
| Credenciais | A varredura examinou textos do histórico, arquivos atuais, ZIPs e PDFs, sem os padrões de credenciais pesquisados. Os relatórios não contêm seus valores. |

[Resumo estruturado](avaliacao.json), [rotas da Central](central.json), [apps e cenários](apps.json), [fluxos](fluxos.json) e [estados de componentes](componentes.json). As capturas selecionadas mostram o [desktop](processo-desktop.png) e o [celular](processo-mobile.png) do capítulo criativo. Os artefatos completos de QA permanecem fora do Git.

## Correções do fechamento

Busca global e navegação por resultados foram incorporadas à arquitetura refinada. A revisão corrigiu contraste de indicadores no tema claro, resolução de links de diagramas com subníveis e contraste do atalho de teclado para pular ao conteúdo no tema escuro. Os controles de tema foram organizados em arquivos nomeados, sem adaptador intermediário redundante.

A raiz mantém uma entrada clara para execução, regras e documentação. Instruções antigas e runners substituídos foram retirados. A curadoria removeu 329 arquivos de evidência sem referência na entrega atual; marcos, fontes editáveis, licenças e comparações selecionadas permanecem versionados. Uma recuperação privada verificável preserva as worktrees, branches, alterações pendentes e configurações retiradas.

## Reproduzir a verificação

Depois de `npm ci`, execute os comandos de qualidade da raiz. Os testes de navegador usam os builds locais e uma API exclusiva, sem credenciais de envio externo. Chrome deve rodar com sandbox e usuário sem privilégios. Configure `CHAMA_ALLOWED_ORIGINS` com as cinco origens locais de teste.

```sh
npm run typecheck
npm run lint
npm test
npm run check:boundaries
npm run check:repository
npm run build
node tools/quality/technical-inventory.mjs --check
```

Inicie a API em uma porta exclusiva, por exemplo 49530, e sirva os builds com `tools/quality/architecture-preview.mjs` em outro terminal. Use somente um ambiente sem as variáveis de envio Web Push. Para reproduzir as portas desta verificação, exporte `CHAMA_QA_API_ORIGIN=http://127.0.0.1:49530`, `CHAMA_QA_PREVIEW_PORT=49520` e `CHAMA_QA_CENTRAL_ORIGIN=http://127.0.0.1:49523`; configure a API para aceitar as origens 49520–49524. Defina `CHAMA_QA_CDP` para o Chrome de teste e, quando o usuário do navegador for diferente, uma pasta gravável em `CHAMA_QA_BROWSER_ARTIFACTS`.

```sh
npm run test:e2e
npm run test:central:e2e
node tools/quality/product-review.mjs
node tools/quality/component-review.mjs
```

O teste de fluxos limpa e restaura **a API informada**. Nunca o aponte à operação pública. Os cenários usam contatos e telefones fictícios, sem habilitar envio externo. A verificação pública confere identidade, recursos e navegação sem reset ou notificações a inscritos.

## Identidade e publicação

`npm run build:release` gera a Central e os quatro frontends independentes. Cada destino expõe `release.json`; ele identifica a revisão exata do artefato. O inventário registra a fonte examinada e hashes de uso, e a API tem seu próprio hash de bundle. O endpoint de saúde confirma disponibilidade, não revisão de código.

A publicação usa os projetos existentes, prepara os deployments antes da promoção e conserva os assets anteriores com fingerprint para páginas já abertas. O estado de contatos/configurações pode ser transferido por snapshot validado na atualização da API. Isso não é persistência durável; inscrições de push podem precisar ser reativadas.

Branches e worktrees de trabalho são retiradas após conferir os destinos públicos, mantendo uma `main` e o checkout principal. Os serviços antigos deixam de depender dessas pastas; a API pública executa um bundle instalado fora delas. O histórico de commits e as tags históricas existentes continuam preservados.

## Limites da comprovação

Axe, testes e inspeção visual não certificam acessibilidade em todos os estados, compatibilidade em todos os dispositivos ou ganho de desempenho. Permanecem avisos de chunks grandes no build. Não houve pesquisa com usuários ou medição de benefício operacional.

Instalação/permissão Android foram relatadas por Gabriel em etapas anteriores. O ciclo físico completo de push e a validação no iPhone não foram repetidos nesta execução. O recorte do desafio usa aviso simulado; a evolução pública possui Web Push real opcional e compartilhamento demonstrativo. Participantes são fictícios e não há autenticação de produção nem banco durável.
