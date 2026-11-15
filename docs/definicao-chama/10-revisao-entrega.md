# Verificação da entrega 01

**15/11/2026 · v0.1 · materiais produzidos para revisão de Gabriel.** Aprovação de marca, escolha do tema principal e fechamento das questões Q01–Q07 continuam pendentes. Esta é a entrega de definição; os comportamentos da evolução não foram implementados nem testados como app.

## O que foi conferido

| Verificação | Situação e evidência |
| --- | --- |
| Pacote documental | Brief, escopo/aceite, jornadas/fluxos, decisões/backlog, marca, fundamentos, plano de validação e registros de IA produzidos. Links locais, JSON, SVGs e preservação dos arquivos da aplicação conferidos no [relatório documental](evidencias/verificacao-documental.json). |
| Histórico | README e regras.md relacionados ao novo pacote sem reescrever resultados da v1. Apoio e pausa mantidos conforme a última revisão de Gabriel. |
| Revisão independente por IA | Executada pela API OpenAI; modelo retornado `gpt-5.4-2026-03-05`. Leu textos e tokens intermediários; não inspecionou as pranchas nem executou o app. [Saída integral](evidencias/revisao-independente.md), [instruções](evidencias/revisao-openai-instrucoes.txt) e [metadados](evidencias/revisao-openai-metadata.json). |
| Contraste dos tokens | 22 pares verificados por luminância relativa sRGB; todos atingem o mínimo indicado para o par. [Resultados e método](evidencias/contrastes.json). Não é certificação de acessibilidade. |
| Paridade de tokens | 65 cores, aliases e dimensões do JSON conferidos contra os tokens Paper; dez tokens auxiliares completam o arquivo de design. [JSON](tokens.json), [CSS exportado](assets/design-tokens.css) e [manifesto](design-manifest.json). |
| Material visual Paper | Três pranchas editáveis inspecionadas por captura. Problema de herança de cor no título escuro e largura da legenda corrigidos antes da captura final. Sem sobreposição ou corte identificados na revisão final. |
| HTML no Chrome | Fontes locais Manrope e Inter carregadas. Três pranchas sem sobreposição ou conteúdo fora dos contêineres verificados, sem erro de página/console. Larguras de janela 1500 e 390px, com rolagem horizontal intencional dentro das pranchas em tela pequena. [Relatório](evidencias/browser-documento.json). |
| Portabilidade | [PDF combinado com três páginas](entrega-01-pranchas.pdf), [HTML](pranchas.html), fontes com licenças, SVGs e fontes JSX extraídas do Paper incluídos. O HTML é documentação estática, não uma nova aplicação. |
| Código da aplicação | Não alterado. Diretórios protegidos preservados. Não foram executados testes funcionais da evolução nem atribuídos à evolução resultados de testes da v1. |

## Encaminhamento da revisão independente

O revisor recebeu uma submissão intermediária, antes deste relatório e da migração visual. A resposta integral foi preservada; a tabela abaixo é a verificação do autor após os ajustes, não uma segunda aprovação independente.

| Achado do revisor | Encaminhamento |
| --- | --- |
| Alto — relatório/evidências citados ainda não incluídos | Este relatório, os cálculos e os artefatos agora acompanham o pacote; a ausência apontada correspondia ao estágio intermediário enviado. |
| Alto — HTTPS confundido com compromisso atual | Item separado como premissa de M3/M4; publicação não é critério de conclusão da entrega M1. |
| Alto — detalhes do apoio abertos, mas descritos como regra | Fluxo passou a conter somente a decisão macro acordada. Repetição/retirada do destaque ficam em Q02 e E08 exige fechar esses casos antes de implementar. |
| Médio — eventos de sessão dispersos | Vocabulário mínimo consolidado nas jornadas: criação, aviso simulado, apoio, ciência, atendimento, pausa/retomada e reinício da sessão. |
| Médio — contraste apoiado em evidência futura | 22 cálculos anexados; separar contraste numérico da futura avaliação de acessibilidade. |
| Médio — isolamento pode soar como segurança de produção | E01 explicita isolamento funcional do cenário fictício; identidades de demonstração não são autenticação de produção. |
| Pendência explícita — escolha do tema | Mantida como Q01; nenhum tema é apresentado como aprovado. |

## Evidências visuais atuais

- [Contexto e fluxo integrado](evidencias/01-contexto-fluxos.jpg).
- [Guia inicial de marca](evidencias/02-marca.jpg).
- [Fundamentos e comparação claro/escuro](evidencias/03-fundamentos.jpg).
- [Arquivo Paper editável](https://app.paper.design/file/01M7FP0VWP1QVRYY52KR1T4E76/p-1-0).

## Falha identificada e mudança de ferramenta

O primeiro arquivo Figma apresentou sobreposição de textos devido à configuração incorreta de alturas/Auto Layout. A cota Starter bloqueou a tentativa de correção. O arquivo **não passou** na validação visual e não é o material atual para revisão.

Gabriel apontou a falha, sugeriu Paper e conectou o Desktop. A conexão foi conferida pelo CLI oficial já registrado no Codex do Windows; uma ponte temporária de loopback permitiu usar o mesmo MCP nesta sessão WSL. Nenhuma credencial ou configuração global foi alterada. O arquivo Chama já aberto foi inspecionado antes das alterações.

As pranchas foram reconstruídas incrementalmente, com fontes disponíveis conferidas, alturas pelo conteúdo, tokens CSS e checkpoints de screenshot. O material atual foi exportado do Paper. Não houve upgrade, transferência para outro espaço Figma nem contratação de ferramenta.

## Limites da conclusão

- Revisão visual e geométrica do documento não comprova usabilidade das futuras telas.
- Testes em Android/iPhone, teclado do app, leitor de tela, integração entre apps e critério E01–E14 serão executados na implementação.
- A prancha de temas contém espécimes estáticos; os exemplos de ação e estados não são controles funcionais.
- O HTML preserva pranchas de 1440px, com área de rolagem em telas menores. Isso não é um teste de responsividade da aplicação.
- O diário e a síntese são seletivos e não reconstituem prompts não disponíveis.
- Deploy e requisitos da conta Northflank continuam em estudo, fora desta execução.

**Próximo marco:** revisão de Gabriel sobre produto e fundamentos, escolha do tema e direcionamento visual. Depois, três telas principais e avaliação antes de expandir variações ou construir o app.
