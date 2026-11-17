# @chama/data

React Query sobre `ContactService`, contrato de `@chama/domain`. Não importa UI nem a implementação demonstrativa.

`ContactProvider` recebe uma instância de serviço estável durante a vida daquele runtime e cria um QueryClient próprio. Para trocar de runtime/serviço, remonte o provider. `useContacts(storeId?)`, `useCreateContact` e `useConfirmReturn`, `useFinalizeContact`, `useDismissContact`, `useReopenContact` e `useRefreshContacts` compartilham chaves por runtime e escopo. A ausência de storeId corresponde à consulta de todos os contatos, usada pela operação.

Mutações invalidam o runtime em que foram executadas. Serviços que oferecem `subscribe` avisam os demais runtimes, que cancelam leituras antigas e atualizam suas consultas. Não há retry automático nem fila de mutações offline (`networkMode: always`); o solicitante conserva o identificador da operação até conhecer o resultado. Cada provider fecha sua assinatura ao desmontar. Serviços locais sem assinatura mantêm a consulta periódica dos cenários de revisão. O adaptador HTTP/SSE é injetado pelos apps; data não importa sua implementação.

`npm exec nx -- run chama-data:test` verifica filtros por loja, injeção de serviço e invalidação sem contaminar outro runtime.

As mutações B11 instalam o recibo aceito no cache antes da invalidação e preservam uma versão mais nova do mesmo contato. `useRefreshContacts` consulta sem repetir a escrita e reconcilia os escopos, para recuperar uma resposta incerta.
