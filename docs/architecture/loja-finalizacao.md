# Fechamento técnico da Loja · 16/11/2026

> Registro de etapa histórica. Decisões, comandos e verificações abaixo correspondem à revisão indicada; consulte a [entrega consolidada](../entrega-final/README.md) para o estado atual.

## Resultado e escopo

Revisão do código atual da Loja, dos componentes CRUD/toast utilizados por ela e do caminho de dados de criação. Os trabalhos concorrentes do checkout integrado foram preservados. A comparação usa uma cópia dos arquivos anteriores à revisão, não uma reconstrução de memória. Os exemplos abaixo foram abreviados somente para mostrar o ponto relevante.

Correções de apresentação: tempo de espera junto à observação; remoção de Ordenar por/Direção no mobile; exportação apenas por ícone, alinhada com Colunas e filtros; valores expandidos alinhados com seus rótulos, sem repetir a mensagem; confirmação em teal escuro, com “Chama enviado!” e sem “Ver contato”.

Correções de comportamento: não ressuscitar seleção/modal após remoção e restauração de registros; preservar o recibo de criação aceito pelo servidor se a atualização seguinte falhar; atualizar filtros de tempo sem depender de um novo evento da API. Nenhuma regra de duplicidade, idempotência, confirmação ou isolamento de runtime foi removida.

## O que o autor estava tentando resolver

Inferência a partir do fluxo e das interfaces: permitir que uma loja peça retorno a um entregador com referência, mensagem e telefone, confira os dados antes de enviar, acompanhe pendências e consulte o histórico. O formulário deve sobreviver à navegação; uma confirmação pode falhar sem perder os dados; uma resposta perdida não deve criar outra solicitação silenciosamente.

As decisões observáveis são:

- `@chama/domain` define contratos, validações e regras de data; não depende de React.
- `ContactService` é injetado. Os hooks usam o contrato; HTTP/SSE e cenários locais são implementações distintas. A falha da rede não troca o serviço por mock.
- React Query possui cache e invalidação por runtime/loja. A UI recebe dados e callbacks, sem conhecer a implementação do transporte.
- Rascunho e seleção vivem no cliente, separados por loja. Filtros, ordenação e página ficam na URL, permitindo recarga e voltar/avançar.
- O modo público vigente é uma demonstração compartilhada. Os perfis não são autenticação por loja. A API real da demonstração continua na VPS, com estado em memória e SSE; a Vercel serve o frontend e encaminha `/api`.

## Antes/depois e SOLID

### 1. Consulta pura separada da paginação

Antes, qualquer renderização, incluindo troca de página, refazia filtro e ordenação:

```ts
const { rows, visible, page } = selectHistory(contacts, value);
// selectHistory: filter → sort → slice
```

Depois:

```ts
const rows = useMemo(
  () => selectHistoryRows(
    contacts,
    { search, status, period, sort, direction },
    new Date(cutoff),
  ),
  [contacts, search, status, period, sort, direction, cutoff],
);
const { visible, page } = paginateHistory(rows, value.page, value.pageSize);
```

`selectHistoryRows` decide quais registros e sua ordem; `paginateHistory` só limita a página. Isso melhora **SRP**, leitura e testes. A janela de período é calculada uma vez por consulta, em vez de uma vez por contato. A API pura anterior `selectHistory` continua disponível como composição dessas duas funções. O cache depende dos campos relevantes, não da identidade de um objeto de busca reconstruído. O relógio invalida consultas com período ativo por minuto e ao mudar a visibilidade da página; com período “Todos”, o tempo não invalida a ordenação.

