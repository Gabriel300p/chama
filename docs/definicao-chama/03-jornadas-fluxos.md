# Jornadas, navegação e user flows

**v0.1 · especificação de experiência para revisão; sem novas telas implementadas.**

## Arquitetura de informação

| App | Entrada | Áreas | Visibilidade |
| --- | --- | --- | --- |
| Loja | Escolher identidade fictícia de loja, apenas no contexto da demonstração. | Solicitar contato e acompanhar; detalhes do próprio contato; configurações de contato habitual. | Registros da loja, telefone de retorno, mensagem, estado e indicação de operação avisada. |
| Entregador | Escolher identidade fictícia de entregador. | Contato em destaque; painel inferior de pendentes/atendidos; detalhe; confirmação; pedido de apoio; informação de instalação/conexão. | Contatos da loja vinculada, sem dados de outras duplas. |
| Admin | Identidade fictícia de coordenação. | Agora e contatos; atividade; detalhe da solicitação; configurações com pausa por loja. | Conjunto do cenário, telefones distintos, eventos, apoio e ciência. |

Não existe navegação de troca de papel dentro dos apps. A seleção de participante fictício não é um cadastro. URLs finais serão definidas na engenharia; não são promessas de endpoints existentes.

## Jornada integrada

```mermaid
sequenceDiagram
    participant L as Loja
    participant M as Serviço mockado
    participant E as Entregador
    participant A as Admin
    L->>M: Solicitar contato (referência, telefone, mensagem)
    M->>M: Registrar solicitação pendente e aviso simulado
    M-->>L: Confirmar registro
    M-->>E: Disponibilizar aviso e contexto
    M-->>A: Disponibilizar contato e eventos
    E->>E: Consultar contexto e abrir discador
    Note over E: Ligação e conversa não são comprovadas pelo sistema
    opt Não conseguiu conversar
        E->>M: Solicitar apoio
        M-->>L: Operação avisada; continua pendente
        M-->>A: Destacar pedido de apoio
        A->>M: Registrar ciência
        M-->>E: Ciência registrada no acompanhamento
    end
    E->>M: Confirmar que conversou com a loja
    M->>M: Registrar atendimento e horário
    M-->>L: Exibir atendida
    M-->>A: Atualizar estado e histórico
```

## Loja — solicitar e acompanhar

```mermaid
flowchart TD
    A[Entrar na loja] --> B[Ver formulário e contatos recentes]
    B --> C{Operação disponível?}
    C -- Não --> D[Explicar pausa; preservar rascunho e acompanhamento]
    C -- Sim --> E[Referência, telefone e mensagem]
    E --> F{Preenchimento válido?}
    F -- Não --> G[Explicar erro junto ao campo; preservar dados]
    G --> E
    F -- Sim --> H{Mesma referência pendente nesta loja?}
    H -- Sim --> I[Oferecer consultar ou enviar novamente]
    I -- Consultar --> J[Abrir contato existente; preservar rascunho]
    I -- Enviar novamente --> K[Registrar no mock]
    H -- Não --> K
    K --> L{Registro confirmado?}
    L -- Não --> M[Preservar dados e permitir tentar novamente]
    L -- Sim --> N[Confirmar e mostrar aguardando retorno]
    N --> O[Oferecer salvar contato habitual: Salvar ou Agora não]
    O --> P[Acompanhar o mesmo registro]
```

**Detalhes de experiência:** um formulário curto, com nome/telefone fictícios já preenchidos e editáveis. A ação principal é “Solicitar contato”. Editar o telefone deste envio é diferente de salvar a preferência. O salvamento é oferecido na confirmação inicial sem bloquear a conclusão. Referência e mensagem continuam específicas do envio.

“Operação avisada” complementa o acompanhamento; não muda a solicitação para atendida e não promete prazo. A loja não vê o telefone pessoal do entregador.

## Entregador — reconhecer, retornar e confirmar

1. Abrir com a pendência de maior espera no destaque, mantendo lista abaixo.
2. Selecionar outro contato na lista quando desejar; expandir/recolher o painel por gesto ou botão.
3. Ler loja, referência, tempo de espera, mensagem e telefone para retorno.
4. Abrir o discador; ao voltar, preservar o contexto selecionado e atualizar o acompanhamento.
5. Se conseguiu conversar, abrir confirmação com possibilidade de cancelar; só confirmar muda o atendimento.
6. Se não conseguiu conversar, solicitar apoio operacional. A solicitação continua pendente; ciência do Admin não a encerra.

