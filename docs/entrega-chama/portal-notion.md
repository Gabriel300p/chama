# Chama — central de produto

> Registro de etapa histórica. Decisões, comandos e verificações abaixo correspondem à revisão indicada; consulte a [entrega consolidada](../entrega-final/README.md) para o estado atual.

Migração editorial do essencial do Notion para o portal React existente. O recorte e a navegação foram definidos com Gabriel: público principal avaliador; case na entrada; ciclo principal completo; justificativas de produto; diagramas redesenhados para a web, com exceções sob demanda; detalhe ao lado no desktop e abaixo no mobile; árvore lateral inspirada no Carbon. Manutenção futura no repositório. Notion preservado, sem sincronização automática.

## Conteúdo entregue

Doze rotas: `/`; quatro capítulos de Produto (`/product/overview`, `/product/journey`, `/product/decisions`, `/product/delivery`); `/rules`; `/brand`; `/foundations`; `/components/button`; e três padrões (`/patterns/contact-request`, `/patterns/return-and-confirm`, `/patterns/admin-follow-up`). Todos os seis endereços anteriores foram preservados. Não foi necessário redirecionamento.

O case explica problema, proposta e decisões sem atribuir entrevistas ou métricas inexistentes. A jornada mostra as responsabilidades integradas; os padrões aprofundam o comportamento de cada parte. Links relacionam contexto, fluxos, regras, componentes reais e evidências. O catálogo existente de Button e Foundations é preservado. A árvore tem grupos expansíveis, localização, página atual, índice e anterior/próxima. Mobile usa a mesma hierarquia em menu recolhível. Claro/escuro e animação do tema continuam disponíveis.

Quatro diagramas React/HTML/SVG: V00 (jornada integrada), F01 (solicitar), F02 (retornar/confirmar) e F04 (consultar na operação). Cada um tem seis etapas selecionáveis, descrição, justificativa, referências e exceções. A ampliação abre uma visão maior com foco gerenciado; a alternativa textual completa funciona sem selecionar etapas. Em mobile, a leitura linear apresenta todas as etapas e o detalhe aparece abaixo. O acompanhamento do Admin é paralelo, e a confirmação não depende de sua ciência. Os diagramas não executam o serviço.

Modelos de conteúdo e relações: `apps/docs/src/content/flows.ts` e `types.ts`. Renderizadores compartilhados: FlowExplorer, FlowDiagram e FlowDetail. O template DocPage permanece compartilhado com o catálogo. Páginas com diagramas e recursos são carregadas sob demanda com o recurso nativo de rotas do TanStack. Não houve nova biblioteca ou dependência de serviço.

## Fontes e autoridade

[Manifesto de fontes](portal-sources.json) identifica páginas, URLs, revisões e datas observadas. O conteúdo foi consultado pela integração Notion; sem edição de páginas ou mudança de compartilhamento. As páginas específicas F02/F04 foram conferidas na retomada, assim como o F01 e jornadas. Os metadados não reportaram contagem de blocos omitidos ou truncamento; o manifesto preserva os campos ausentes como null, sem inventar uma garantia de cobertura de todo o workspace.

