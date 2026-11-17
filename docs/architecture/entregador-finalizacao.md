# Entregador: engenharia e acabamento

> Registro de etapa histórica. Decisões, comandos e verificações abaixo correspondem à revisão indicada; consulte a [entrega consolidada](../entrega-final/README.md) para o estado atual.

Revisão da demonstração integrada. A interface e os gestos aprovados permanecem; o trabalho concentra responsabilidades, corrige recuperação de conexão e registra o que foi comprovado. Gabriel confirmou instalação e permissão de notificações no Android. O recebimento com tela bloqueada e o ciclo completo no iPhone continuam critérios obrigatórios pendentes.

## O problema que este código resolve

O Chama coordena um retorno entre loja e entregador. A loja cria a solicitação, o entregador lê o contexto, liga e confirma somente depois da conversa. Abrir um aviso, trocar de card ou abrir o discador nunca confirma o atendimento. Histórico e horários ajudam a entender o que já aconteceu; o Admin define o limiar visual de atenção.

Essa intenção vem das regras e das decisões documentadas. Pela leitura do código, infere-se que o autor também procurou preservar a sensação tátil do carrossel, impedir gestos acidentais durante uma confirmação e manter o mesmo foco ao navegar pela lista. A inferência não é um relato de pesquisa com usuários.

O produto continua demonstrativo: operação em memória, destinatários fictícios, sem login real e sem banco durável. A publicação não transforma esse recorte em sistema pronto para uso comercial.

## Arquitetura, decisões e riscos

| Decisão atual | O que permite | Limite ou risco |
| --- | --- | --- |
| Apps compõem funcionalidades; Data depende de ContactService | Testar HTTP e cenário local pelo mesmo contrato | Contratos precisam continuar compatíveis entre consumidores |
| SSE avisa mudanças; HTTP lê o snapshot completo | Reconciliar com o estado autoritativo do servidor | Cada leitura transfere O(n + e), onde e é o total de eventos |
| Cada app tem runtime e QueryClient próprios | Evitar contaminação entre aplicações | Invalidações precisam respeitar operação e consultas ativas |
| Servidor mantém a operação em memória | Demonstração simples entre dispositivos | Reinício encerra vínculos e pode perder registros; não é persistência |
| Confirmação explícita e idempotente | Repetir uma tentativa não duplica o evento confirmado | Resposta perdida exige consultar o estado antes de tentar outra vez |
| Histórico virtualizado; até quatro cards em repouso | Limitar DOM sem remover conversas da navegação | Os dados completos continuam em RAM e na resposta HTTP |
| Push nativo e avisos internos são canais distintos | Avisar fora e dentro da aplicação sem criar outro contato | Aceite do provedor não comprova entrega, exibição ou leitura |

A abordagem previsível para esta escala mantém funções puras para índices e seleção, um controlador de interação, um estado explícito de recuperação e transporte cancelável. Paginação no servidor, autenticação, persistência e processamento distribuído são evoluções de produção, não promessas desta revisão.

## Refatoração com antes e depois

### Buscar o contato de cada aviso

Antes, a renderização percorria a coleção inteira para cada aviso:

```tsx
const row = (notice: ArrivalNotice) => {
  const contact = contacts.find(item => item.id === notice.contactId);
  // renderização do aviso
};
```

Depois, o índice é construído quando a coleção muda e reutilizado pelos avisos:

```tsx
const contactsById = useMemo(
  () => new Map(contacts.map(contact => [contact.id, contact])),
  [contacts],
);
const row = (notice: ArrivalNotice) => {
  const contact = contactsById.get(notice.contactId);
  // renderização do aviso
};
```

Com n contatos e m avisos, o custo passa de O(n × m), no pior caso, para O(n + m), considerando acesso médio constante ao Map. O índice acrescenta O(n) referências em memória. Não representa uma aceleração garantida de toda a interface: precisa ser distinguido das medições de navegador.

### Achar a próxima pendência após confirmar

Antes, filtrar e ordenar era usado para escolher um único registro:

```ts
const next = latest.current
  .filter(c => c.status === "pending" && c.id !== id)
  .sort((a, b) => a.createdAt.localeCompare(b.createdAt))[0];
```

Depois, uma passagem mantém apenas a pendência mais antiga:

