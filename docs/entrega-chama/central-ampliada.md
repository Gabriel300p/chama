# Chama — Central ampliada

> Registro de etapa histórica. Decisões, comandos e verificações abaixo correspondem à revisão indicada; consulte a [entrega consolidada](../entrega-final/README.md) para o estado atual.

Entrega executada em três frentes acordadas com Gabriel: experiência completa, relações de engenharia e catálogo real. A documentação antecipa a estrutura para acompanhar a construção dos apps. D38 registra a ampliação no `regras.md`; nenhum requisito de negócio foi alterado.

Prévia: https://pure-pandora.tail323ebb.ts.net:14443/.

## O que foi integrado

O portal passa a ter 20 rotas. F01 conserva suas três vistas; 14 vistas adicionais substituem os resumos anteriores e acrescentam os materiais do recorte aprovado:

| Área | Material | Acesso |
| --- | --- | --- |
| Jornada | V00, J01–J03 e B01 | `/product/journey` |
| Entregador | F02.1, F02.2 | `/patterns/return-and-confirm` |
| Apoio e ciência | F03 | `/patterns/operational-support` |
| Operação | F04.1, F04.2 | `/patterns/admin-follow-up` |
| Disponibilidade | F05 | `/patterns/store-availability` |
| Engenharia | A01, A02, A03 | `/engineering/architecture` |
| Estados | S01, S02, S03 | `/patterns/states` |
| Rastreabilidade | E01–E16, com vínculos às regras e artefatos | `/product/traceability` |
| Componentes | Input, Status, Feedback, além do Button existente | `/components/input`, `/components/status`, `/components/feedback` |

Os 14 novos originais geram 150 células de conteúdo/estrutura, 81 conectores e 30 notas. Célula não equivale a etapa: arquitetura inclui agrupamentos, textos e âncoras; blueprint preserva linhas e colunas; sequência preserva linhas de vida e quadro condicional. Somados ao F01, são 17 vistas documentadas.

A entrada do case conecta os novos capítulos. Navegação lateral e continuidade de leitura incluem Engenharia, rastreabilidade, novos padrões e componentes. Referências entre artefatos usam links locais e selecionam a vista pelo hash `#diagram-CÓDIGO`; F00/F06/F07/F08 continuam apontando aos materiais de origem, sem páginas vazias.

## Reuso e manutenção

`DiagramExplorer`, `DiagramCanvas`, `DiagramNode`, `DiagramEdge`, `DiagramDetail` e `DiagramText` generalizam a implementação do F01. O F01 é uma configuração dessa mesma base; as classes CSS históricas `f01-*` permanecem para preservar os contratos de interação e os testes anteriores. Foram removidos os antigos renderizadores e dados de seis etapas, evitando manter duas versões dos mesmos fluxos.

`tools/docs/convert_diagrams.py` extrai os 14 `.drawio` para `apps/docs/src/content/diagrams.generated.json`, com IDs, textos, geometria absoluta, tipos, raias, fontes, agrupamentos, conectores, pontos, tracejados e presença de setas. O conversor do F01 continua preservado. Ambos usam apenas a biblioteca padrão do Python; build e navegador consomem JSON versionado e não dependem do editor ou de Python.

Após editar uma fonte, executar o conversor correspondente, revisar o diff e rodar `--check`. Não executar os geradores históricos sobre os originais editados. Textos de cabeçalho/rodapé e carimbos de revisão do papel não viram elementos do canvas; notas permanecem acessíveis. Formas não reconhecidas provocam erro explícito na conversão.

Zoom, arraste, ajuste, expansão, teclado, foco e temas são compartilhados. Textos novos usam conteúdo HTML selecionável dentro do SVG, permitindo quebra no espaço original. O blueprint tem alternativa tabular; a sequência tem mensagens ordenadas e condições; as demais vistas apresentam elementos e conexões textualmente. Linhas de vida e elementos decorativos não viram controles de ação.

As páginas reaproveitam `DocPage`, `SourceNote`, `Button`, `Modal` e os tokens existentes. Input, Status e Feedback são importados de `@chama/ui`, sem cópias. O catálogo informa propriedades, estados, responsabilidades de acessibilidade e limitações reais — por exemplo, desabilitar Input não desabilita automaticamente seu botão de ícone direito, e Feedback mantém a descrição padrão do vazio.

Os capítulos de F02–F05, estados e jornadas são renderizados a partir dos Markdown já versionados. O renderizador local cobre os formatos usados nesses documentos: títulos, parágrafos, listas, tabelas, links, código inline e negrito; não é uma implementação completa de Markdown. A matriz deriva seus compromissos, artefatos e verificações do arquivo histórico, acrescentando vínculos ao documento canônico. Não marca critérios como satisfeitos por consequência da migração.

A [leitura atual da arquitetura](central-ampliada/arquitetura.md) reconcilia a proposta v0.5 com o checkout: Nx e separação dos apps já existem; compartilhar implementação do mock ainda não compartilha automaticamente seus dados. Os originais históricos permanecem intactos. D37 e D38 também aparecem na página de decisões, extraídos do `regras.md`.

## Verificação

[Evidências](../evidence/chama-central-ampliada/checks.json): 31 relatórios finais aprovados, 138 grupos e 184 auditorias Axe A/AA sem violações. A contagem inclui cenários e regressões, não representa 184 páginas distintas. Nenhum erro de console, página ou HTTP foi registrado nas execuções concluídas.

