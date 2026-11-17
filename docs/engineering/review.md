# Parecer da arquitetura demonstrativa — Chama

Conferência de 16/11/2026. Referência: demonstração pública. Revisões por componente em sources.json; o release da Central identifica a publicação documental. Este parecer responde à conformidade do recorte demonstrativo, sem exigir banco ou autenticação de produção.

## Conclusão sustentada

A implementação examinada é coerente com os comportamentos exercitados: criar um registro comum, refletir mudanças entre clientes, confirmar explicitamente a conversa, preservar contatos anteriores, revalidar pausa e recuperar a mesma tentativa de criação. Nos testes executados não apareceu defeito de backend que exigisse alteração nesta entrega. Isso não é uma declaração de ausência de erros.

Foram encontradas e corrigidas divergências de documentação. A primeira publicação das fichas não alterou o backend. A revisão posterior de isolamento adicionou limite de SSE e substituiu a execução como root por artefato com usuário exclusivo, sem mudar os contratos de criação e confirmação.

## Divergências tratadas

| Achado | Evidência | Tratamento |
| --- | --- | --- |
| Diagrama A02 ainda descrevia app único e transporte/deploy por escolher | Artefato histórico Marco 02 v0.5 versus apps, Transport e API existentes | Arquitetura atual como leitura principal; A01–A03 preservados em arquivo identificado como histórico. |
| Salas por visitante apresentadas como situação atual | API pública usa um store comum; bootstrap não emite cookie | Ficha explica operação compartilhada e distingue o antigo isolamento, o preview e os cenários locais. |
| Ausência de push descrita em trechos anteriores | Serviço ativo responde configuração habilitada; fonte tem rotas, hub, sender e worker | HTTP, SSE, aviso interno e Web Push descritos separadamente. Resultados físicos continuam pendentes. |
| Configurações descritas como apenas locais | API pública contém leitura/escrita e valida pausa antes de criar | Ficha descreve configurações compartilhadas; documentos anteriores recebem contexto histórico. |
| Publicações misturadas em uma revisão única | release.json de Central, Loja, Entregador e Admin informa revisões diferentes | Proveniência por componente e identificação separada da fonte do processo da API. |
| “Sem persistência” podia ocultar handoff de publicação | startup-snapshot restaura contatos/configurações uma vez | Handoff explicitado; não é banco durável nem conserva inscrições de push. |

## Verificações executadas

Na fonte pública da API e bibliotecas, revisão e4ca3f2ab480bebb2d2620d554fd0b3d2ec350b2, foram executados sem cache os alvos test, typecheck e lint de api, chama-domain, chama-mock, chama-transport, chama-data e chama-demo. Resultado: 60 testes aprovados — Domain 9, Mock 7, Data 6, Transport 8, Demo 6 e API 24. Os testes criam servidores/stores isolados; não reiniciam nem limpam a operação pública.

Os testes cobrem, entre outros, clientes independentes na operação comum, validação, duplicidade, idempotência, confirmação repetida, pausa, reset, SSE, expiração do vínculo de push, cancelamento de tentativas, envio controlado e restauração de snapshot. O sender tem teste de requisição VAPID; isso não é entrega física no aparelho.

Na fonte das fichas passaram typecheck, lint, build e o check de fronteiras. O inventário verifica 23 tecnologias contra manifestos e lockfiles das revisões citadas; os downloads completos são gerados das mesmas fontes. As páginas foram verificadas em navegador, nos dois temas, a 320/390/1440 px, incluindo navegação, foco, downloads e abertura de diagrama histórico por hash. Os relatórios de publicação acompanham a evidência da entrega.

## Limites e pendências

- A demonstração pública compartilha dados e não implementa autorização de produção. Isso faz parte do recorte examinado; não se deve usá-la com dados reais.
- RAM, cache de consulta e handoff não oferecem persistência durável. Um processo único não demonstra tolerância a falhas ou escala horizontal.
- Instalação/permissão Android foram relatadas por Gabriel. Recebimento com tela bloqueada, abertura do alvo e ciclo completo em iPhone permanecem pendentes nos registros examinados.
- As verificações automatizadas e a inspeção visual não são pesquisa com usuários, certificação de acessibilidade ou benefício operacional medido.
- Versões e disponibilidade são observações datadas. /api/health não fornece revisão de código; a fonte da API foi vinculada pela unit/processo, árvore limpa e registros de publicação.

## Manutenção

As fichas usam Markdown editorial e inventário derivado de fontes Git imutáveis. Use node tools/quality/technical-inventory.mjs para regenerar e --check para verificar sem escrever. Ao atualizar uma frente, confira o novo release e seu uso no código; altere a proveniência antes de regenerar. Templates em docs/templates orientam outros produtos sem transformar os limites específicos do Chama em regra universal.

## Publicação de isolamento da API

A release 811b35b integra a base de cinco lojas/dois entregadores já publicada por outra tarefa. A API agora usa esbuild na construção, Node 22 no runtime e restrições systemd. Foram conferidos os limites e a negação de leitura dos diretórios pessoais/segredos e de escrita no artefato/sistema. Os 25 testes da API passaram. A instância isolada restaurou uma cópia exata do estado público antes da troca; os dez contatos, operação/revisão, configurações e chave pública VAPID foram preservados.

A primeira tentativa recusou um handoff com lojas recém-adicionadas e foi revertida preservando o estado; a versão final incorpora essa publicação concorrente. A demo continua pública e compartilhada, inclusive ajustes/reset. Origin não autentica usuários. O isolamento reduz privilégios do processo e contém recursos, sem criar autorização operacional ou garantia de disponibilidade.

O enunciado pede notificações sempre simuladas. Manter push real é uma extensão deliberada autorizada pelo responsável, e não aderência literal a esse requisito. Recebimento físico permanece pendente; recuperação de vínculo e envio são verificações distintas.

O fluxo publicado Loja → API → SSE → Entregador/Admin → confirmação passou no navegador, preservando os dez contatos anteriores e confirmando o único registro de QA criado. A recuperação de vínculo foi exercitada com API real e PushManager substituído. Os quatro módulos de backend passaram 49 testes, tipos e lint; o check de fronteiras passou com 408 arquivos. [Recibos e limites da verificação](https://github.com/WeLearn-Academy/Gabriel300p-engenheiro-de-produto/tree/f302f14/docs/evidence/chama-api-isolation).

### Estado atual após a atualização da base

Antes da preparação sem pendências, a API executava a revisão 3cd4283871501d60cec663f5cc582a872fdc7989, descendente direta da release isolada. Outra tarefa removeu as duas lojas adicionais por pedido do responsável, mantendo três lojas e seis exemplos ao restaurar a base. O runtime, seu hash e as restrições foram novamente conferidos após esse reinício. Os quatro módulos de backend passaram 52 testes, tipos e lint na fonte reconciliada. Essa atualização não foi um reset da tarefa de isolamento e não desfaz a preservação comprovada na troca inicial.

## Preparação para apresentação

A base padrão passa a conter 60 atendimentos concluídos, 20 por loja nos últimos 14 dias. Inicialização, cenário local normal e restauração usam a mesma fixture. A operação continua compartilhada e só é restaurada sob comando. Pedidos criados ao testar ficam pendentes até confirmação explícita; o histórico inicial não gera solicitações, push ou lembretes novos. Após a validação pública, os exemplos são restaurados novamente para retirar os registros de QA.
