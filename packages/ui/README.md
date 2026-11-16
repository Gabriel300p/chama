# UI compartilhada do Chama

Primitivas, formulários e composições de apresentação, sem serviços, domínio ou fixtures. Usa tokens semânticos dos apps. Consulte a [origem e as adaptações da B-Boss](REUSE.md) e o [manifesto dos arquivos portados](bboss-port.json).

## Tabela e filtros da B-Boss

A loja importa diretamente os componentes originais portados em `@chama/ui/composites`:

- `ResponsiveCrudDataTable<T, V>` compõe `OptimizedTable`, `CrudMobileList` e `CrudPagination`. Recebe colunas TanStack, IDs estáveis, dados já consultados, renderer dos cartões, labels, seleção, ordenação e paginação controladas. `columnVisibility`, caption, tamanhos de página e emptyState foram acrescentados para o Chama.
- `TableSort` mantém o ciclo de ordenação e os controles ASC/DESC da origem. `OptimizedTable` fornece caption e aria-sort. `CrudMobileList` mantém expansão individual/global e seleção opcional; a loja não habilita seleção em lote.
- `CrudTableFilters` compõe busca, filtros, chips removíveis e limpeza. `TextFilter` oferece busca com limpeza e retorno do foco ao campo. `Funnel` mantém Popover, Command/cmdk, busca de opções, seleção simples/múltipla, contagens e limpeza da origem.
- `ColumnVisibility` e `ExportCsv` são os controles próprios do Chama. `ColumnVisibility.modal` é opcional e mantém `true` como padrão; o catálogo da Central usa `false` para consulta sem ocultar a documentação da árvore acessível. `serializeCsv<T>` recebe todos os registros e colunas `{ id, label, value }`; retorna UTF-8 com BOM, ponto e vírgula, aspas escapadas e proteção contra fórmulas. `downloadCsv` inicia o download por ação do usuário.

Filtros de negócio, URL, conjuntos exportados e tradução pertencem ao app. O histórico demonstra os componentes. `DataTable`, `DataPagination`, `SelectFilter` e `FilterToolbar` permanecem como adaptadores de compatibilidade para outros consumidores, delegando à família original. Não são os componentes usados pelo solicitante. O Admin adota a mesma família nesta consolidação, preservando suas preferências e filtros próprios.

Os módulos portados mantêm seus arquivos e exports relacionados para permitir comparação direta com a origem. Essa organização preserva a unidade dos módulos Table/Command/Select da B-Boss; novas composições específicas seguem a organização nativa do Chama.

## Toasts da B-Boss

Envolva o app uma vez em `ToastProvider` e use `useToast` em handlers. O provider monta o viewport em portal com o tema do documento.

```tsx
const { showToast, removeToast } = useToast();
const id = showToast({
  type: "success",
  title: "Retorno solicitado",
  message: "Pedido 1042.",
  action: {
    label: "Ver solicitação",
    onClick: () => { openRequest(); removeToast(id); },
  },
});
```

O provider, ToastViewport, ToastItem e tipos são portados da origem. Mantêm ícones por tipo, empilhamento, barra de progresso, expansão de descrição, pausa definitiva opcional e ação. `success`, `error`, `warning` e `info` aceitam título, mensagem, descrição, preview da descrição e expansão. `showToast` aceita duração/persistência e retorna o ID. A ação não fecha automaticamente; o consumidor decide, como no código original. `removeToast` e `clearToasts` fecham explicitamente.

O padrão é cinco avisos por 5/7/6/5 segundos conforme o tipo. `maxToasts` e `defaultDuration` são configuráveis. Mouse e foco pausam o relógio; a retomada preserva o tempo restante. Remoção, descarte por limite e desmontagem cancelam timers. As correções de ciclo de vida, foco e movimento reduzido estão registradas no manifesto. Anúncio usa região live; não há navegação F8 nem provider Radix Toast nesta implementação.

O aviso não toma foco ao aparecer. O app deve fornecer um destino de foco ao fechar um modal aberto por um toast removido. Validação e falhas continuam junto do formulário. A loja usa toast somente para sucesso de envio.

## Verificar

`npm exec nx -- run chama-ui:test` cobre filtros, expansão móvel, compatibilidade da tabela, CSV e ciclo de vida dos toasts. `npm run test:loja:e2e` verifica uso real no produto, teclado, responsividade, URL e downloads. Use Chrome com sandbox sob usuário sem privilégios; `CHAMA_CHROME` informa o launcher e `CHAMA_DOWNLOADS_DIR` uma pasta gravável por esse usuário.