```ts
export function oldestPending(contacts: Contact[], excluding: string) {
  let oldest: Contact | undefined;
  for (const contact of contacts) {
    if (contact.id !== excluding && contact.status === "pending" &&
        (!oldest || contact.createdAt < oldest.createdAt)) {
      oldest = contact;
    }
  }
  return oldest;
}
```

A escolha passa de O(n log n), com uma coleção temporária O(n), para O(n) e memória auxiliar O(1). A ordenação completa continua onde é necessária para apresentar as listas.

### Cancelar a consulta também no transporte

Antes, o cache cancelava a consulta, mas o trabalho HTTP seguia sem receber seu sinal:

```ts
queryFn: async () => {
  const contacts = await service.list();
  return contacts;
}
```

Depois, o contrato aceita a opção sem obrigar consumidores existentes a mudar:

```ts
interface ContactService {
  list(options?: { signal?: AbortSignal }): Promise<Contact[]>;
}
queryFn: async ({ signal }) => {
  const contacts = await service.list({ signal });
  return contacts;
}
```

O transporte combina esse cancelamento com o prazo de dez segundos e libera timer/listener ao terminar. Abortamento intencional não vira aviso de falha. Mutações não ganham repetição automática.

### Separar responsabilidades e estados

Antes, Workspace reunia saudação, seleção, ordenações, timers, movimento da hero e composição. Agora, a composição usa um índice puro de conversas, um controlador de seleção/confirmação, um hook de rolagem com referências ao próprio DOM e um cabeçalho. Os tempos dos gestos e do sucesso foram preservados.

Antes, conexão e erro da consulta criavam avisos independentes; a área vazia podia dizer “tudo em dia” sem atualização confiável. Agora, uma função classifica o estado e um hook aplica a tolerância de cinco segundos. Aviso e ilustração derivam desse mesmo estado.

### SOLID aplicado ao recorte

- Responsabilidade única: composição, seleção, leitura, feedback e apresentação têm responsabilidades separadas.
- Aberto/fechado: novos estados e adaptadores entram por contratos tipados; não exigem regras de transporte dentro dos controles visuais.
- Substituição: os adaptadores HTTP e local continuam cumprindo ContactService; cancelamento é opcional e as chamadas anteriores permanecem válidas.
- Segregação: recuperação de leitura é opt-in do Entregador; não altera a política de retry da Loja e do Admin.
- Inversão de dependência: Data consulta a interface de domínio; UI compartilhada recebe dados e callbacks. Nenhum framework extra de injeção foi adicionado.

Não foram criadas classes ou interfaces sem consumidor para cumprir uma sigla. Os ganhos verificáveis são a separação de responsabilidades, os testes de comportamento e a remoção de buscas e estilos redundantes.

## Estados de conexão e recuperação

| Situação | Resposta da interface |
| --- | --- |
| Primeira leitura pendente | Skeleton; depois de cinco segundos, texto discreto explicando a espera |
| Falha transitória de leitura | Até duas tentativas adicionais, com intervalos de 1 e 3 segundos |
| Conversas existentes e interrupção inferior a cinco segundos | Preservar dados, seleção e rolagem, sem piscar outro estado |
| Interrupção persistente com conversa selecionada | Um aviso sóbrio, sem substituir o contato |
| Área vazia e leitura sem atualização confiável | Celular reconectando no lugar de “tudo em dia”; histórico disponível permanece |
| Primeira carga esgotou tentativas | Ilustração, explicação e Tentar novamente |
| Rede indisponível | Pausar leituras; retomá-las quando a rede voltar |
| Leitura falhou e SSE não produz outro evento | Nova consulta a cada 15 segundos enquanto houver erro, sem polling contínuo no estado saudável |
| Operação mudou | Descartar snapshot anterior, revalidar alvos de push e consultar a operação atual |
| Operação expirou | Mensagem própria; não confirmar registros da operação encerrada |
| Falha ao abrir um aviso antigo | Explicação específica; não tratar como oscilação nem confirmar automaticamente |
| Resposta de confirmação perdida | Reconsultar antes de liberar a tentativa; só o estado do servidor comprova confirmação |
| Imagem não carregou | Texto e ação continuam disponíveis |

O retângulo claro foi reproduzido no navegador: um componente compartilhado combinava fundo quase branco com texto quase branco no tema do Entregador. A caixa vermelha vinha de outra condição de erro. Ambos foram substituídos no app por feedback coerente com a superfície escura.

