# Chama

Interface para a loja pedir retorno ao entregador e para a operação acompanhar a conversa. A versão atual usa três aplicações independentes em Nx, com componentes reaproveitados da B-Boss. A loja usa o brand kit 2.1 em tema escuro, Bricolage/Manrope, laranja e teal; entregador e admin mantêm a direção clara anterior.

Este repositório registra uma etapa de trabalho, não a submissão final do desafio. O piloto anterior permite percorrer o mesmo contato nos três perfis; a evolução Nx ainda precisa integrar os dados entre seus aplicativos.

## Executar a versão atual

Node.js 22.12+ e npm:

```sh
npm ci
npm run dev
```

| Aplicação | Desenvolvimento | Preview de produção |
| --- | --- | --- |
| Loja, web desktop responsiva | http://localhost:4320 | http://localhost:4420 |
| Entregador, interface móvel | http://localhost:4321 | http://localhost:4421 |
| Admin, web desktop responsivo | http://localhost:4322 | http://localhost:4422 |

Para o preview: `npm run build` e `npm run preview`. Os comandos são orquestrados pelo Nx; cada app possui entrada, roteador, runtime e build próprios. Não é necessário o checkout da B-Boss para executar.

## Experimentar

- **Loja:** em `/`, preencha referência e mensagem. Confira o telefone resumido e use “Alterar” se necessário. À direita ficam até três pendências; sem pendências, aparece o passo a passo do contato. “Meus contatos” abre `/contatos`, com busca, situação e paginação. Voltar ao formulário preserva o rascunho durante a navegação na mesma aba.
- **Entregador:** leia o contato em destaque. A lista inferior permanece parcialmente visível e abre por gesto ou botão. “Ligar para a loja” abre o discador; somente a confirmação explícita muda o estado da conversa.
- **Admin:** `/` apresenta indicadores, volume, distribuição por loja, pendências e atividade. `/contatos` tem filtros e indicadores próprios; `/atividade` consulta os eventos. Hoje/7/30 dias usam o fuso de São Paulo. “Hoje” começa à meia-noite local. A média usa apenas contatos confirmados com horário registrado.

`/__demo` contém controles de demonstração. Cenários reproduzíveis: `?scenario=empty`, `loading`, `error`, `incoming`, `long`; a segunda dupla usa `?participant=central`. As fixtures cobrem trinta dias. Em `incoming`, chega um contato simulado sem interromper a seleção atual.

**Limite desta entrega:** os dados são locais, independentes por aplicação e reiniciados ao recarregar. Não há backend, autenticação, envio de notificações, sincronização entre perfis, instalação PWA ou deploy. Os números do painel são calculados sobre exemplos, não dados de operação real. A marca definitiva foi aplicada à loja; apoio do admin e pausa da loja continuam fora desta revisão.

## Design System & Product Case — Foundation v0.1

A documentação é a quarta entrada React/Vite do workspace Nx, reutilizando `@chama/ui` e os tokens atuais. Inclui Product Case, inventário de marca, foundations, Button interativo, Contact Request e leitura direta de `regras.md`.

```sh
npm run dev:docs
# http://localhost:4323
# Depois de npm run build:
npm run preview:docs
# http://localhost:4423
npm run test:docs:e2e
```

O teste de navegador usa o preview (4423) por padrão; para desenvolvimento: `CHAMA_QA_PORT_OFFSET=0 npm run test:docs:e2e`. Chrome requer execução com sandbox sob usuário sem privilégios. `CHAMA_CHROME` permite um launcher equivalente; `CHAMA_DOWNLOADS_DIR` permite informar uma pasta de downloads acessível ao processo do navegador.

A central agora incorpora o essencial do Notion: case na entrada, capítulos de Produto, jornada e padrões com quatro diagramas exploráveis. A árvore lateral segue a direção Carbon; fontes, originais e PDFs ficam ligados ao conteúdo. A manutenção editorial passa ao repositório, com `regras.md` canônico. [Escopo, fontes e validação da migração](docs/entrega-chama/portal-notion.md).

Verificar a central: `npm run test:docs:portal`; repetir no escuro: `CHAMA_PORTAL_THEME=dark npm run test:docs:portal`. O roteiro usa localhost:4423 por padrão; `CHAMA_DOCS_ORIGIN` permite o endereço HTTPS de preview.