- [Produto e escopo](https://app.notion.com/p/419e735a39f681d1aa62c4aeb9bb32cb): v0.3; problema, tarefas, fronteiras e hipóteses.
- [Decisões e backlog](https://app.notion.com/p/419e735a39f6817baca1ec823f128376): decisões posteriores D33–D35, sem promover propostas a aprovação.
- [F01](https://app.notion.com/p/419e735a39f68190af10eef06cf8aa5f): Marco 01 v0.4; solicitação, validação, repetição e recuperação.
- [F02](https://app.notion.com/p/419e735a39f68116815cd718be998f9b): Marco 02 v0.5; seleção, retorno e confirmação.
- [F04](https://app.notion.com/p/419e735a39f6819e968cf15f535fda5a): Marco 02 v0.5; busca, filtros, detalhe e retorno.
- [Jornadas e blueprint](https://app.notion.com/p/419e735a39f681d1b9dcc15d59ca90c1): v0.5; tarefas e responsabilidades, sem alegação de pesquisa observada.

`regras.md` continua canônico para regras/decisões. A seção 10 incorpora D33–D35 e registra a escolha desta central em D36, preservando as nove regras fixas. A tabela editorial de decisões é extraída do arquivo durante o build. Diagramas referenciam regras e explicam sua aplicação; não constituem uma segunda fonte normativa. Aprovação do padrão visual dos diagramas não aprova todos os comportamentos. A versão Nx não compartilha a instância do mock entre os três apps: RN03 permanece pendente.

PDFs e ZIPs dos quatro assuntos são importados como assets do build, preservando revisão e bytes originais. Os inputs Nx incluem regras, PDFs, ZIPs e evidências importadas, evitando cache com conteúdo antigo. Não há requisição ao Notion para carregar o portal. Links à origem Notion e ao repositório privado podem exigir acesso; leitura essencial, diagramas e downloads funcionam no preview.

## Referências visuais

A seleção foi definida na conversa e recuperada antes de implementar. Carbon é a referência principal. As capturas foram efetivamente inspecionadas no navegador durante o alinhamento, e Carbon foi revisto na retomada.

- [Carbon Button](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines): árvore lateral hierárquica, contexto da página e níveis distintos de orientação/especificação/código/acessibilidade. Captura local de referência: `/var/lib/codex-browser/chama-carbon-reference.png`.
- [Material Buttons](https://m3.material.io/components/buttons/overview): definição clara e exemplos contextualizados. Não foram importados estilo visual, identidade ou todos os padrões de navegação. Captura: `/var/lib/codex-browser/chama-material-reference.png`.
- [Uber Base Button group](https://base.uber.com/6d2425e9f/p/83b31b-button-group): agrupamento por assunto e situação de revisão próxima do conteúdo. Captura: `/var/lib/codex-browser/chama-base-reference.png`.

A aprovação de Gabriel foi da árvore lateral como Carbon e do case na página inicial. O portal mantém Manrope, cores e movimento existentes, sem copiar marca ou conteúdo integral das referências. No desktop os diagramas usam largura adicional com índice local acima; os demais capítulos mantêm índice à direita quando há espaço.

## Estado do checkout e marca

Base inicial limpa: `bbc2be9`, branch `feat/chama-v1`, checkout `/root/workspaces/welearn-chama`. A frente paralela concluiu a marca C antes desta implementação. O inventário Brand passou a identificar C como kit final e B como histórico, preservando os arquivos e a interface provisória. A aplicação do kit não integra este recorte. Alterações concorrentes de refinamento da marca observadas durante a execução foram preservadas e não fazem parte desta migração.

## Reprodução e evidências

```sh
npm run typecheck
npm run lint
npm test
npm run check:boundaries
npm run build
npm run preview:docs
npm run test:docs:portal
CHAMA_PORTAL_THEME=dark npm run test:docs:portal
npm run test:docs:e2e
node tools/quality/docs-theme.mjs
```

O roteiro de portal usa `CHAMA_DOCS_ORIGIN` (padrão localhost:4423), `CHAMA_PORTAL_THEME` (light/dark) e Chrome com sandbox. No host root, a execução usou launcher temporário que entrega apenas o perfil descartável ao usuário nobody. `CHAMA_DOCS_RESOLVE=100.64.50.73` permitiu resolver o hostname Tailscale no Chrome sem desativar validação TLS. Sem mudança de credenciais, políticas ou navegador compartilhado.

O roteiro verifica 12 rotas em 1440/390 px nos dois temas, os quatro diagramas e suas 24 etapas, exceções, teclado, ampliação e restauração de foco, descrição textual, regras canônicas, decisões extraídas, histórico, menu, Button real e hashes SHA-256 dos oito downloads. As capturas verificam hierarquia, leitura e conectores; não provam benefício de usabilidade com pessoas.

Preview existente: https://pure-pandora.tail323ebb.ts.net:14443/ → 127.0.0.1:51888, serviço `chama-docs-preview.service`. A publicação continua privada na tailnet; não é implantação do backend. O serviço transitório não configura inicialização após reboot.

## Resultado da validação

Typecheck e lint passaram nos sete projetos; os 12 testes de domínio/serviço passaram; limites de importação passaram em 90 arquivos; os quatro builds passaram. A central passou nos dois temas, em 56 auditorias Axe A/AA nas rotas e diálogos ampliados. Os testes de regressão do catálogo (16 verificações) e do tema (incluindo movimento normal/reduzido e 20 auditorias Axe) também passaram. Não houve erros de console nas execuções concluídas.

As capturas de case, jornada e padrão foram inspecionadas em desktop/mobile e claro/escuro, conferindo leitura, hierarquia e conexão dos nós. Os oito arquivos de aprofundamento foram comparados por SHA-256 aos originais locais. A central preserva a equivalência das regras dos fluxos; não foi feita validação humana de conteúdo com o avaliador.

[Galeria e relatórios desta migração](../evidence/chama-product-central/index.html). A evidência técnica registra revisão-base e hashes dos arquivos implementados. Erros iniciais de rolagem de tabela no mobile foram corrigidos com regiões nomeadas acessíveis por teclado; a auditoria passou após as correções.

## Limites e próximo marco

O portal não implementa sincronização do mock, apoio, pausa, configurações ausentes, instalação PWA ou testes humanos. Matrizes completas, arquitetura detalhada e originais permanecem material de aprofundamento. Não houve edição do Notion ou dos assets de marca, criação de infraestrutura externa ou custo de serviço adicional.

O build acusa chunk principal do portal acima de 500 kB minificado (aproximadamente 513 kB / 165 kB gzip); diagramas e páginas de aprofundamento já são carregados por rota, mas essa divisão não elimina o aviso. Downloads somam cerca de 3,8 MB emitidos como arquivos separados e não são carregados na leitura inicial. Os apps de produto mantêm avisos de tamanho anteriores. Esses números não são prova de desempenho melhor ou pior no uso real.

Próximo marco: revisão humana do case e dos comportamentos especificados, seguida da integração funcional do mesmo contato nos três perfis. A expansão da biblioteca e a aplicação da marca seguem seus escopos próprios.
