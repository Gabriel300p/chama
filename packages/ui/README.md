# UI compartilhada do Chama

Primitivas, formulários e composições de apresentação. Não importa serviços, domínio ou fixtures. Usa tokens semânticos dos apps, com receitas junto dos componentes. Consulte a [origem e as adaptações da B-Boss](REUSE.md).

## Tabela e consulta

Exports em `@chama/ui/composites`:

- `DataTable<T>`: colunas TanStack, dados já filtrados/paginados, IDs estáveis, ordenação controlada, caption e renderer móvel. `columnVisibility` e `onColumnVisibilityChange` são opcionais; consumidores anteriores continuam mostrando todas as colunas. Abaixo de 768 px usa o renderer móvel. Não faz transporte nem aplica filtros de negócio.
- `DataPagination`: página, tamanho, total e callbacks; oferece 10/25/50 registros por página.
- `TextFilter`, `SelectFilter` e `FilterToolbar`: controles preenchidos sem bordas em repouso; chips removíveis e limpeza. As opções, os valores e o estado da URL pertencem ao app.
- `ColumnVisibility`: lista controlada de colunas, itens obrigatórios e restauração dos padrões. `modal` é opcional e mantém `true` como padrão; o catálogo da Central usa `false` para permitir consulta não modal sem ocultar o restante da documentação da árvore acessível.
- `ExportCsv`: ação de exportação com callback e estado disabled. `serializeCsv<T>` recebe todos os registros a exportar e colunas `{ id, label, value }`; retorna CSV UTF-8 com BOM, ponto e vírgula, aspas escapadas e proteção contra fórmulas. `downloadCsv` inicia o download por uma ação do usuário. O app decide o conjunto filtrado e as colunas visíveis.

O histórico do solicitante demonstra a composição; não use dados de outro app nem importe sua funcionalidade para reaproveitar a UI. A API iniciada pela frente paralela do admin foi preservada; a adoção pelo admin é uma etapa separada.

## Toasts

Envolva o app uma única vez em `ToastProvider` e use `useToast` em handlers de ações. O provider já monta o viewport em portal, compatível com o tema do documento.

```tsx
const { showToast } = useToast();
showToast({
  type: "success",
  title: "Retorno solicitado",
  message: "Pedido 1042.",
  action: { label: "Ver solicitação", onClick: openRequest },
});
```

`success`, `error`, `warning` e `info` aceitam título e mensagem. `showToast` também aceita descrição, expansão, duração, persistência e ação opcional; retorna o ID. `removeToast(id)` e `clearToasts()` fazem fechamento explícito. A ação fecha o aviso.

O padrão mantém cinco avisos, mais recentes no topo, por 5/7/6/5 segundos conforme o tipo. `maxToasts` e `defaultDuration` podem ser configurados no provider. Hover e foco pausam a contagem; a retomada preserva o tempo restante. Fechamento, descarte por limite e desmontagem cancelam o relógio próprio. O Radix fornece anúncio, navegação por F8, pausa por foco e comportamento de fechamento; seu relógio interno fica desativado para evitar dois timers.

Os toasts não tomam foco ao aparecer. A ação de um toast pode abrir um modal; o app deve fornecer um destino de foco alternativo se o disparador deixar de existir. Validações e erros que exigem correção continuam próximos dos controles. A loja usa toast somente para sucesso do envio; o admin ainda não monta esse provider.

## Verificar

`npm exec nx -- run chama-ui:test` cobre compatibilidade da tabela, CSV, ações e ciclo de vida dos toasts. A suíte `npm run test:loja:e2e` exercita os componentes no produto, incluindo teclado, responsividade, URL e downloads. Execute o navegador com sandbox sob usuário sem privilégios; um launcher pode ser informado em `CHAMA_CHROME`. Com launcher de troca de usuário, informe em `CHAMA_DOWNLOADS_DIR` uma pasta de downloads gravável por esse usuário.