A nova ilustração usa o capacete como referência de materiais, traços e paleta, sem substituir o estado vazio saudável. O PNG canônico foi preservado; o WebP de produção tem aproximadamente 30 KB, transparência e dimensão reservada. Geração e inspeção não equivalem a nova aprovação visual de Gabriel.

## Performance e complexidade

### O que já estava correto

O histórico já era virtualizado e o carrossel já limitava os cards montados em repouso. A formatação de Brasília já reutilizava instâncias de Intl.DateTimeFormat. Essas escolhas foram preservadas; não são apresentadas como ganhos criados nesta rodada.

### Trabalho reduzido

| Operação | Antes | Depois | Memória e limite |
| --- | --- | --- | --- |
| Contato de cada aviso | O(n × m) | O(n + m), com Map médio O(1) | Índice extra O(n) |
| Próxima pendência | O(n log n) | O(n) | Auxiliar de O(n) para O(1) |
| Ordenar listas visíveis | O(n log n) | O(n log n), por mudança do snapshot | Memoização não elimina o custo da primeira ordenação |
| Percorrer slides durante gesto | O(n) por render, embora só poucos virassem DOM | O(1) para janela de quatro e eventual card em transição | Índice de identidades O(n), reconstruído quando slides mudam |
| Notificações lidas recolhidas | Linhas construídas mesmo recolhidas | Construídas ao expandir | O(m) ao abrir; não é paginação de notificações |
| Leitura cancelada | HTTP podia continuar até o prazo | AbortSignal chega ao fetch | Deadline e listener liberados ao terminar |
| Burst síncrono de SSE | Várias invalidações concorrentes | Uma atualização consolidada por burst síncrono | Eventos posteriores continuam revalidando |

IDs/títulos de slides e ordenações dos avisos agora dependem de suas coleções, não de cada frame de movimento. Controles de demonstração e pintura de paisagens genéricas entram por importação diferida; o fluxo integrado não precisa carregá-los por antecipação. A imagem vazia não recebe mais preload de alta prioridade em toda abertura.

### Medição reproduzível

Usar o runner courier-performance com três contextos novos por volume: 20, 200 e 2.000 conversas, três pendências e o restante confirmado. Chrome com sandbox, viewport 390×844, CPU simulada em 4× e API local controlada. Medir abertura, heap após coleta de lixo, DOM, cards e requisições. O tempo inclui automação; três amostras não sustentam percentis altos nem garantia em aparelho físico.

A linha de base mantém quatro cards e cerca de seis linhas de histórico nos três volumes. Medianas de abertura: 1.823 ms, 1.691 ms e 3.009 ms. Medianas de heap: aproximadamente 6,55 MB, 6,67 MB e 7,52 MB. São bytes de heap JavaScript observados, não memória total do navegador.

Comparação com o mesmo método, três amostras por volume:

| Conversas | Abertura antes / depois | Heap antes / depois | Cards / linhas de histórico depois |
| --- | --- | --- | --- |
| 20 | 1.823 / 1.733 ms | 6,55 / 6,56 MB | 4 / 6 |
| 200 | 1.691 / 1.711 ms | 6,67 / 6,72 MB | 4 / 6 |
| 2.000 | 3.009 / 2.044 ms | 7,52 / 7,57 MB | 4 / 6 |

As leituras observadas permaneceram em duas por abertura. Houve melhora no maior conjunto, variação pequena e não uniforme nos menores e um pequeno custo adicional de heap pelos índices. Não há redução geral de memória nem prova de melhora causal em aparelhos. O JS inicial passou de aproximadamente 818,35 para 814,57 kB e o CSS de 136,43 para 130,27 kB; chunks opcionais continuam existindo e seu download depende do fluxo. Uma redução de bundle ou aprovação de testes não é apresentada como prova isolada de experiência melhor.

### Medição do gesto

Três execuções adicionais com 2.000 conversas, CPU 4×, movimento normal e trinta movimentos de mouse automatizados coletaram intervalos de requestAnimationFrame e tempo de tarefas do renderer. A mediana do tempo de tarefas durante o gesto foi de 1.179 para 965 ms. A mediana dos intervalos por execução variou de 16,7 a 49,9 ms; os resultados de frames não mostram melhora uniforme. O protocolo da automação e o host compartilhado participam dessa observação: ela não comprova FPS melhor nem substitui inspeção e teste no aparelho.

