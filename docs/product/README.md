# Chama · contexto aprovado

## Platform
Web. Loja e admin desktop responsivos; entregador orientado ao celular.

## Público e tarefa
Pessoas não técnicas. A loja pede retorno sem expor o celular pessoal do entregador. O entregador lê o contexto, liga e confirma que conversou. O admin acompanha os registros. Atendimento significa conversa realizada, não entrega concluída.

## Stack
Nx, npm workspaces, React, TanStack Router/Query, shadcn/Radix; arquitetura e componentes reaproveitados da B-Boss.

## Decisões confirmadas nesta conversa
Loja com formulário curto, resumo editável de telefone/nome, só pendências na entrada e histórico separado. Entregador com contato destacado e painel inferior sempre parcialmente visível; gesto e botão; cenário prioritário de 1–3 pendências. Admin com dashboard completo e página de listagem com métricas próprias; períodos Hoje/7/30 dias.

## Direção aprovada
Solicitante (16/11/2026): app atual da loja com top bar, tema escuro, brand kit 2.1, laranja predominante, teal de apoio e glow localizado. Formulário maior à esquerda; todas as pendências à direita, recentes primeiro; com zero pendências, passo a passo recuperado da primeira versão. Histórico e interações existentes preservados. Entregador e admin mantêm a direção clara anterior em Manrope, grafite e coral. Implementação autorizada pelo usuário após plano aprovado.

## Limites e evidência
Acesso normal integrado por HTTP/SSE em memória, com sessões por visitante no portfólio público. Configurações do Admin controlam pausa por loja e destaque por tempo de espera; cenários explícitos permanecem locais. Sem autenticação de produção, notificações externas ou pesquisa com usuários. Marca final aplicada à Loja e ao Admin; Entregador preserva a direção anterior. [Publicação e limites](../architecture/public-portfolio.md).

## Integração compartilhada — 16/11/2026

Acesso normal dos três apps integrado por API HTTP e SSE em memória. Dados fictícios compartilhados, sem banco ou notificações externas; cenários explícitos continuam locais e isolados. [Contrato e operação](../architecture/shared-service.md).


## Próxima fase documentada · B11

O [briefing de registro de retorno e contestação](briefing-finalizacao-contato.md) reúne o alinhamento de 17/11/2026: drawer com sete resultados, comentários, dispensa separada de atendimento, contestação pela Loja em até 24 horas e acompanhamento pelo Admin. **Briefing definido · implementação pendente.** Documentação de porte P e implementação futura de porte G, sem prazo estimado. B05 é detalhado nessa fase; B09 permanece como alternativa histórica, sem aceite bilateral obrigatório.
