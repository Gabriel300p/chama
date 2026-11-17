# Admin: código e qualidade

> Registro de etapa histórica. Decisões, comandos e verificações abaixo correspondem à revisão indicada; consulte a [entrega consolidada](../entrega-final/README.md) para o estado atual.

Fechamento focado do Admin em 16/11/2026. O dashboard, as tabelas, as cores e as animações aprovadas permanecem. A revisão corrige sincronização de configurações, mensagens e responsabilidades do código. Não reescreve Loja ou Entregador nem transforma a demonstração em uma operação comercial.

## O problema e a intenção do código

A loja precisa pedir retorno sem telefonar para o número pessoal do entregador. O entregador recebe referência, mensagem e contato para retorno, conversa e confirma explicitamente. O Admin oferece uma leitura da operação: volume, situação das solicitações, pendências antigas e conferência dos dados.

Pela leitura do código, infere-se que o autor procurou tornar os recortes reproduzíveis pela URL e evitar que uma melhora nos números escondesse contatos antigos aguardando. Essa intenção é uma inferência técnica; não é evidência de pesquisa com usuários.

Solicitações, confirmadas e aguardando usam o grupo criado no período. A faixa Agora considera todas as pendências. A atividade recente usa a data do evento e mostra a última mudança real de cada contato; não conta o aviso simulado como uma segunda solicitação. As três medidas não devem ser confundidas.

## O que a revisão encontrou

| Achado | Consequência | Tratamento |
| --- | --- | --- |
| React Hook Form recebia o valor salvo apenas em defaultValues | Outra aba atualizava a operação, mas o campo continuava antigo | Sincronizar o formulário limpo e manter rascunhos locais |
| Descartar usava reset sem o valor atual | Podia restaurar o valor inicial da página | Restaurar explicitamente o último valor recebido |
| Mensagem pública de reinício ainda falava em abas do visitante | Subestimava o alcance da ação compartilhada | Informar todas as pessoas e dispositivos conectados à operação |
| Aviso de erro afirmava que os dados continuavam disponíveis | Mensagem incorreta na primeira leitura sem resposta | Distinguir falha inicial de falha com snapshot anterior |
| Cada card montava os parâmetros de navegação | Limpeza de filtros e ordenação podiam divergir | Construtores tipados pertencentes ao Admin |
| Distribuição por loja filtrava a coleção para cada loja | Cálculo repetido misturado à apresentação | Agregação com Map no modelo do dashboard |

## Antes e depois: configurações

Antes, a inicialização era tratada como se acompanhasse o estado do servidor:

```ts
const attention = useForm({
  defaultValues: { attentionMinutes: initialMinutes },
});
const discardAttention = () => attention.reset();
```

Depois, o hook sincroniza o sistema externo do formulário somente quando não existe edição local:

```ts
useEffect(() => {
  if (!isDirty) {
    reset({ attentionMinutes: savedMinutes });
    setBaselineMinutes(savedMinutes);
  }
}, [savedMinutes, isDirty, reset]);

const discardAttention = () => {
  attention.reset({ attentionMinutes: savedMinutes });
  setBaselineMinutes(savedMinutes);
  mutation.reset();
};
```

O valor salvo é a referência; o rascunho pertence à pessoa que edita. Se outra aba mudar o valor, a edição é preservada e a interface mostra o novo valor salvo. Salvar substitui esse valor explicitamente; Descartar recupera o último recebido. Não há bloqueio por versão ou garantia de exclusão entre escritores: prevalece a última escrita aceita pelo servidor. O efeito integra React Hook Form com atualizações externas, não armazena cálculos derivados de apresentação.

## Antes e depois: navegação

Antes, a mesma política aparecia em vários componentes:

```tsx
search={{
  scenario: raw.scenario,
  settingsScenario: raw.settingsScenario,
  period,
  status,
  page: 1,
  sort: "createdAt",
  direction: "desc",
}}
```

Depois, o componente declara apenas o destino:

```tsx
search={contactsSearch(raw, { period, status })}
```

