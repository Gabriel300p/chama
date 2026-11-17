<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="packages/assets/src/logos/chama-horizontal-branco.svg">
    <img src="packages/assets/src/logos/chama-horizontal-teal.svg" alt="Chama" width="240">
  </picture>
</h1>

<p align="center">
  <strong>Um pedido de retorno. Três visões da mesma conversa.</strong><br>
  A Loja chama, o Entregador conversa e o Admin acompanha.
</p>

<p align="center">
  <a href="https://chama-central.vercel.app"><strong>Explorar a Central do Produto ↗</strong></a>
  · <a href="https://chama-central.vercel.app/design/creative-process">Conhecer o processo criativo</a>
</p>

![Dashboard do Admin: solicitações, pendências e evolução dos contatos.](docs/evidence/chama-engineering-showcases/admin-dashboard.png)

*Captura da demonstração em 16/11/2026, com dados fictícios.*

Projeto de **Gabriel Andrade** para o desafio da **WeFit**. O Chama conecta quem precisa de retorno na loja a quem está na rua, sem expor o telefone pessoal do entregador à loja.

## Experimente

| [Loja ↗](https://chama-loja.vercel.app) | [Entregador ↗](https://chama-entregador.vercel.app) | [Admin ↗](https://chama-admin.vercel.app) |
| :--- | :--- | :--- |
| Informe pedido, mensagem e telefone; revise antes de enviar. | Leia o contexto e registre o resultado do contato. | Acompanhe contatos, indicadores, filtros e configurações. |

```mermaid
flowchart LR
  L[Loja] -->|Solicita retorno| C[Contato compartilhado]
  C -->|Referência, mensagem e telefone| E[Entregador]
  E -->|Confirma a conversa| C
  C -->|Solicitações e atendimento| A[Admin]
```

A criação e as atualizações aparecem nos três apps por HTTP/SSE. A Loja pode contestar encerramentos em até 24 horas; tentativas permanecem pendentes e dispensas são separadas de atendimentos. Abrir o discador não confirma atendimento.

> A demonstração pública compartilha a mesma operação entre pessoas e dispositivos. Use dados fictícios. Limpar ou restaurar pelo Admin afeta toda a operação conectada.

## Do produto ao processo

| Explore | Encontre |
| --- | --- |
| [Central do Produto](https://chama-central.vercel.app) | Jornadas, regras, decisões, backlog e fichas de engenharia. |
| [Processo criativo](https://chama-central.vercel.app/design/creative-process) | A história das escolhas, com comparações e registros da evolução. |
| [Design system](https://chama-central.vercel.app/foundations) | Cores, tipografia, composição, ícones e movimento. |
| [Marca](https://chama-marca-jade.vercel.app) | Identidade visual, aplicações e arquivos. |

**Disponível:** solicitação com revisão e tratamento de duplicidade; fila e histórico do Entregador; dashboard, consultas e CSV no Admin; sincronização entre apps; PWA e Web Push opcional.

**Próxima fase:** [registro de retorno e contestação — B11](docs/product/briefing-finalizacao-contato.md). O briefing está definido; esse fluxo ainda não está implementado nos apps.

## Executar localmente

Use **Node.js 22.12+** e npm.

```sh
npm ci
npm run dev
```

| Serviço | Endereço |
| --- | --- |
| Loja · Entregador · Admin | `localhost:4320` · `localhost:4321` · `localhost:4322` |
| API compartilhada | `127.0.0.1:4330` |
| Central · `npm run dev:docs` | `localhost:4323` |
| Marca · `npm run dev:marca` | `localhost:4324` |

Os avisos internos funcionam sem credenciais. Web Push real exige configuração externa da API; chaves e arquivos de ambiente ficam fora do Git. Para iniciar apenas a API, use `npm run dev:api`.

## Por dentro do código

```text
apps/       Loja · Entregador · Admin · Central · Marca · API
packages/   UI · assets · domínio · dados · transporte · mock · cenários
docs/      Decisões · fontes · documentação · evidências
tools/     Builds · verificações · exportação da marca
ops/       Modelo de operação da API
```

Os apps separam composição em `app`, comportamento em `features` e reutilização local em `shared`. Tailwind no JSX é o padrão de apresentação; packages expõem APIs explícitas e têm limites de responsabilidade verificados.

<details>
<summary><strong>Comandos de verificação</strong></summary>

```sh
npm run typecheck
npm run lint
npm test
npm run check:boundaries
npm run check:repository
npm run build
```

A [avaliação da entrega](docs/entrega-final/README.md) registra a revisão examinada, a cobertura e as limitações. Testes que criam ou limpam contatos usam uma API descartável.

</details>

## Escopo e documentação

A API guarda dados em memória, sem banco ou autenticação de produção. Reinícios podem perder registros. Falhas preservam rascunhos, mas não há envio offline. Instalação e notificações dependem do navegador e da permissão.

O desafio prevê notificações simuladas; a publicação acrescenta Web Push real opcional. As [regras](regras.md#7-recorte-de-avaliação-e-evolução-publicada) distinguem esses recortes. Não houve pesquisa com usuários nem medição de benefício operacional.

[Mapa da documentação](docs/README.md) · [Regras do produto](regras.md) · [Arquitetura](docs/architecture/README.md) · [Convenções de desenvolvimento](AGENTS.md)