```mermaid
stateDiagram-v2
    [*] --> Pendente: Registro criado
    Pendente --> Pendente: Ler, abrir discador ou solicitar apoio
    Pendente --> Pendente: Admin toma ciência
    Pendente --> Atendida: Entregador confirma conversa
    Atendida --> [*]
```

O pedido de apoio é um sinal operacional paralelo, não um terceiro status. Repetição do pedido e retirada do destaque são decisões pendentes em Q02; não há uma regra aprovada para esses casos nesta entrega. O fluxo macro acima pode ser revisado, mas a implementação do apoio deve aguardar a definição desses detalhes.

**Lista e foco:** novo contato atualiza a lista e um aviso discreto, sem trocar o contato lido. Quando um contato selecionado é atendido, mostrar sua confirmação antes de oferecer a próxima pendência. Se não houver pendentes, informar “Nenhum contato aguardando retorno” e manter acesso aos atendidos.

## Admin — entender o agora e a sequência

Resumo compacto e lista compartilham a página. Indicadores mostram somente registros do mock: quantidade pendente, maior espera e distribuição por loja/entregador. Não criar gráficos ou números decorativos. Detalhe abre sem perder filtros; atividade mostra eventos do cenário em ordem cronológica.

```mermaid
flowchart LR
    A[Agora e lista] --> B[Filtrar e localizar contato]
    B --> C[Abrir detalhe e linha do tempo]
    C --> D{Apoio solicitado?}
    D -- Sim --> E[Registrar ciência; manter pendente]
    D -- Não --> F[Acompanhar confirmação do entregador]
    E --> F
    A --> G[Atividade da operação]
    A --> H[Configurações: pausar ou retomar loja]
    H --> I[Registrar mudança e atualizar disponibilidade da loja]
```

A linha do tempo diferencia criação, aviso simulado gerado, pedido de apoio, ciência e conversa confirmada. Não inventar leitura, entrega de push, chamada efetuada ou resolução da entrega. Pausas e retomadas aparecem na atividade administrativa, sem reescrever o contexto de contatos anteriores.

## Vocabulário mínimo de eventos do mock

São eventos de uma sessão em memória, não um histórico durável entre reinícios. Os nomes abaixo descrevem fatos de produto e não endpoints já implementados.

| Evento | O que autoriza o registro | Limite |
| --- | --- | --- |
| Solicitação criada | Operação de criação concluída no mock, com identidade, referência e horário. | Não registrar ao clicar se a criação falhar. |
| Aviso simulado gerado | Mesmo registro disponibilizado ao entregador. | Não equivale a leitura, push entregue ou ligação. |
| Apoio solicitado | Ação explícita do entregador em contato pendente. | Política de repetição depende de Q02. |
| Ciência registrada | Ação explícita do Admin sobre o pedido de apoio. | Não muda o atendimento nem comprova ajuda externa. |
| Atendimento confirmado | Declaração explícita do entregador de que conversou. | Confirmação repetida não cria outro atendimento; não comprova solução da entrega. |
| Loja pausada / retomada | Mudança de disponibilidade confirmada pelo mock. | Evento administrativo; não reescreve contatos anteriores. |
| Sessão reiniciada | Novo cenário e identificador de sessão. | Sinal de mudança de sessão; eventos da sessão anterior não são preservados como histórico operacional. |

Admin consulta o conjunto de eventos da sessão; cada participante recebe o recorte pertinente. Horário e ator devem acompanhar cada fato. Não gerar eventos de chamada, leitura ou satisfação por inferência.

## Estados transversais

| Situação | Resposta esperada |
| --- | --- |
| Início sem registros | Explicar o que aparecerá e qual é a próxima ação. |
| Tudo atendido | Informar ausência de pendências; manter acesso aos registros atendidos. |
| Filtro sem correspondência | Explicar resultado e oferecer limpar filtros; não apresentar erro de leitura como vazio. |
| Envio em andamento | Bloquear repetição acidental e informar progresso; não antecipar sucesso. |
| Sem conexão | Preservar formulário e última consulta, identificar desatualização e bloquear mutações indisponíveis. |
| Falha de operação | Manter contexto e mensagem específica; nova tentativa sem duplicação. |
| Loja pausada | Aviso, acompanhamento e rascunho preservados; novo envio bloqueado. |
| Sessão do mock reiniciada | Informar mudança de cenário e recarregar registros; preservar preferências locais pertinentes. |

Movimento respeita preferência de redução. A transição do painel inferior será avaliada no dispositivo, com foco, rolagem e teclado; o diagrama não prova esse comportamento.
