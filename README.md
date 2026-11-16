# Chama

Solicitações de retorno entre lojas e entregadores. Monorepo Nx com cinco aplicações web independentes, UI compartilhada e uma API demonstrativa em memória.

## Começar

Node.js 22.12+ e npm:

```sh
npm ci
npm run dev
# Só o solicitante (com `npm run dev:api` em outro terminal):
npm run dev:loja
```

| App | Desenvolvimento | Preview após build |
| --- | --- | --- |
| Loja / solicitante | http://localhost:4320 | http://localhost:4420 |
| Entregador | http://localhost:4321 | http://localhost:4421 |
| Administração | http://localhost:4322 | http://localhost:4422 |
| Marca / case | `npm run dev:marca` · http://localhost:4324 | `npm run preview:marca` · http://localhost:4424 |
| Central de produto | `npm run dev:docs` · http://localhost:4323 | `npm run preview:docs` · http://localhost:4423 |

`npm run build` verifica a API e gera os cinco apps web. `npm run dev` e `npm run preview` iniciam a API em `127.0.0.1:4330` junto dos três apps de produto. Cada app encaminha `/api` para esse único processo.

## Estrutura

- `apps`: entradas, rotas, providers e funcionalidades de cada experiência.
- `packages/ui`: primitivas, formulários e composições acessíveis.
- `packages/data`: React Query sobre a interface de serviço do domínio.
- `packages/domain`: contratos, validação e cálculos, sem React.
- `packages/mock`: regras e fixtures do serviço em memória, sem React.
- `packages/transport`: cliente HTTP/SSE e schemas do protocolo.
- `packages/demo`: cenários locais isolados de revisão.
- `apps/api`: sessão compartilhada, operações HTTP e avisos SSE.
- `packages/assets`: fonte canônica dos vetores aprovados, fontes e tokens.
- `packages/config`: configurações compartilhadas e portas.
- `docs`: produto, arquitetura, direção visual, marca, entregas e evidências.
- `tools`: verificações, conversores de documentação e geração das distribuições de marca.

## Verificar

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run check:boundaries
# Com os servidores de desenvolvimento ativos:
npm run test:loja:e2e
npm run test:e2e
# Integração real entre os três apps (reinicia os dados fictícios):
npm run test:integration:e2e
```

Os testes de navegador usam Chrome com sandbox ativo. Execute-os sob usuário sem privilégios; `CHAMA_CHROME` aceita um launcher equivalente. `CHAMA_QA_PORT_OFFSET=100` usa previews. O teste do solicitante aceita `CHAMA_REQUESTER_ORIGIN` para verificar um endereço específico.

## Experimentar

Na loja, preencha referência e mensagem, confira o contato e peça retorno. Nome e telefone editados são mantidos nesta sessão por loja; o envio limpa apenas o pedido. Todas as pendências aparecem com as recentes primeiro. O histórico preserva o rascunho ao navegar e oferece busca, filtro e paginação. Uma referência repetida exige confirmação antes de novo envio.

O acesso normal usa a sessão compartilhada: criar na loja e confirmar no entregador atualiza os três apps por SSE. Recarregar preserva registros enquanto o processo estiver rodando; rascunhos e contato editado continuam locais à sessão da loja. `?participant=central` seleciona a segunda dupla fictícia. Não há banco, autenticação ou envio de notificações externas.

No `/__demo` do admin, “Limpar demonstração” e “Restaurar exemplos” exigem confirmação e afetam todos os apps conectados. Reiniciar a API restaura os exemplos. URLs explícitas com `?scenario=normal|empty|loading|error|incoming|long` selecionam cenários locais isolados; não alteram o servidor e recarregar os restaura. Uma falha de conexão nunca aciona um mock local automaticamente.

[Contrato, configuração e preview HTTPS privado](docs/architecture/shared-service.md).

## Documentação

- [Mapa da documentação](docs/README.md)
- [Produto](docs/product/README.md) e [regras canônicas](docs/product/rules.md)
- [Arquitetura e referência B-Boss](docs/architecture/README.md)
- [Direção visual](docs/design/README.md)
- [Marca e entregáveis](docs/brand/README.md)
- [Recuperar versões anteriores](docs/architecture/legacy-recovery.md)
- [Instruções de desenvolvimento](AGENTS.md)

A B-Boss é referência de organização e composição, não dependência do build. Os estudos históricos não representam funcionalidades implementadas. Nenhum teste com usuários reais foi realizado.

A landing de marca permanece em [apps/marca](apps/marca/README.md), com sua composição aprovada e publicação própria. A reorganização adapta os caminhos sem redesenhar esse app.

## Marca e design system na Central

A Central reúne a identidade aprovada, fundamentos, style guide claro/escuro e os 24 componentes e composições da biblioteca, com tema opcional pronto para adoção futura. [Contrato e validação](docs/entrega-chama/central-wefit.md). Os apps de produto preservam suas revisões atuais.


A Central também oferece uma [trilha de apresentação para a WeFit](https://pure-pandora.tail323ebb.ts.net:14443/apresentacao), com seis etapas, telas reais e aprofundamento no processo com IA. [Recorte e validação](docs/entrega-chama/central-wefit.md). A publicação pública usa o build de portfólio descrito em [public-portfolio.md](docs/architecture/public-portfolio.md).

## Portfólio público

Central e apresentação em `https://chama-portfolio.vercel.app`, com os apps em `/loja/`, `/entregador/` e `/admin/`. Todas as pessoas e dispositivos compartilham uma única operação fictícia. O Entregador pode ser instalado como PWA no Android e no iPhone e precisa de conexão. Reiniciar pelo Admin afeta todos, com confirmação explícita. A API continua em memória na VPS existente, por HTTPS. [Arquitetura, execução e limites](docs/architecture/public-portfolio.md).


As frentes públicas também têm endereços próprios: [Loja](https://chama-loja.vercel.app), [Entregador](https://chama-entregador.vercel.app), [Admin](https://chama-admin.vercel.app) e [Marca](https://chama-marca-jade.vercel.app). Todos os apps usam a mesma operação fictícia em memória. O Entregador usa a interface escura com carrossel e notificações internas, agora integrada à API. `npm run build:front -- loja|entregador|admin|marca` gera um build com base na raiz; configs em `ops/fronts`.
