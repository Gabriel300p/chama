# Chama — produto, fluxos e arquitetura

> Registro de etapa histórica. Decisões, comandos e verificações abaixo correspondem à revisão indicada; consulte a [entrega consolidada](../entrega-final/README.md) para o estado atual.

**Entrega 02 · v0.3 · 15/11/2026 · para revisão de Gabriel.**

## Marco atual · produto e arquitetura v0.5

[Marco 02 no Notion](https://app.notion.com/p/419e735a39f68136b531c5fa661f63e3) e [índice local por assunto](marco-02/README.md). O padrão do Marco 01 foi aprovado; a expansão entrega os demais fluxos, estados, jornadas/blueprint, arquitetura proposta e matrizes vinculadas. PDFs e originais editáveis ficam separados por assunto. Novos conteúdos estão para revisão; consolidação e apresentação final permanecem posteriores.

## Marco 01 · padrão aprovado

[Abrir o Marco 01 no Notion](https://app.notion.com/p/419e735a39f68188bd05d495f783f47e) ou a [apresentação portátil](diagramas-v04/apresentacao.html). A visão geral e o F01 foram reconstruídos em draw.io, em quatro páginas, com [PDF](diagramas-v04/chama-marco-01.pdf) e [pacote de originais editáveis](diagramas-v04/chama-marco-01.zip). [Guia da revisão](diagramas-v04/README.md).

Gabriel aprovou o padrão deste primeiro marco e autorizou a expansão. Os arquivos v0.4 foram preservados como publicados; a aprovação posterior está registrada no Marco 02. A especificação textual v0.3 continua como base de produto. Os desenhos antigos foram substituídos pelos novos artefatos; o F03 v0.5 corrige a representação de ciência como condição para confirmar conversa.

[Abrir a central no Notion](https://app.notion.com/p/419e735a39f6818ab6b1f74079c5b6de). O material foi organizado para apresentação guiada e consulta por assunto, fora do repositório.

## Orientação vigente

Gabriel rejeitou Brasa e Sinal e pediu para adiar as telas. A loja é **web desktop responsiva**, o entregador é **PWA orientado ao celular** e o Admin é **web desktop responsivo**. A base de componentes é **shadcn/ui já presente no Chama**, com padrões arquiteturais inspecionados na B-Boss. Logo e nova direção visual permanecem para a etapa própria.

## Apresentar e consultar

| Material | Conteúdo |
| --- | --- |
| [Apresentação PDF](apresentacao-produto.pdf) / [HTML com navegação](apresentacao-produto.html) | 12 páginas em 16:9, roteiro de produto e decisões. |
| [Caderno PDF](caderno-produto-arquitetura.pdf) / [HTML portátil](caderno-produto-arquitetura.html) | 14 capítulos, fluxos, diagramas, matriz e 16 contratos de componentes. |
| [Referências PDF](referencias-consultadas.pdf) / [HTML](referencias-consultadas.html) | 12 fontes públicas capturadas, com origem e limites; não são direção aprovada. |
| [Relatório da entrega](relatorio-entrega.md) | Verificações, revisão independente, correções e pendências reais. |
| [Manifesto](manifest.json) | URLs, revisões, situação do Paper e orientação vigente. |

Os HTMLs são documentos estáticos portáteis, com fontes e imagens incorporadas. Não são novas aplicações ou protótipos funcionais do produto.

## Acessos diretos no Notion

- [Produto e escopo](https://app.notion.com/p/419e735a39f681d1aa62c4aeb9bb32cb).
- [Fluxos e estados](https://app.notion.com/p/419e735a39f681d4a9d4d1f9ba1e45d7).
- [Matrizes e rastreabilidade](https://app.notion.com/p/419e735a39f681fca535d1b70d950fe3).
- [Design system e catálogo shadcn/ui](https://app.notion.com/p/419e735a39f6812097b0df958a343489).
- [Arquitetura e reaproveitamento B-Boss](https://app.notion.com/p/419e735a39f68158ba4dda7f8dd18f7f).

## Histórico · Paper e originais v0.3

[F01 completo e editável](https://app.paper.design/file/01M7FP0VWP1QVRYY52KR1T4E76/p-2-0). A página de formulário ficou parcial quando o MCP retornou: “Weekly MCP limit reached. It resets in 5 days.” Não houve upgrade, contratação ou mudança de plano.

O arquivo [paper-import-pendente.json](assets/paper-import-pendente.json) registra a preparação histórica de importação da v0.3; não é mais uma fila ativa. A decisão atual é draw.io + Notion. O arquivo inicial do Paper foi preservado na página “Arquivo · Entrega 01”. Não há sincronização planejada para o Paper neste marco.

## Fronteiras

Código dos apps, dependências, deploy, credenciais e diretórios protegidos não foram alterados. Não houve commit ou push. A inspeção da B-Boss foi de leitura e não copiou código, marca ou dados de negócio para o Chama. Testes funcionais E01–E16 continuam futuros; aprovação visual e logo não foram inferidos.

A [entrega inicial](../definicao-chama/README.md) permanece como histórico. As decisões desta revisão prevalecem no escopo da evolução, sem reescrever o funcionamento documentado do piloto.
