# Arquitetura de informação

**Entrega 02 · v0.3 · para revisão de Gabriel.**

## Revisão vigente · v0.3

Gabriel rejeitou Brasa e Sinal e pediu para adiar as telas. A loja é **web desktop responsiva**, o entregador é **PWA orientado ao celular** e o Admin é **web desktop responsivo**. A base de componentes será **shadcn/ui**, aproveitando os componentes já presentes no Chama e a arquitetura de referência da B-Boss. A pesquisa e os estudos rejeitados ficam como histórico; não há direção visual aprovada.

O trabalho atual concentra produto, fluxos, matrizes, contratos e referência arquitetural. O logo permanece na exploração paralela. O limite semanal do Paper mantém a sincronização visual parcial.



## Princípio de organização

Cada app começa na tarefa do seu público. A identidade fictícia é escolhida dentro do app correspondente; trocar ou sair de um deles não altera o contexto dos outros. O Admin consulta o conjunto sem assumir a identidade da loja ou do entregador.

| Experiência | Entrada e área principal | Áreas secundárias | Retorno e continuidade |
| --- | --- | --- | --- |
| Loja | Participante fictício → Solicitar contato | Acompanhamento e detalhe; contato habitual; aparência | Voltar do detalhe preserva rascunho; envio confirmado aparece no acompanhamento |
| Entregador | Participante fictício → Contato em destaque | Lista pendentes/atendidos; detalhe; apoio; aparência; instalação/conexão | Discador não troca a seleção; lista e destaque representam o mesmo registro |
| Admin | Identidade fictícia → Agora e contatos | Detalhe/linha do tempo; atividade; configurações por loja; aparência | Fechar detalhe preserva busca, filtros e posição da lista |

## O que permanece junto

Na loja, solicitar e acompanhar compartilham a página para reduzir deslocamentos. No entregador, destaque e lista convivem; o painel inferior reorganiza a visão de conjunto. No Admin, resumo e consulta compartilham a área principal, com detalhe contextual.

## Vocabulário de navegação

Preferir “Solicitar contato”, “Contatos”, “Atividade”, “Configurações”, “Contato habitual” e “Aparência”. Os descritores “Loja”, “Entregador” e “Operação” identificam o contexto. Identificadores internos, endpoints e nomes de eventos não entram como rótulos do produto.

## Localizar no Admin

Busca por referência, status, loja e entregador combinam seus resultados. Os filtros começam em “Todos”, com referência vazia. As listas de loja/entregador mostram todos os participantes do cenário; uma combinação sem vínculo produz estado sem resultado, sem alterar filtros silenciosamente. “Limpar filtros” restaura o padrão. A busca não consulta um cadastro de pedidos.

## Navegação e acessibilidade previstas

Nomear a região atual, manter ações de retorno explícitas, preservar foco ao abrir e fechar sobreposições e evitar becos sem saída. Configurações não escondem o fluxo principal. Atalhos por gesto sempre têm um controle visível equivalente. O comportamento funcional será verificado no protótipo em navegador.

[Voltar à central](https://app.notion.com/p/419e735a39f6818ab6b1f74079c5b6de)
