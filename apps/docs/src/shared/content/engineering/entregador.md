# Entregador: do aviso à conversa

## O contexto vem primeiro

O entregador precisa entender quem chamou, qual é o pedido e o que precisa combinar. A conversa reúne essas informações com o telefone da loja e o tempo de espera.

Ler a mensagem, abrir uma notificação ou o discador não informa que houve retorno. Depois da conversa, o Entregador desliza para informar o retorno; a Loja então pode finalizar, dispensar ou reabrir conforme os prazos de B11. Isso mantém o significado do status igual para Loja, Entregador e Admin.

## Notificações e Web Push no Entregador

As notificações internas, a gaveta de avisos e o Web Push opcional já estão implementados e publicados. SSE atualiza os dados com a página conectada; Web Push tenta avisar fora da página. Um novo contato pode gerar push e um único lembrete ao atingir o tempo de atenção do Admin. Falha do canal externo não desfaz o registro.

O [guia na entrega atual](https://chama-central.vercel.app/product/delivery#notificacoes) reúne permissão, instalação, abertura, recuperação e o roteiro físico de H01/H02/V02. O vínculo dura duas horas; o app com permissão já concedida tenta recuperá-lo quando expira. O servidor mantém inscrições em memória e reiniciar exige novo vínculo.

## Recuperar a conexão sem perder o lugar

Uma falha de rede não deve parecer uma lista vazia. A tela passou a distinguir o carregamento inicial da recuperação de uma conexão interrompida.

Quando já existem conversas carregadas, elas continuam disponíveis durante a tentativa de reconexão. Uma explicação indica o que está acontecendo e oferece uma nova tentativa. A seleção também é preservada, para que a pessoa retome de onde parou.

## Uma busca comum para os avisos

Antes, cada aviso percorria a lista de contatos para encontrar sua conversa. Com muitos avisos, o mesmo trabalho era repetido várias vezes.

### Antes

```ts
const contact = contacts.find(item => item.id === notice.contactId);
```

### Depois

```ts
const contactsById = useMemo(
  () => new Map(contacts.map(contact => [contact.id, contact])),
  [contacts],
);
const contact = contactsById.get(notice.contactId);
```

O índice é preparado quando os contatos mudam e reaproveitado pelos avisos. Com n contatos e m avisos, o trabalho passa de O(n × m) para O(n + m), usando memória adicional para as referências.

## Responsabilidades mais claras

A tela principal reunia seleção, ordenação, relógio e movimento. A revisão separou os cálculos da lista, o controle da conversa e a apresentação. Essa divisão facilita mudar uma regra sem mexer no gesto ou no layout.

A escolha da próxima pendência também deixou de ordenar uma lista inteira para encontrar um único contato. Uma passagem escolhe a pendência mais antiga. As requisições passaram a receber o sinal de cancelamento, evitando continuar uma consulta que já foi encerrada pela tela.

## O que foi conferido

A revisão anterior de finalização registrou 72 testes automatizados e cenários de navegador para carrossel, lista, histórico, confirmação e recuperação de conexão. Os relatórios incluem as medições de desempenho e o antes/depois do estado de reconexão.

Gabriel confirmou a instalação e a permissão de notificações no Android. O recebimento com a tela bloqueada e o ciclo completo no iPhone ainda precisam ser conferidos em aparelhos físicos.

## Próximos passos

A próxima etapa de validação é acompanhar o fluxo completo em celulares reais: receber o aviso, abrir a conversa, retornar e confirmar. Para volumes maiores, a lista precisará ser consultada por partes; para uso operacional, os registros precisarão de armazenamento permanente e controle de acesso.