O construtor valida o resultado pelo schema existente. Preserva cenários explícitos, reinicia a página e remove busca, entidade ou preferências que não pertencem ao novo recorte. Pendências de Agora usam período Todos e ordem da mais antiga; indicadores mantêm o período escolhido. Links de Lojas e Entregadores aplicam o ID exato, sem depender do nome exibido.

## Antes e depois: dados dos cards

Antes, cada loja exigia outro filtro da coleção:

```ts
const stores = Array.from(new Set(contacts.map(c => c.storeId)))
  .map(id => {
    const subset = contacts.filter(c => c.storeId === id);
    return {
      id,
      count: subset.length,
      confirmed: subset.filter(c => c.status === "attended").length,
    };
  });
```

Depois, uma passagem acumula as informações no modelo:

```ts
const stores = new Map<string, StoreSummary>();
for (const contact of contacts) {
  const store = stores.get(contact.storeId) ?? {
    id: contact.storeId, name: contact.store, count: 0, confirmed: 0,
  };
  store.count += 1;
  if (contact.status === "attended") store.confirmed += 1;
  stores.set(contact.storeId, store);
}
```

Com n contatos e s lojas, a agregação deixa de filtrar O(n × s) e passa a O(n), usando O(s) de memória. A ordenação final das lojas continua O(s log s). O modelo entrega métricas, série, distribuição e atividade; os componentes desenham esses resultados. A memoização evita recalcular em renderizações sem mudança de entradas, mas o relógio continua reavaliando os recortes. Não houve benchmark que comprove uma aceleração global da interface.

## SOLID e responsabilidades

| Princípio | Aplicação concreta | Limite escolhido |
| --- | --- | --- |
| Responsabilidade única | Modelo calcula; componentes apresentam; hook coordena formulário e mutação | Não criar um framework de dashboard |
| Aberto/fechado | HTTP e cenários locais atendem contratos do domínio | Novas capacidades exigem contrato explícito, sem condicionais espalhadas na UI |
| Substituição | Cenários e HTTP conservam os mesmos significados de contato, erro e confirmação | Erro de rede não troca para mock automaticamente |
| Segregação de interfaces | Contratos de contatos e configurações continuam separados | A UI não recebe um serviço genérico com toda a plataforma |
| Inversão de dependência | Data depende de contratos; providers dos apps escolhem implementações | Domínio não importa React, HTTP ou fixtures |

Reutilizamos tabela, pesquisa, ordenação, visibilidade de colunas, exportação, toast e detalhe de contato dos packages. As regras de filtros e as decisões do produto permanecem no app. Compartilhar componentes não implica compartilhar QueryClient, seleção ou estado de navegação entre apps.

## Decisões arquiteturais e riscos futuros

| Decisão | Benefício atual | Problema futuro possível |
| --- | --- | --- |
| API em memória | Demonstração entre perfis e dispositivos sem banco | Reinício perde registros; não há durabilidade |
| SSE invalida e HTTP recupera snapshots | Reconciliação com estado autoritativo | Transferência e memória crescem com contatos e eventos |
| Filtros e paginação no cliente | URLs reproduzíveis e implementação pequena | Grandes volumes precisam de consulta e paginação no servidor |
| Cadastros fictícios fixos | Destinatário direto, sem seleção intermediária | Alterar vínculos exigirá tratar histórico e identidade com cuidado |
| Atualização compartilhada com rascunho local | Evita apagar edição de outra aba | Última escrita pode substituir outra alteração; não há controle de concorrência por versão |
| Perfis sem autenticação | Avaliador entra diretamente no fluxo | Não oferece autorização para operação comercial |

Uma evolução previsível preservaria funções puras e contratos, acrescentando persistência, autorização e consultas no servidor quando o uso exigir. Nada disso é requisito esquecido do teste nem foi incluído neste fechamento. Não introduzimos nova API pública, banco, assinatura de serviço ou custo recorrente de infraestrutura.

## Cobertura do teste prático