`useMemo` é otimização, não requisito de correção. Remover o cache mantém o resultado correto. [Referência React](https://react.dev/reference/react/useMemo).

### 2. Recibo do servidor antes de atualizar a lista

Antes:

```ts
onSuccess: () =>
  client.invalidateQueries({ queryKey: contactKeys.all(id) })
```

Depois:

```ts
onSuccess: (contact) => {
  for (const key of [
    contactKeys.list(id),
    contactKeys.list(id, contact.storeId),
  ]) {
    client.setQueryData<Contact[]>(key, current =>
      current
        ? [contact, ...current.filter(row => row.id !== contact.id)]
        : undefined,
    );
  }
  return client.invalidateQueries({ queryKey: contactKeys.all(id) });
}
```

A resposta aceita pelo servidor entra nos caches já conhecidos do próprio runtime/loja. Se o GET seguinte falhar, o contato confirmado não desaparece. A filtragem por ID evita duplicação ao recuperar uma operação idempotente. Caches de outras lojas não recebem esse registro. Não é criação otimista: só ocorre após resposta de sucesso. A invalidação permanece para reconciliar o snapshot completo; essa mudança **não** reduz os GETs por si só.

A responsabilidade fica na camada de dados, preservando **DIP**. A UI não precisa inventar uma lista paralela nem repetir regras do serviço. Um teste simula o servidor aceitando a criação e a leitura seguinte falhando.

### 3. O layout solicitado passa a ser respeitado

Antes:

```ts
const isStacked = variant === "expanded" && item.layout === "stacked";
// A prévia ignorava layout:"stacked".
// Todo valor expandido recebia pl-6, mesmo sem ícone.
```

Depois:

```ts
const isStacked = item.layout === "stacked";
// Valor empilhado: text-left.
// Recuo pl-6 somente quando item.icon existe.
```

O componente cumpre a própria configuração em ambas as apresentações. A opção `hidePreviewWhenExpanded` é usada pela Loja para mostrar a mensagem completa uma única vez. Os demais consumidores mantêm o comportamento anterior por padrão. São extensões opcionais, compatíveis com **OCP**, sem duplicar um segundo card móvel.

`inlineActions`, `exportIconOnly` e `iconOnly` também são opções, em vez de alterações globais impostas ao Admin/Entregador. Rótulos acessíveis continuam presentes mesmo quando só há um ícone visível. Os estilos locais restantes do histórico foram colocados em seus elementos e o arquivo de aliases obsoleto foi removido.

### 4. O formulário deixa de conhecer a navegação do toast

Antes:

```ts
showToast({
  type: "success",
  title: "Retorno solicitado",
  message: `Pedido ${contact.reference}.`,
  action: { label: "Ver contato", onClick: /* abre detalhe e remove toast */ },
});
```

Depois:

```ts
showToast({
  type: "success",
  variant: "brand",
  title: "Chama enviado!",
  message: `${contact.courier} recebeu o pedido ${contact.reference}. Agora é aguardar o retorno.`,
});
```

O callback `onExisting` e o uso de `removeToast` saíram do contrato do formulário. A camada de formulário precisa apenas informar o contato criado; abrir detalhes continua sendo ação dos cards/histórico. Isso reduz acoplamento e aplica **ISP**. A apresentação opcional `brand` usa variáveis da Loja, sem mudar o toast padrão dos outros apps. O botão de fechar tem alvo de 44px nessa apresentação; pausa por foco/mouse, duração e anúncio acessível continuam ativos.

### 5. Seleção previsível após exclusão externa

Antes, os IDs da seleção e do modal permaneciam guardados mesmo quando o registro desaparecia. Restaurar exemplos com o mesmo ID podia reabrir o conteúdo antigo.

Depois, o controlador reconcilia esses IDs quando chega um snapshot que não os contém: fecha o detalhe e volta a compor uma solicitação. As atualizações de estado são condicionais e pertencem ao próprio componente, sem efeito de sincronização em cascata. Um teste remove e restaura o mesmo ID e verifica que o modal e a seleção permanecem fechados. A confirmação de um registro existente continua mantendo seu acompanhamento.

### 6. Substituição e abstrações

**LSP** aqui é preservar o comportamento esperado de `ContactService` entre demonstração e HTTP: validação, duplicidade, resposta aceita e falhas. Foram mantidos os contratos e testes de runtime; não foram criadas hierarquias de classes apenas para “aplicar SOLID”. A composição de funções, hooks específicos e contratos pequenos já atende melhor ao tamanho atual.

## Performance: custo, memória e cache

Considere N contatos da consulta, M resultados filtrados, P pendências, K itens por página e L tamanho do texto pesquisado.

| Caminho | Antes | Depois |
| --- | --- | --- |
| Primeira seleção de pendência | filtro + ordenação, O(N + P log P), vetor temporário | varredura O(N), espaço extra O(1) |
| Consulta do histórico | O(N·L + M log M) em toda renderização | mesmo custo quando dados/filtros mudam; resultado reaproveitado nas demais |
| Troca de página | repetia a consulta completa | O(K) para `slice`, sem refiltrar/reordenar |
| Atualização do tempo nos cards | filtrava/ordenava novamente | O(P) para atualizar os rótulos; ordenação memoizada por dados |
| Formatar uma data | criava o formatador repetidamente | um `Intl.DateTimeFormat` reutilizado; O(1) por data |
| Renderização do histórico | já limitada a 10/25/50 registros | limite preservado; não foi adicionada virtualização sem necessidade |

Memória permanece linear: a consulta guarda referências de M resultados, e a página K referências; os contatos não são clonados para paginação. O cache não guarda todas as pesquisas digitadas, apenas o resultado atual do hook. Rascunhos/seleções são separados pelas três lojas da demonstração. Toasts já possuem limite de cinco e os temporizadores/listeners são removidos ao desmontar. O conjunto de IDs expandidos do card pode crescer com os registros visitados durante uma sessão; para volumes maiores, deve-se decidir explicitamente quando descartá-lo.

O cliente ainda recebe a lista completa do serviço e depois filtra por loja. Para um produto com volume maior, esse é um gargalo de rede/memória mais importante do que micro-otimizar botões: evoluir `ContactService` para filtro, ordenação e paginação no servidor, com cursor e índices correspondentes. Também considerar consolidação das invalidações de SSE em rajadas, medindo antes para não prejudicar atualização imediata.

### Medições locais

Microbenchmark Node v22.23.3, sete repetições e mediana no mesmo processo. O cenário de paginação executa a mesma consulta de sete dias e percorre cinco páginas: antes faz cinco consultas completas; depois seleciona uma vez e pagina cinco vezes. Os resultados foram comparados para garantir a mesma saída. **Não são medidas de latência da tela, FPS ou benefício observado com usuários.**

| Cenário | Antes | Depois |
| --- | ---: | ---: |
| 184 registros / cinco páginas | 4,13 ms | 0,21 ms |
| 2.000 registros / cinco páginas | 27,61 ms | 1,49 ms |
| 10.000 registros / cinco páginas | 158,59 ms | 7,65 ms |
| Formatar 2.000 datas | 215,05 ms | 4,94 ms |

O histórico passou a usar `lazyRouteComponent`. O export estático do mesmo módulo foi removido para que o import dinâmico efetivamente produzisse um chunk separado. [Contrato TanStack](https://tanstack.com/router/latest/docs/framework/react/api/router/lazyRouteComponentFunction).

O JS inicial caiu de aproximadamente **957,82 kB para 947,13 kB** (cerca de 1,1%); aproximadamente 13,14 kB ficaram no chunk de histórico. A soma dos chunks não diminuiu: há pequeno custo adicional de divisão e uma requisição ao entrar no histórico. Esse ganho inicial é modesto, e o aviso de chunk acima de 500 kB permanece. As bibliotecas principais ainda dominam o carregamento. Uma futura separação de fornecedores só deve ser adotada com comparação de cache e navegação em rede móvel, sem chamar redução de um arquivo de redução do custo total.

A publicação mantém assets com hash em cache imutável, HTML revalidável e `/api` sem cache. O cache de dados continua sob React Query/SSE; não foi aplicada uma duração longa que esconda mudanças de estado. [Formato da publicação estática](https://vercel.com/docs/build-output-api/configuration).

## Como evoluir de forma previsível

A reescrita aplicada conserva funções de consulta puras, cache explícito, comandos com resposta autoritativa, estado de seleção reconciliado e UI configurável. Esse é um passo menor e verificável do que substituir todo o fluxo de uma vez.

Se surgirem mais etapas de negócio, o próximo passo seria concentrar as transições do formulário em uma união discriminada, em vez de aumentar a combinação de booleans:

```ts
type RequestPhase =
  | { kind: "draft" }
  | { kind: "review"; data: RequestData }
  | { kind: "sending"; data: RequestData; operationId: string }
  | { kind: "failed"; data: RequestData; operationId: string; error: Error }
  | { kind: "tracking"; contactId: string };
```

Esse modelo completo é uma recomendação futura, não uma biblioteca ou máquina de estados adicional instalada nesta revisão. O atual bloqueio de envio simultâneo e a chave de idempotência permanecem; não foi adicionado reenvio automático ao voltar a rede. Persistência de rascunho/operação após recarga deve ser decisão explícita de produto, pois hoje vivem somente na sessão React.

O catálogo usado pela Loja e os valores aceitos pela rota são estáticos nesta demonstração. Se o cadastro passar a ser dinâmico, os participantes devem vir de uma consulta de configuração e a rota deve validar sua existência; acrescentar uma loja no servidor não deve exigir sincronizar vários enums de UI.

Para operação real, além da demonstração, faltam decisões de persistência, autorização por loja e isolamento de usuários. A API em memória perde estado ao reiniciar e depende da VPS/Funnel; a publicação de frontend não elimina esses limites. Esta revisão não reinicia nem migra esse backend.

## Validação e publicação

Os detalhes e recibos ficam no registro de entrega da Loja e nas evidências desta revisão. A validação cobre os cenários executados; não sustenta uma afirmação de ausência absoluta de bugs ou uma medição de usabilidade. Não houve sessão de áudio com leitor de tela.


Resultado final: **51 testes automatizados passaram** (11 Loja, 22 UI, 9 dados e 9 domínio). Os tipos do Admin e Entregador também passaram com as extensões compartilhadas. O artefato de produção congelado passou em 20 cenários de navegador e 29 auditorias Axe; os quatro cenários de API isolada passaram, incluindo resposta perdida/idempotência e as três lojas. Após promover, passaram mais cinco cenários no domínio público, com cinco auditorias Axe, e uma verificação adicional em contexto novo confirmou leitura real da API, SSE e histórico sem autenticação Vercel. Nenhum contato foi criado na operação pública; os envios foram testados em ambientes isolados.

Publicação: **https://chama-loja.vercel.app**. Projeto `chama-loja`, equipe `gabriel300ps-projects`, deployment `dpl_3mVvP1hZ8PdQ1DsEZA5BvFgy4Xfa`, estado READY, produção. O readback HTTPS público confirmou os dez arquivos estáticos por SHA-256, sem autenticação; o fingerprint da fonte é `b5d8355933a6d9e45d24b3ea8412599ea6002fffb826941522dd4948e6e01a38`. A inspeção do candidato protegido usou a autenticação existente, sem desativar a proteção. Os logs consultados para esse deployment não retornaram erros de runtime nem respostas 5xx no intervalo registrado; isso não é monitoramento contínuo da API externa.

A fonte publicada é um snapshot do checkout integrado com as alterações desta revisão, identificado por manifesto, e registra `sourceDirty: true`; não se atribui todo esse conteúdo ao commit pai. A prévia privada também foi atualizada, sem reiniciar a API ou restaurar dados. Nenhum serviço, dependência ou plano pago foi acrescentado; builds/deploys e testes consomem as cotas e recursos existentes. [Relatórios, patches, medições, capturas e hashes](../evidence/chama-loja-card-flow/final-review/).
