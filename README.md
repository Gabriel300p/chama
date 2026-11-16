# Chama

Solicitações de retorno entre lojas e entregadores. Monorepo Nx com cinco aplicações independentes, UI compartilhada e serviço demonstrativo em memória.

## Começar

Node.js 22.12+ e npm:

```sh
npm ci
npm run dev
# Só o solicitante:
npm run dev:loja
```

| App | Desenvolvimento | Preview após build |
| --- | --- | --- |
| Loja / solicitante | http://localhost:4320 | http://localhost:4420 |
| Entregador | http://localhost:4321 | http://localhost:4421 |
| Administração | http://localhost:4322 | http://localhost:4422 |
| Marca / case | `npm run dev:marca` · http://localhost:4324 | `npm run preview:marca` · http://localhost:4424 |
| Central de produto | `npm run dev:docs` · http://localhost:4323 | `npm run preview:docs` · http://localhost:4423 |

`npm run build` gera os cinco apps. `npm run preview` abre os três apps de produto.

## Estrutura

- `apps`: entradas, rotas, providers e funcionalidades de cada experiência.
- `packages/ui`: primitivas, formulários e composições acessíveis.
- `packages/data`: React Query sobre a interface de serviço do domínio.
- `packages/domain`: contratos, validação e cálculos, sem React.
- `packages/demo`: serviço local, fixtures e compatibilidade dos runtimes demonstrativos.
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
```

Os testes de navegador usam Chrome com sandbox ativo. Execute-os sob usuário sem privilégios; `CHAMA_CHROME` aceita um launcher equivalente. `CHAMA_QA_PORT_OFFSET=100` usa previews. O teste do solicitante aceita `CHAMA_REQUESTER_ORIGIN` para verificar um endereço específico.

## Experimentar

Na loja, preencha referência e mensagem, confira o contato e peça retorno. Nome e telefone editados são mantidos nesta sessão por loja; o envio limpa apenas o pedido. Todas as pendências aparecem com as recentes primeiro. O histórico preserva o rascunho ao navegar e oferece busca, filtro e paginação. Uma referência repetida exige confirmação antes de novo envio.

Cenários de demonstração em `/__demo`: normal, vazio, carregamento, falha, chegada e texto longo. `?participant=central` seleciona a segunda loja. **Dados locais e independentes por app:** recarregar reinicia o cenário; não há autenticação, notificações reais ou sincronização operacional entre os perfis.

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

A Central reúne a identidade aprovada, fundamentos, style guide claro/escuro e os 15 componentes da biblioteca, com tema opcional pronto para adoção futura. [Contrato e validação](docs/entrega-chama/central-marca.md). Os apps de produto preservam suas revisões atuais.
