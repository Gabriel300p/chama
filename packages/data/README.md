# @chama/data

React Query sobre `ContactService`, contrato de `@chama/domain`. Não importa UI nem a implementação demonstrativa.

`ContactProvider` recebe uma instância de serviço estável durante a vida daquele runtime e cria um QueryClient próprio. Para trocar de runtime/serviço, remonte o provider. `useContacts(storeId?)`, `useCreateContact` e `useConfirmContact` compartilham chaves por runtime e escopo. A ausência de storeId corresponde à consulta de todos os contatos, usada pela operação.

Mutações invalidam apenas o runtime em que foram executadas. Não há retry automático de mutações; o solicitante conserva o identificador da operação até conhecer o resultado. O serviço demonstrativo continua isolado e em memória.

`npm exec nx -- run chama-data:test` verifica filtros por loja, injeção de serviço e invalidação sem contaminar outro runtime.