A documentação distingue a evolução Nx, ainda sem sincronização entre perfis, do piloto histórico integrado. [Entrega e evidências da Foundation](docs/entrega-chama/foundation-v01.md).

## Landing page da marca

A identidade aprovada tem app React próprio em `apps/marca`: hero com a bike, case escuro, oito aplicações, guia interativo e download do brand kit. Usa os arquivos canônicos de `brand/` e tem build independente.

```sh
npm run dev:marca       # http://localhost:4324
npm run build:marca
npm run preview:marca   # http://localhost:4424
npm run test:marca:e2e
```

[Arquitetura, execução e validação](apps/marca/README.md). A Central do Produto agora reúne a marca aprovada, fundamentos, style guide claro/escuro e os 12 componentes da biblioteca. [Contrato e validação](docs/entrega-chama/central-marca.md). Os apps de produto preservam suas revisões atuais.

## Verificar e revisar

```sh
npm run typecheck
npm run lint
npm test
npm run check:boundaries
npm run build
npm run test:e2e
```

O navegador usa as portas de desenvolvimento por padrão. Para testar o preview já iniciado: `CHAMA_QA_PORT_OFFSET=100 npm run test:e2e`. Requer Chrome local (`/usr/bin/google-chrome`); `CHAMA_CHROME` permite informar outro executável. Vídeos: `npm exec nx -- run quality:record-review` (preview por padrão). Todos os testes usam dados fictícios.

- [Revisão UI/UX: escopo, critérios e resultado](docs/entrega-chama/revisao-ui-ux.md)
- [Comparativo visual e vídeos](docs/evidence/chama-ui-review/index.html)
- [Origem dos componentes B-Boss e adaptações](packages/ui/REUSE.md)
- [Direção visual](DESIGN.md) e [contexto de produto](PRODUCT.md)
- [Estudo B — Ritmo de bairro](brand/ritmo-de-bairro/README.md) e [histórico das propostas descartadas](brand/ritmo-de-bairro/historico.md)
- [Origens das skills usadas localmente](.agents/skills/sources.json)

O piloto anterior permanece em `src`, acessível por `npm run dev:legacy` na porta 3000. Para verificá-lo: `npm exec nx -- run quality:legacy-check`. A versão intermediária em `prototypes/chama-interacao` também permanece disponível por `npm run dev:prototype`. Os documentos anteriores abaixo registram a evolução do projeto; quando descrevem um seletor de perfis, pausa da loja ou tema antigo, referem-se ao piloto, não às três aplicações atuais.

## Documentação

| Documento | Conteúdo |
| --- | --- |
| [Produto, fluxos e arquitetura — v0.3](docs/entrega-chama/README.md) | Entrega atual no Notion, materiais portáteis e situação de revisão/sincronização. |
| [Produto e fundamentos — v0.1](docs/definicao-chama/README.md) | Entrega inicial da evolução, materiais de apresentação e situação de revisão. |
| [Primeira versão](docs/primeira-versao.md) | O que funciona, arquitetura, limites e roteiro de apresentação. |
| [Regras e decisões](regras.md) | RN01–RN09 e decisões P01–P04/L01–L08, com justificativas e histórico. |
| [Requisitos](docs/requisitos.md) | Problema, objetivos, perfis e escopo original. |
| [Fluxos](docs/fluxos.md) | Jornadas e estados esperados. |
| [Critérios de aceite](docs/criterios-aceite.md) | Cenários verificáveis e rastreabilidade. |
| [Validação](docs/validacao-v1.md) | Testes executados, capturas e limitações da verificação. |
| [Design](DESIGN.md) | Direção visual, referências inspecionadas e tokens. |

Briefing: [desafio-wefit_3.pdf](https://drive.google.com/file/d/1ItUDhsEGV5JfOsER3X8_MwW1Jv9NjNKq/view), fonte da documentação inicial de 12/11/2026. O prazo/sessão de construção (L07) ainda depende de alinhamento com a pessoa recrutadora. As decisões de produto nesta versão são hipóteses documentadas para avaliação.
