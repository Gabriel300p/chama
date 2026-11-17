# F01 completo — documentação web

> Registro de etapa histórica. Decisões, comandos e verificações abaixo correspondem à revisão indicada; consulte a [entrega consolidada](../entrega-final/README.md) para o estado atual.

Recorte acordado com Gabriel: usar **Solicitar contato** como primeiro fluxo exemplar, preparar a estrutura enquanto os apps são construídos e revisar o resultado antes de expandir os demais. Três diagramas completos e conectados; explicações junto às decisões; conteúdo existente, sem novos selos de construção ou aprofundamento editorial nesta rodada. Decisão registrada em D37 do `regras.md`.

## Implementação

Rota existente: `/patterns/contact-request`. Prévia: https://pure-pandora.tail323ebb.ts.net:14443/patterns/contact-request#fluxo.

- F01.1: percurso principal, 7 nós / 6 conexões.
- F01.2: validação e duplicidade, 12 nós / 12 conexões.
- F01.3: resultado e recuperação, 9 nós / 9 conexões.

Os originais em `diagramas-v04/originais/f01-*.drawio` permanecem intactos. `tools/docs/convert_f01.py` usa somente a biblioteca padrão do Python para extrair IDs, textos, geometria absoluta, raias, tipos de formas, âncoras e pontos das conexões. Gera `apps/docs/src/content/f01.generated.json`, versionado e consumido pelo React. Não há dependência de Python ou draw.io no build ou no navegador.

Atualizar fonte: editar o `.drawio`, executar `python3 tools/docs/convert_f01.py`, revisar o diff e executar `python3 tools/docs/convert_f01.py --check`. A checagem é parte do teste de F01. Não executar os geradores históricos sobre os originais desta revisão.

O SVG mantém ações, losangos, eventos, subprocessos, continuidades, 27 conexões e seus rótulos. Sete notas de produto/engenharia permanecem abaixo do desenho e na alternativa textual. As referências F01.2/F01.3 ficam sob os subprocessos. Moldura, cabeçalho e rodapé editoriais do papel não são repetidos no canvas; título, entrada e proveniência passam à página web.

Seleção por clique/teclado, detalhe adjacente, caminhos de saída, navegação entre subprocessos e retorno ao processamento do mesmo envio. Zoom manual de 20% a 200%, ajuste à área, escala original, arraste do fundo, scroll nativo e setas na área. Textos SVG selecionáveis; alternativa textual com os 28 nós, 27 conexões, notas e continuidades. Modal reutiliza `Modal` de `@chama/ui`, com Escape e restauração de foco.

Reutilizados: `DocPage`, `SourceNote`, `Button` e `Modal` reais; tokens de superfície, texto, borda, link e foco; tema e preferência existentes. Cores de diferenciação das formas foram adaptadas dos originais aos dois temas, com CSS restrito ao F01. A transição SVG usa a curva existente de 650 ms e respeita movimento reduzido. Nenhuma biblioteca ou serviço foi adicionado.

A explicação editorial fica em `content/f01.ts`, separada do modelo extraído. Seções opcionais de justificativa e referências só aparecem quando preenchidas. O resumo antigo de seis etapas de F01 foi removido de `content/flows.ts`; V00, F02 e F04 conservam os conteúdos e renderização anteriores.

## Escopo e fontes

Referência visual efetivamente inspecionada: os três PNGs de `diagramas-v04/exports/f01-*.png`. Contribuição: raias por ator, ordem espacial, losangos e ramificações nomeadas, símbolos de continuidade e notas. O portal conserva a arquitetura de documentação já escolhida a partir do Carbon.

O conteúdo deriva dos originais do Marco 01 v0.4 e do capítulo F01 preservado na migração do Notion. As explicações reaproveitam o conteúdo já localizado; esta rodada não alega nova pesquisa no Notion nem validação com usuários. PDF e ZIP de origem continuam disponíveis, com hashes conferidos no endereço publicado. `regras.md` permanece canônico; D37 registra a evolução da documentação sem alterar regras de negócio.

Apps Loja, Entregador e Admin, serviço mockado, marca e outros fluxos não foram alterados. Diagramas descrevem a especificação; a página mantém acesso à entrega atual e suas evidências. Não houve demonstração ao avaliador nesta execução.

## Validação e evidências

Resultado: 14 grupos e 70 auditorias Axe sem violações; nenhum erro de console, página ou HTTP nas execuções concluídas. Evidências em `docs/evidence/chama-f01-completo/`, incluindo `checks.json`, relatórios por tema/bloco e capturas inspecionadas. Execução contra o endereço HTTPS do Tailscale, com certificado verificado e resolução local do hostname para o endereço da tailnet.

Comando do portal (repetir por tema e bloco):

```bash
CHAMA_CHROME=CAMINHO_DO_CHROME \
CHAMA_DOCS_ORIGIN=https://pure-pandora.tail323ebb.ts.net:14443 \
CHAMA_DOCS_RESOLVE=100.64.50.73 \
CHAMA_PORTAL_THEME=light \
CHAMA_PORTAL_PART=f01 \
CHAMA_PORTAL_OUTPUT=output/playwright/chama-f01-completo/light/f01 \
npm run test:docs:portal
```

Temas: `light`, `dark`. Blocos: `layout-desktop`, `layout-mobile`, `f01`, `flows`, `navigation`. Sem `CHAMA_PORTAL_PART`, o roteiro mantém execução integral. `tools/quality/docs-f01-checks.mjs` integra a verificação do modelo original, formas, textos e conexões, seleção dos nós, caminhos de continuidade, zoom/arraste/ajuste, teclado, modal/foco, alternativa textual e transição de cores do SVG.

Duas tentativas integrais foram interrompidas por SIGTERM sem relatório final; causa não estabelecida. A cobertura foi concluída em blocos menores, sem considerar as tentativas interrompidas como aprovadas. As verificações de scroll/zoom passaram a aguardar a atualização efetiva do DOM antes de ler as medidas.

Typecheck e lint do docs executados; verificações do workspace usam o cache nativo Nx quando válido. Build dos quatro apps, limites de dependências e testes de domínio/mock estão registrados em `checks.json`. O build mantém o aviso preexistente de chunk principal acima de 500 kB; F01 é carregado por rota. Sem novo smoke funcional dos três perfis: nenhum código do produto foi alterado; resultados anteriores permanecem históricos.

O serviço transitório `chama-docs-preview.service` e a rota Tailscale HTTPS 14443 foram reutilizados. Não foi adicionada infraestrutura externa, dependência paga ou configuração de inicialização após reboot. O launcher temporário usado para Chrome com sandbox e usuário sem privilégios é removido ao encerrar a verificação.

## Próximo marco

Revisão humana deste F01: fidelidade ao draw.io, leitura e explicações. Após essa revisão, aplicar o modelo aos demais fluxos escolhidos, conforme os apps evoluírem. Refinar conteúdo, decisões de engenharia e evidências com base no produto efetivamente construído; não expandir automaticamente todos os diagramas ou preparar um deck final nesta entrega.

## Continuidade — central ampliada

O visualizador foi generalizado para `DiagramExplorer` e compartilhado com os novos capítulos. O F01 conserva suas fontes e passa na regressão dos dois temas. A evolução e as evidências atuais estão em [Central ampliada](central-ampliada.md); os registros anteriores permanecem históricos.