Os relatórios contêm as amostras completas. A coleta de algumas execuções terminou com código 143 no encerramento do processo, depois de salvar todas as amostras e errors vazio; isso é registrado como limitação do runner, sem transformar encerramento interrompido em teste aprovado.

### Cache, memória e próxima escala

Cache de consulta é temporário em RAM e separado por runtime; o conjunto do entregador e índices são derivados do snapshot. Mudança de operação descarta o conjunto anterior. Não foram adicionadas conversas persistidas no aparelho, cache offline de API ou fila de confirmação.

Assets com hash podem ser reutilizados pelo navegador/CDN. Manifest e worker continuam atualizáveis; o worker não responde consultas de contatos com dados antigos. Requisições de API continuam no-store. A utilidade do cache de dados é preservar leitura durante revalidação, não declarar conectividade ou sucesso inexistentes.

Snapshot, índices, histórico e eventos continuam crescendo em O(n + e). Virtualização limita DOM, não a transferência nem todo o heap. Para dados maiores e uso real, a próxima etapa é paginação no servidor, revisão de retenção, persistência e identidade. Esses itens ficam fora do fechamento demonstrativo.

## Verificação e critérios de encerramento

Testar tipos, lint, fronteiras, domínio, Data, Transport, UI e consumidores afetados. Os testes de navegador cobrem leitura lenta, tentativas, interrupção curta e persistente, recuperação sem recarregar, preservação de seleção/histórico, imagem quebrada, teclado, redução de movimento e regressão do carrossel.

Vinte ciclos de selecionar e desselecionar histórico mantiveram a contagem observada do DOM em 371 elementos. Isso demonstra estabilidade desse cenário, não ausência universal de vazamentos. A comparação de heap usa coleta de lixo controlada e seus limites são registrados no relatório.

A ilustração e os estados de erro foram inspecionados no navegador. Cada recibo de publicação deve identificar origem, revisão, hashes do artefato e destino, sem expor convites, credenciais ou endpoints privados de push. A API existente não deve ser reiniciada para atualizar o frontend.

### Android e iPhone: validação física obrigatória

1. Abrir o Entregador por HTTPS no navegador compatível e instalar pela ação do drawer; no iPhone, seguir Compartilhar e Adicionar à Tela de Início.
2. Abrir pelo ícone instalado e permitir notificações no toque solicitado.
3. Bloquear a tela e criar um pedido único pela Loja, anotando referência, aparelho, sistema, navegador e horário.
4. Conferir chegada do aviso, tocar e verificar que abre a conversa correta sem confirmar.
5. Ligar se necessário e confirmar explicitamente; conferir horário e histórico na mesma operação.
6. Repetir com recusa/permissão alterada e interrupção de rede; conferir recuperação e ausência de confirmação automática.

Situação atual: instalação e permissão no Android confirmadas por Gabriel; o teste ANDROID-01 com tela bloqueada aguarda resultado. Modelo/versões não foram informados. iPhone indisponível nesta rodada e ainda pendente. Resultados de eventos simulados, testes do worker e aceite do provedor não substituem essa etapa. Nenhuma taxa de entrega ou benefício com usuários é afirmada sem evidência.

## Fontes e continuidade

A revisão parte do Entregador em 54aaacaa e do artefato publicado b55ad690. O código das versões anteriores é preservado no Git; as capturas históricas da evolução não são reescritas para parecerem atuais.

A Central atual foi recuperada a partir de c77e9b3 e da evolução pendente no checkout principal, copiada para uma frente isolada sem alterar os arquivos de origem. A manifestação de origem conserva os hashes desses arquivos. A atualização concorrente a13446ff, com rotas de backlog e ajustes de enquadramento da marca, foi incorporada antes da publicação para preservar a Central atual. A implementação refatorada está em 1abc97b. O conteúdo desta página é renderizado da mesma fonte versionada, sem manter uma segunda explicação manual no componente.

Leituras relacionadas: regras canônicas do produto, arquitetura de Web Push, evolução do Entregador, entrega atual e relatórios de validação. A documentação separa implementação, automação, inspeção visual e validação física pendente.
