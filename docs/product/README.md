# Produto · Chama

A loja pede retorno sem conhecer o telefone pessoal do entregador. O entregador recebe mensagem e telefone de retorno e registra o resultado do retorno. O Admin acompanha os registros. **Atendimento significa conversa confirmada, não entrega concluída.**

## Entrega atual

- **Loja:** web responsiva, revisão antes do envio, acompanhamento da pendência, contato editável, histórico com busca, filtros e paginação e contestação em até 24 horas.
- **Entregador:** experiência para celular com contato em destaque, discador e deslize direto para informar retorno, com decisão final pela Loja. No desafio, o aviso é interno e simulado; a evolução pública acrescentou PWA e Web Push real opcional, fora do escopo original.
- **Admin:** dashboard, listagem e detalhe de contatos, filtros, consultas de participantes e configurações de pausa por loja e tempo de atenção.
- **Central e Marca:** documentação, decisões, fichas técnicas, componentes e identidade visual.

## Regras e limites

[regras.md na raiz](../../regras.md) é a fonte canônica vigente. O [histórico](historico-decisoes.md) preserva propostas e revisões; os [critérios de aceite](criterios-aceite.md) mantêm a rastreabilidade do desafio.

A demonstração pública compartilha contatos e configurações entre pessoas e dispositivos por API HTTP/SSE em memória. Não há banco ou autenticação de produção. A publicação inclui envio real opcional de Web Push e não representa um ambiente de notificações exclusivamente simuladas. O recorte original deve ser avaliado no mock integrado deste checkout, sem provedor externo. Validação física completa do push e pesquisa com usuários permanecem pendentes.

O checkout principal e os componentes publicados têm revisões diferentes. Consulte a [arquitetura atual](https://chama-central.vercel.app/engineering/architecture), as [fontes por componente](https://chama-central.vercel.app/engineering/architecture) e o [README](../../README.md) antes de executar ou comparar versões.

## B11 revisado · retorno e decisão da Loja

O [briefing vigente](briefing-finalizacao-contato.md) define o deslize direto no Entregador e a decisão final pela Loja. Finalizar aceita descrição opcional; reabrir e dispensar exigem descrição. Sem decisão em 24 horas do retorno, encerra automaticamente como Loja não confirmou. Qualquer encerramento pode reabrir em até 24 horas inclusivas, com identidade e histórico preservados.

A [versão anterior](briefing-finalizacao-contato-v2-historico.md), de sete resultados, foi rejeitada por Gabriel e permanece histórica. A [ficha na Central](https://chama-central.vercel.app/product/backlog/registro-retorno-contestacao) e as [evidências da revisão](../evidence/chama-confirmacao-loja/README.md) registram a situação da implementação e publicação. Documentação P; implementação G, sem estimativa de horas ou orçamento. B05 integra a reabertura; B09 é antecedente da decisão atual.

## Evoluções

Auxílio do Admin, chat com IA, perfis e temas continuam oportunidades do [backlog](https://chama-central.vercel.app/product/backlog), sem prazo de implementação. B11 registra a entrega revisada, separada dessas frentes futuras.


## Notificações do Entregador

O [guia de notificações](notificacoes-entregador.md) descreve aviso interno, SSE e Web Push publicado, suas condições e o roteiro físico compartilhado entre H01, H02 e V02. A instalação e a permissão no Android foram relatadas; recebimento bloqueado no Android e ciclo no iPhone continuam pendentes.