- 20 rotas em 1440 e 390 px, nos dois temas, com carregamento direto e sem overflow da página.
- Identidade, textos, formas, conectores, tracejados e setas conferidos contra os modelos derivados dos originais; seleção por teclado dos elementos interativos das 14 novas vistas.
- Downloads editáveis das 14 vistas conferidos por SHA256 em ambos os temas; 16 links de PDF/ZIP das oito páginas de diagramas conferidos contra os arquivos de origem.
- Regressão integral do F01: 28 nós/27 conexões, continuidades, zoom/arraste/ajuste, seleção textual, modal/foco, alternativa textual e cores intermediárias na troca de tema.
- Input nas 16 combinações reais de variante/tamanho, erro de exemplo, foco, referência “0” e desabilitação; Status nos dois valores; Feedback em vazio/carregamento/erro e recuperação acionada por teclado.
- Ligações entre páginas e vistas, histórico, 16 critérios, 11 decisões extraídas, regras canônicas, menu mobile e foco no conteúdo.
- Tabelas de propriedades e blueprint alcançáveis e roláveis por teclado no celular.

Typecheck e lint aprovados nos sete projetos; limites de dependências aprovados em 112 arquivos de fonte; 12 testes de domínio/mock executados e aprovados; build aprovado nos quatro apps. Nx reaproveitou outputs válidos quando informado nos comandos; o docs também foi verificado diretamente durante a implementação. Permanecem os avisos preexistentes de chunks acima de 500 kB. Não houve novo smoke dos três perfis, pois seus códigos e pacotes compartilhados não foram alterados nesta missão.

A verificação encontrou e corrigiu um controle sem nome criado a partir de linha de vida e a ausência de foco nas tabelas horizontais do catálogo. Rótulos dos seletores foram explicitados. O teste de zoom aguarda renderização/foco antes de medir scroll. Uma tentativa encadeada de checks recebeu SIGTERM após typecheck/lint aprovados; os comandos restantes foram concluídos separadamente. Uma tentativa de downloads perdeu o navegador antes do relatório completo; a conferência foi concluída calculando o hash no navegador e retornando somente o resultado, sem transferir grandes arrays pelo protocolo. Causas das interrupções não foram estabelecidas.

Referências visuais efetivamente inspecionadas nesta rodada: F02.2, B01, A03 e S02 em `marco-02/exports/*.png`. Contribuições: raias/decisões, matriz por camada, linhas de vida/condição e transições de disponibilidade. Capturas renderizadas de F02.2, B01, A03, S03, rastreabilidade e Input mobile foram inspecionadas, preservando a direção visual já aprovada e a arquitetura editorial baseada no Carbon.

## Reprodução e continuidade

```bash
python3 tools/docs/convert_diagrams.py --check
python3 tools/docs/convert_f01.py --check
npm run typecheck
npm run lint
npm run check:boundaries
npm test
npm run build
```

Teste do portal: `npm run test:docs:portal` delega ao novo roteiro. Para o host atual, preferir blocos com `CHAMA_PORTAL_PART`: `layout` (offsets `CHAMA_PORTAL_FROM=0/5/10/15`), `diagrams` (coleções `journey/return/support/admin/availability/architecture/states`), `f01`, `input`, `feedback-status`, `navigation`, `downloads`. Repetir os blocos visuais/interativos com `CHAMA_PORTAL_THEME=light/dark`. O script aceita `CHAMA_CHROME`, `CHAMA_DOCS_ORIGIN` e `CHAMA_DOCS_RESOLVE`; a execução desta entrega usou o HTTPS do Tailscale com TLS verificado e resolução para o IP da tailnet.

O preview reutiliza `chama-docs-preview.service` e HTTPS 14443, sem novo serviço, framework, biblioteca, infraestrutura externa ou custo contratado. O serviço é transitório e não configura inicialização após reboot. Os launchers temporários de QA são removidos após a validação; saídas brutas ficam no diretório ignorado `output/playwright`.

Esta missão preservou apps, trabalho de marca e fontes históricas. Não executou push ou merge. A divergência observada no início foi incorporada ao histórico por trabalho paralelo de marca (`d784335`, `8d24f23`, `036895f`), antes do commit da central. O inventário compara `ecb44d2` com seu pai direto para não atribuir mudanças concorrentes a esta entrega. A observação de refs locais não confirma a atualidade do remoto.

Próximo marco: revisão humana da central ampliada, principalmente leitura do blueprint/sequência, relações entre critérios e artefatos e utilidade do catálogo. Refinar conteúdo e evidências junto com os apps. F00/F06/F07/F08, novos componentes, marca e apresentação final seguem em seus próprios recortes, sem expansão automática por esta entrega.

## Commits e inventário

- `ecb44d2`: implementação integrada das três frentes e conversor; 51 arquivos, com renomeações do visualizador e remoção dos resumos antigos.
- `830ad27`: roteiro de validação, compatibilidade do comando existente, relatórios e capturas.
- O registro de continuidade acompanha estes commits em uma etapa documental própria. O inventário de criação, alteração, remoção e renomeação está em `featureFiles` do arquivo de evidências `checks.json`.

## Evolução · marca e design system

A atualização da identidade, dos temas e do catálogo completo está em [Central · marca e design system](central-marca.md). Este documento preserva o contexto da ampliação de produto e engenharia.
