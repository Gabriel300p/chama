# Chama · Marco 02 — produto e arquitetura

**v0.5 · padrão do Marco 01 aprovado · novos conteúdos para revisão.**

[Abrir a entrega no Notion](https://app.notion.com/p/419e735a39f68136b531c5fa661f63e3). A entrega está organizada por assunto, com páginas separadas e acesso aos arquivos editáveis. Consolidação e versão final de apresentação continuam posteriores.

## Consultar e baixar por assunto

| Assunto | Notion | PDF | Originais e explicações |
| --- | --- | --- | --- |
| Entregador — F02/F03 | [Leitura, confirmação e apoio](https://app.notion.com/p/419e735a39f6818aa95dd3ff821c67f9) | [3 páginas](pacotes/entregador.pdf) | [ZIP](pacotes/entregador.zip) |
| Operação — F04/F05 | [Consulta e disponibilidade](https://app.notion.com/p/419e735a39f6819bbbd8d3f304da36c1) | [3 páginas](pacotes/operacao.pdf) | [ZIP](pacotes/operacao.zip) |
| Entrada e continuidade — F00/F06/F07/F08 | [Identidade, preferência, aparência e recuperação](https://app.notion.com/p/419e735a39f6814d8523e6d1fbdbe534) | [5 páginas](pacotes/continuidade.pdf) | [ZIP](pacotes/continuidade.zip) |
| Estados — S01/S02/S03 | [Estados e transições](https://app.notion.com/p/419e735a39f68103b31fe180d1a4ab82) | [3 páginas](pacotes/estados.pdf) | [ZIP](pacotes/estados.zip) |
| Jornadas — J01/J02/J03 e B01 | [Jornadas, responsabilidades e blueprint](https://app.notion.com/p/419e735a39f681d1b9dcc15d59ca90c1) | [Blueprint](pacotes/jornadas.pdf) | [ZIP com jornadas](pacotes/jornadas.zip) |
| Arquitetura — A01/A02/A03 | [Navegação, separação e sequência](https://app.notion.com/p/419e735a39f681e2841cf2dec947deba) | [3 páginas](pacotes/arquitetura.pdf) | [ZIP](pacotes/arquitetura.zip) |
| Matrizes — E01–E16 | [Rastreabilidade e evidência futura](https://app.notion.com/p/419e735a39f68116a0c7d3d44048c2e1) | — | [Texto](matrizes.md) |

Os PDFs e ZIPs também estão anexados às respectivas páginas do Notion; a consulta não depende deste repositório. Cada ZIP contém um livro draw.io por assunto, páginas individuais, SVGs com XML incorporado, PNGs e texto explicativo. No diagrams.net, abrir o `.drawio` e usar as abas por página. Após editar manualmente, exportar e versionar novamente; não executar o gerador por cima da edição.

F01 e V00 permanecem no [Marco 01](../diagramas-v04/README.md). Seus arquivos publicados foram preservados. A aprovação posterior do padrão está registrada neste marco e na central; não se altera retroativamente o carimbo dos arquivos da entrega anterior.

## O que os materiais esclarecem

- Lista do entregador é opcional antes da leitura/ligação; novas solicitações não substituem a seleção manual.
- Apoio e ciência têm ciclo paralelo ao atendimento; cancelar ou falhar não encerra pendência.
- Busca e filtros combinam resultados; retorno do detalhe preserva o contexto.
- Pausa afeta uma loja; mudança de sessão invalida dados antigos sem restaurá-los por preferência local.
- Navegação mostra acessos independentes; arquitetura é proposta futura, com app, UI, domínio e mock separados por responsabilidade.

Jornadas são hipóteses documentadas, não pesquisa observada. Os códigos F/S/B/A identificam fluxos, estados, blueprint e arquitetura dentro deste marco. Identificadores de telas do inventário anterior pertencem ao contexto “Telas”; não representam telas desenhadas ou implementadas aqui.

## Verificação e limites

[Editor draw.io](verificacao-editor.json): 18 páginas abertas/exportadas e seis livros reabertos. [Integridade documental](verificacao-documental.json): elementos/textos preservados, conectores vinculados, decisões identificadas, relações e PDFs conferidos. [Pacotes](verificacao-pacotes.json): integridade e hashes. [Publicação](notion-publicacao.json): páginas e recibos de upload, sem credenciais.

Não foram executados testes funcionais do aplicativo, nem novas chamadas à API OpenAI. A matriz E01–E16 permanece Não executada na coluna de verificação funcional. Aprovação do padrão não aprova os novos requisitos. Telas, marca, design system visual, migração dos apps e deploy continuam em suas etapas próprias.

## Reprodução da primeira autoria

`gerar_diagramas.py` reutiliza a classe do padrão v0.4 e produz os novos originais; não modifica os arquivos do Marco 01. `exportar_diagramas.cjs` usa o editor draw.io com Playwright já disponível no projeto. `verificar_artefatos.py` confere a entrega documental. Esses arquivos não são código do produto nem integram os pacotes do cliente.