A fonte é o [PDF desafio-wefit_3.pdf](https://drive.google.com/file/d/1ItUDhsEGV5JfOsER3X8_MwW1Jv9NjNKq/view). Os critérios CA01–CA11 são a tradução verificável do briefing; a matriz E01–E16 preserva o marco histórico de design e não substitui uma execução atual.

| Critério | Compromisso conferido |
| --- | --- |
| CA01 / RN08–RN09 | Três visões próprias; login opcional |
| CA02 / RN01 | Referência livre, sem consulta de existência do pedido |
| CA03–CA04 / RN02–RN04 | Solicitação registrada e aviso direto no mesmo serviço entre os três perfis |
| CA05 / RN07 | Telefone de retorno separado do telefone interno do entregador |
| CA06–CA08 / RN05–RN06 / P01–P02 | Listagem, status, confirmação explícita e filtros |
| CA09 / RF08 | Pausa com motivo bloqueia novos envios; atenção muda destaque, sem confirmar conversa |
| CA10 / P03 | Ausência de contatos é diferente de falha de leitura |
| CA11 / P04 | Aviso interno simulado demonstrável, canal justificado e estado em memória |
| Processo com IA | Decisões e revisões em regras; evidências de implementação e verificação |
| Apresentação | Roteiro funcional, regras consultáveis e até 15 minutos de uso livre pelo avaliador |
| GitHub Classroom | Fora deste fechamento por decisão de Gabriel; esta publicação não comprova submissão |

O aviso interno simulado atende ao recorte original. Push externo opt-in é uma evolução posterior do Entregador: não deve ser apresentado como exigência do briefing, nem sua validação física ser declarada concluída por um teste de navegador. Instalação/permissão no Android têm confirmação do usuário; recebimento bloqueado e ciclo completo no iPhone permanecem pendentes na trilha do Entregador. A apresentação foi preparada; sua realização com avaliadores e o tempo original de execução não são comprovados por esta revisão.

## Verificação e publicação

A evidência desta revisão fica em docs/evidence/admin-finalization. Passaram 91 testes em sete projetos (cinco tarefas reutilizaram resultados de cache), incluindo 29 testes do Admin. O fluxo integrado passou em dez grupos para cada build privado e público, com API isolada. O dashboard passou em cinco grupos; a Central foi conferida em dez verificações, dois temas e três larguras. Typecheck, lint e fronteiras arquiteturais passaram. Testes de unidade, navegador, acessibilidade, inspeção visual e leitura dos destinos publicados são registrados separadamente. Checks passando não comprovam pesquisa com usuários nem performance percebida.

Criação, confirmação, pausa e reinício são testados em API local isolada. Os processos privados e públicos ativos não são reiniciados ou limpos. A publicação atualiza apenas Admin e Central, preserva outras frentes e registra hashes dos artefatos, inclusive quando existem alterações locais ainda não commitadas. O checkout local e a API pública possuem histórias diferentes; publicar frontend não autoriza instalar uma versão antiga da API.

## Roteiro para apresentar e conferir

1. Abrir os três perfis e explicar os dados fictícios e a operação compartilhada.
2. Na Loja, criar uma referência nova, sem pedido cadastrado, e mostrar o retorno solicitado.
3. No Entregador, conferir mensagem e telefone, demonstrar que leitura não confirma e então confirmar a conversa.
4. No Admin, localizar a mesma solicitação, filtrar status, abrir detalhes e navegar por loja e entregador.
5. Explicar indicadores do período, pendências de Agora e efeitos de pausa e tempo de atenção. Não executar reinício na operação compartilhada durante conferência de dados de outras pessoas.
6. Consultar regras, exemplos antes/depois e evidências; reservar até 15 minutos para uso livre e registrar dúvidas para o backlog.

A Central integra também as fichas técnicas e a navegação já publicadas pela revisão 99e865a74f29e128f7fa47f162539f04bfb09c48. Essa publicação concorrente foi recuperada antes de integrar o capítulo do Admin. Seu inventário por revisão continua histórico e não deve ser confundido com o bundle atual do Admin.
