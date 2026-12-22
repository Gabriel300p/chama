> **Projeto mantido apenas no remoto.** As instalacoes na Pure Pandora foram retiradas em22/12/2026. Consulte [REMOTE_ONLY.md](REMOTE_ONLY.md) e a release de preservacao para historico, entregas e recuperacao.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="packages/assets/src/logos/chama-horizontal-reverso.svg">
    <img src="packages/assets/src/logos/chama-horizontal-colorido.svg" alt="Chama" width="260">
  </picture>
</p>

<h1 align="center">O pedido vira conversa.</h1>

<p align="center">A loja pede retorno. O entregador recebe o contexto e registra o resultado.<br>A operação acompanha o mesmo contato, sem expor o telefone pessoal do entregador à loja.</p>

<p align="center">
  <a href="https://chama-central.vercel.app"><strong>Explorar o produto ↗</strong></a>
  · <a href="https://chama-central.vercel.app/design/creative-process">Conhecer o processo</a>
  · <a href="regras.md">Ler as decisões</a>
</p>

[![Chama: as experiências da Loja, do Entregador e do Admin sobre fundo teal da marca.](docs/presentation/chama-produto.png)](https://chama-central.vercel.app)

Projeto de **Gabriel Andrade** para o desafio de Engenharia de Produto da **WeFit**. Três experiências conectadas, com marca, implementação funcional e decisões documentadas no mesmo projeto.

## Três visões do mesmo contato

| Para quem está na loja | Para quem está na rua | Para quem acompanha a operação |
| --- | --- | --- |
| Solicitar retorno, acompanhar o contato e contestar encerramentos. | Encontrar o contexto, retornar e registrar o resultado. | Consultar resultados e reaberturas e configurar a operação. |
| **[Abrir Loja ↗](https://chama-loja.vercel.app)** | **[Abrir Entregador ↗](https://chama-entregador.vercel.app)** | **[Abrir Admin ↗](https://chama-admin.vercel.app)** |

## As escolhas também fazem parte da entrega

A [Central do Produto](https://chama-central.vercel.app) reúne as jornadas, as decisões e o raciocínio por trás das telas. O [processo criativo](https://chama-central.vercel.app/design/creative-process) mostra a evolução; o [design system](https://chama-central.vercel.app/foundations) apresenta a linguagem das interfaces; a [Marca](https://chama-marca-jade.vercel.app) reúne identidade e aplicações.

O [regras.md](regras.md) registra as hipóteses, as escolhas para as quatro pendências do desafio e os pontos que precisam de alinhamento com Produto.

Em B11 revisado, o Entregador confirma a conversa pelo deslize direto. A Loja finaliza ou reabre; sem decisão em 24 horas, o sistema encerra como Loja não confirmou. A Loja também pode dispensar antes do retorno. O histórico é preservado. [Decisões e validação](docs/product/briefing-finalizacao-contato.md).

<a id="executar-localmente"></a>

<details>
<summary><strong>Executar localmente</strong></summary>

Use Node.js 22.12+ e npm:

```sh
npm ci
npm run dev
```

Loja em `localhost:4320`, Entregador em `localhost:4321`, Admin em `localhost:4322` e API em `127.0.0.1:4330`.

```sh
npm run dev:docs   # Central: localhost:4323
npm run dev:marca  # Marca: localhost:4324
```

Os avisos internos funcionam sem credenciais. Web Push real é opcional e exige configuração externa na API.

</details>

<details>
<summary><strong>Código e verificação</strong></summary>

Monorepo com React, TypeScript, Tailwind e Nx. `apps` contém as experiências; `packages`, o código compartilhado; `docs`, as decisões e evidências.

```sh
npm run typecheck
npm run lint
npm test
npm run check:boundaries
npm run check:repository
npm run build
```

[Arquitetura](docs/architecture/README.md) · [Avaliação e limitações](docs/entrega-final/README.md) · [Convenções](AGENTS.md)

</details>

**Demonstração funcional com dados fictícios.** A operação pública é compartilhada e usa memória, sem banco durável ou autenticação de produção. Use apenas dados de exemplo; limpar/restaurar afeta a operação inteira.

[Documentação](docs/README.md) · [Decisões](regras.md) · [Próximas etapas](docs/entrega-chama/backlog-produto.md)
