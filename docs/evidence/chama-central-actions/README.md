# Central · ações e aberturas · 17/11/2026

Pedido de Gabriel: retirar a ação “Como o Chama ganhou forma” da home; retirar o atalho “Como funcionam as notificações e o Web Push” da Entrega; substituir os três cards de acesso por uma seta laranja no topo direito de cada resumo de app; colocar Visão geral primeiro em Marca; começar a Visão do sistema em “Explore o sistema”; trocar o creme de “Uma família, diferentes papéis.” (“esse creme está horrivel”). Esse feedback cromático se aplica a esse painel, sem estabelecer uma preferência global.

## Referências e contribuição

As páginas publicadas foram inspecionadas antes da edição: [Entrega](before-delivery.png), [Visão do sistema](before-system.png) e [família de ícones](before-icons.png). Foram mantidas a grade, a tipografia e as superfícies neutras existentes. O verde da identidade já usado na abertura de Marca orientou o novo fundo do painel de ícones, com conteúdo branco e divisórias discretas. As setas usam o laranja da marca e mantêm área de interação de 44 × 44 px, nome acessível e aviso de nova aba.

## Resultado verificado

- Home sem o atalho solicitado; os três resumos de apps concentram os acessos.
- Marca começa por Visão geral na navegação.
- Visão do sistema começa pelo H1 “Explore o sistema”, preservando os cinco capítulos e suas rotas.
- Painel de seis ícones em verde `#164D49` e branco, nos dois temas.
- A seção de notificações implementadas permanece na Entrega.

[Entrega desktop](delivery-desktop.png) · [Entrega celular](delivery-mobile.png) · [Sistema desktop](system-desktop.png) · [Sistema celular](system-mobile.png) · [Ícones](icons-dark.png).

Validação local: 32 testes existentes, lint, tipos, build, limites de pacotes, inventário técnico e auditoria de repositório aprovados. Navegador com 1440 e 390 px, temas claro e escuro: ações acessíveis, foco, dimensões, cor calculada, ordem do menu, remoções, cinco capítulos e ausência de transbordamento horizontal ou erros de página. As capturas demonstram a implementação; não substituem a aprovação estética de Gabriel.

A publicação e sua conferência no endereço público são registradas no recibo de entrega após a promoção.

## Publicação conferida

[Central pública](https://chama-central.vercel.app) promovida com a revisão `b9b78438fcf61d31d3b587e0736710f5a9778143`, fonte limpa. Os 674 arquivos estáticos enviados foram comparados com o ambiente de publicação; os 222 arquivos dos quatro apps incorporados foram preservados da versão que já estava publicada. Release e HTML foram conferidos sem autenticação no endereço canônico.

A validação de navegador foi repetida no endereço público nas quatro combinações de tela e tema, incluindo a abertura real dos três destinos em novas abas. [Recibo](publication.json) e [captura pública da Entrega](public-delivery.png).
