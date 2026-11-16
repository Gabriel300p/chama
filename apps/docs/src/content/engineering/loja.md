# Loja: da solicitação ao retorno

## O que precisava funcionar

A loja precisa explicar o assunto, informar quem vai atender e acompanhar o pedido de retorno. Por isso, o fluxo separa preenchimento, revisão e envio. Voltar para corrigir um telefone preserva o restante da mensagem.

A revisão também cuidou de situações menos visíveis: uma falha de atualização depois do envio, um contato removido em outra tela e um filtro de data que precisa acompanhar a passagem do tempo.

## Código mais fácil de manter

O histórico fazia busca, ordenação e paginação juntos. Trocar de página repetia todo esse trabalho. A mudança separou a escolha dos resultados da escolha da página.

### Antes

```ts
const { rows, visible, page } = selectHistory(contacts, value);
```

### Depois

```ts
const rows = useMemo(
  () => selectHistoryRows(
    contacts, { search, status, period, sort, direction }, new Date(cutoff),
  ),
  [contacts, search, status, period, sort, direction, cutoff],
);
const { visible, page } = paginateHistory(rows, pageNumber, pageSize);
```

A consulta acompanha cada filtro individualmente. Assim, mudar a página reaproveita os resultados, enquanto mudar a busca ou receber novos contatos refaz a consulta.

Essa divisão aplica responsabilidade única: o modelo organiza os dados, os componentes apresentam o resultado e a camada de dados conversa com o serviço. Os componentes compartilhados ganharam opções de apresentação, como exportação por ícone, para atender à Loja sem duplicar a tabela.

## Confiança depois do envio

Um pedido aceito pelo servidor deve continuar visível mesmo se a atualização seguinte falhar. Agora, a resposta do envio entra na lista antes dessa atualização. O mesmo identificador evita que uma nova tentativa mostre o contato duas vezes.

Também corrigimos a seleção: quando um contato é removido, seu detalhe fecha. Restaurar exemplos depois disso não reabre uma conversa antiga sem uma ação da pessoa.

## Menos trabalho ao consultar

Em um teste local com 184 contatos e cinco páginas, a consulta passou de 4,13 ms para 0,21 ms. O ganho vem de filtrar e ordenar uma vez, em vez de repetir a consulta em cada página. É uma medição desse cálculo, não do tempo total de abertura da tela.

O histórico também passou a carregar quando é acessado. Isso reduziu um pouco o carregamento inicial; as bibliotecas principais ainda concentram a maior parte do tamanho do app.

## O que foi conferido

A revisão passou por 51 testes automatizados, além de cenários de navegador para preenchimento, confirmação, filtros, histórico e recuperação de falhas. Desktop, celular, navegação por teclado e acessibilidade automática fizeram parte da conferência.

Os relatórios abaixo reúnem os cenários, as medições e os detalhes da publicação.

## Próximos passos

Hoje, a demonstração usa participantes definidos e dados temporários. Para atender lojas reais, os próximos passos são guardar os registros de forma permanente, controlar o acesso de cada loja e consultar grandes históricos por partes no servidor.
