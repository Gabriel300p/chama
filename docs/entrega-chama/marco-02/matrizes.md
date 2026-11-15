# Matrizes e rastreabilidade

**E01–E16 · v0.5 · especificação e rastreabilidade.**

Os vínculos abaixo levam aos artefatos da revisão atual. F01 permanece no Marco 01 aprovado como exemplo. A aprovação do padrão não executa nem aprova automaticamente estes critérios.

## Cobertura por critério

| ID | Compromisso | Artefatos | Evidência futura no aplicativo |
| --- | --- | --- | --- |
| E01 | Apps e recortes independentes | [F00](https://app.notion.com/p/419e735a39f68111a289f08661caed9f?pvs=204) · [F08](https://app.notion.com/p/419e735a39f681cbb651faac1b397efc?pvs=204) · [A02](https://app.notion.com/p/419e735a39f6814aa4f8c9f8c8ba524b?pvs=204) | Duas duplas e Admin simultâneos; troca em apenas um app. |
| E02 | Referência livre e vínculo fixo | [F01](https://app.notion.com/p/419e735a39f68190af10eef06cf8aa5f) · [F00](https://app.notion.com/p/419e735a39f68111a289f08661caed9f?pvs=204) | Referência nova e “0”; sem seleção de entregador ou consulta de pedido. |
| E03 | Registro comum e aviso simulado | [F01](https://app.notion.com/p/419e735a39f68190af10eef06cf8aa5f) · [F02](https://app.notion.com/p/419e735a39f68116815cd718be998f9b?pvs=204) · [A02](https://app.notion.com/p/419e735a39f6814aa4f8c9f8c8ba524b?pvs=204) · [A03](https://app.notion.com/p/419e735a39f6811488caec459ac33e95?pvs=204) | Mesmo registro nos recortes; aviso identificado como simulado. |
| E04 | Telefones distintos por papel | [F02](https://app.notion.com/p/419e735a39f68116815cd718be998f9b?pvs=204) · [F04](https://app.notion.com/p/419e735a39f6819e968cf15f535fda5a?pvs=204) · [F06](https://app.notion.com/p/419e735a39f681de88abd53df9b6d0cc?pvs=204) | Loja não vê telefone interno do entregador. |
| E05 | Consulta e indicadores coerentes | [F04](https://app.notion.com/p/419e735a39f6819e968cf15f535fda5a?pvs=204) · [S03](https://app.notion.com/p/419e735a39f681ba90bfe01a839245eb?pvs=204) | Recorte do resumo identificado; fatos e contagens derivados do cenário. |
| E06 | Só confirmação explícita atende | [F02](https://app.notion.com/p/419e735a39f68116815cd718be998f9b?pvs=204) · [F03](https://app.notion.com/p/419e735a39f68107afbcf77f8e064ddc?pvs=204) · [S01](https://app.notion.com/p/419e735a39f68183a321ebd76657eb1a?pvs=204) · [A03](https://app.notion.com/p/419e735a39f6811488caec459ac33e95?pvs=204) | Ler, ligar, cancelar, pedir apoio e ciência não atendem. |
| E07 | Repetição consciente | [F01](https://app.notion.com/p/419e735a39f68190af10eef06cf8aa5f) · [A03](https://app.notion.com/p/419e735a39f6811488caec459ac33e95?pvs=204) | Consultar versus reenviar; retries não criam outro evento. |
| E08 | Apoio e ciência únicos e opcionais | [F03](https://app.notion.com/p/419e735a39f68107afbcf77f8e064ddc?pvs=204) · [S01](https://app.notion.com/p/419e735a39f68183a321ebd76657eb1a?pvs=204) | Confirmar sem apoio/ciência; impedir repetição e ação tardia. |
| E09 | Pausa só da loja selecionada | [F05](https://app.notion.com/p/419e735a39f681989aabd54a1700c574?pvs=204) · [S02](https://app.notion.com/p/419e735a39f68197948bd4a7008d2dac?pvs=204) | A pausada, B disponível; rascunho e contatos anteriores preservados. |
| E10 | Contato habitual local por loja | [F06](https://app.notion.com/p/419e735a39f681de88abd53df9b6d0cc?pvs=204) · [F00](https://app.notion.com/p/419e735a39f68111a289f08661caed9f?pvs=204) | Salvar/agora não/falhar/recarregar/trocar loja. |
| E11 | PWA e retorno do discador | [F02](https://app.notion.com/p/419e735a39f68116815cd718be998f9b?pvs=204) · [F08](https://app.notion.com/p/419e735a39f681cbb651faac1b397efc?pvs=204) · [A01](https://app.notion.com/p/419e735a39f681748364c2a8254cea2a?pvs=204) | Preservar contato no retorno; execução futura em Android/iPhone. |
| E12 | Falha distinta de vazio | [F08](https://app.notion.com/p/419e735a39f681cbb651faac1b397efc?pvs=204) · [S03](https://app.notion.com/p/419e735a39f681ba90bfe01a839245eb?pvs=204) · [A03](https://app.notion.com/p/419e735a39f6811488caec459ac33e95?pvs=204) | Falha com e sem consulta anterior; resposta incerta sem duplicação. |
| E13 | Leitura e painel preservados | [F02](https://app.notion.com/p/419e735a39f68116815cd718be998f9b?pvs=204) · [A01](https://app.notion.com/p/419e735a39f681748364c2a8254cea2a?pvs=204) | Novo contato não rouba leitura; alternativa ao gesto por botão. |
| E14 | Mudança de sessão explícita | [F08](https://app.notion.com/p/419e735a39f681cbb651faac1b397efc?pvs=204) · [S03](https://app.notion.com/p/419e735a39f681ba90bfe01a839245eb?pvs=204) · [A02](https://app.notion.com/p/419e735a39f6814aa4f8c9f8c8ba524b?pvs=204) | Invalidar antigos; preferências pertinentes não restauram registros. |
| E15 | Tema independente por app | [F07](https://app.notion.com/p/419e735a39f681888f35c8d10a462fa1?pvs=204) · [A02](https://app.notion.com/p/419e735a39f6814aa4f8c9f8c8ba524b?pvs=204) | Sistema/claro/escuro sem alterar contexto ou outros apps. |
| E16 | Busca e filtros separados | [F04](https://app.notion.com/p/419e735a39f6819e968cf15f535fda5a?pvs=204) · [S03](https://app.notion.com/p/419e735a39f681ba90bfe01a839245eb?pvs=204) · [A01](https://app.notion.com/p/419e735a39f681748364c2a8254cea2a?pvs=204) | Combinação, vazio, limpar e volta do detalhe com contexto. |

## Situação da verificação

Todos os testes funcionais continuam **Não executada**. Abertura/exportação do draw.io e revisão de diagramas são verificações documentais, não evidência funcional do aplicativo.

A matriz de responsabilidade por ação está em [Jornadas e blueprint](https://app.notion.com/p/419e735a39f681d1b9dcc15d59ca90c1?pvs=204). As áreas e componentes previstos continuam nos capítulos de inventário; as telas foram adiadas e não são tratadas como prontas.

[Critérios e cobertura — E01–E16](https://app.notion.com/p/419e735a39f68141941ccf9800a820c2)
