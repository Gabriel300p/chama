# Produto · Chama

A loja pede retorno sem conhecer o telefone pessoal do entregador. O entregador recebe mensagem e telefone de retorno e registra o resultado do retorno. O Admin acompanha os registros. **Atendimento significa conversa confirmada, não entrega concluída.**

## Entrega atual

- **Loja:** web responsiva, revisão antes do envio, acompanhamento da pendência, contato editável, histórico com busca, filtros e paginação e contestação em até 24 horas.
- **Entregador:** experiência para celular com contato em destaque, discador e registro de sete resultados, com estados Pendente, Atendido e Dispensado. No desafio, o aviso é interno e simulado; a evolução pública acrescentou PWA e Web Push real opcional, fora do escopo original.
- **Admin:** dashboard, listagem e detalhe de contatos, filtros, consultas de participantes e configurações de pausa por loja e tempo de atenção.
- **Central e Marca:** documentação, decisões, fichas técnicas, componentes e identidade visual.

## Regras e limites

[regras.md na raiz](../../regras.md) é a fonte canônica vigente. O [histórico](historico-decisoes.md) preserva propostas e revisões; os [critérios de aceite](criterios-aceite.md) mantêm a rastreabilidade do desafio.

A demonstração pública compartilha contatos e configurações entre pessoas e dispositivos por API HTTP/SSE em memória. Não há banco ou autenticação de produção. A publicação inclui envio real opcional de Web Push e não representa um ambiente de notificações exclusivamente simuladas. O recorte original deve ser avaliado no mock integrado deste checkout, sem provedor externo. Validação física completa do push e pesquisa com usuários permanecem pendentes.

O checkout principal e os componentes publicados têm revisões diferentes. Consulte a [arquitetura atual](https://chama-central.vercel.app/engineering/architecture), as [fontes por componente](https://chama-central.vercel.app/engineering/architecture) e o [README](../../README.md) antes de executar ou comparar versões.

## Evoluções

Auxílio do Admin, chat com IA, perfis e temas continuam como propostas de [backlog na Central](https://chama-central.vercel.app/product/backlog), sem prazo de implementação. O aceite bilateral B09 permanece como alternativa histórica, fora da fase B11.


## Evolução publicada · B11

O [briefing de registro de retorno e contestação](briefing-finalizacao-contato.md) reúne o alinhamento de 17/11/2026: drawer com sete resultados, comentários, dispensa separada de atendimento, contestação pela Loja em até 24 horas e acompanhamento pelo Admin. **Implementado e publicado nos três apps em 17/11/2026.** O [registro da entrega](../evidence/chama-retornos/README.md) reúne validação e publicação. A compreensão com usuários segue em V01. B05 foi entregue nessa fase; B09 permanece como alternativa histórica, sem aceite bilateral obrigatório.

## Notificações do Entregador

O [guia de notificações](notificacoes-entregador.md) descreve aviso interno, SSE e Web Push publicado, suas condições e o roteiro físico compartilhado entre H01, H02 e V02. A instalação e a permissão no Android foram relatadas; recebimento bloqueado no Android e ciclo no iPhone continuam pendentes.
