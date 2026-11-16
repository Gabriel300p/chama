<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="packages/assets/src/logos/chama-horizontal-reverso.svg">
    <img src="packages/assets/src/logos/chama-horizontal-colorido.svg" alt="Chama" width="260">
  </picture>
</p>

<h1 align="center">O pedido vira conversa.</h1>

<p align="center">A loja pede retorno. O entregador recebe o contexto e confirma que conversou.<br>A operação acompanha tudo, sem expor o telefone pessoal do entregador à loja.</p>

Projeto desenvolvido para o desafio de Engenharia de Produto da **WeFit**. Três experiências conectadas por uma API em memória, com marca, componentes e documentação no mesmo monorepo.

## Acessar a versão publicada

| Experiência | Link público |
| --- | --- |
| Loja | [chama-loja.vercel.app](https://chama-loja.vercel.app) |
| Entregador | [chama-entregador.vercel.app](https://chama-entregador.vercel.app) |
| Admin | [chama-admin.vercel.app](https://chama-admin.vercel.app) |
| Central do projeto | [chama-portfolio.vercel.app](https://chama-portfolio.vercel.app) |
| Marca | [chama-marca-jade.vercel.app](https://chama-marca-jade.vercel.app) |

## Três visões do mesmo contato

### Loja · pedir retorno

Referência livre, mensagem e telefone de quem vai atender. A loja revisa o pedido, acompanha a pendência e consulta o histórico.

![Loja em desktop: formulário de nova solicitação e contatos aguardando retorno.](docs/assets/readme/loja.png)

### Entregador · conversar e confirmar

O contato mostra a mensagem e o telefone de retorno. Depois de conversar, o entregador confirma o atendimento. Abrir o discador não confirma a conversa.

<p align="center">
  <img src="docs/assets/readme/entregador.png" alt="Entregador no celular: contato em destaque, ação de ligar, confirmação e fila de conversas pendentes." width="320">
</p>

### Admin · acompanhar a operação

Dashboard, contatos com filtros, consultas de lojas e entregadores e configurações de pausa e tempo de atenção.

![Admin em desktop: indicadores de solicitações, pendências e conversas confirmadas, com gráficos da operação.](docs/assets/readme/admin.png)

Capturas das frentes públicas em 16/11/2026. Os registros e indicadores são exemplos, não resultados de uma operação real. [Origem das capturas](docs/assets/readme/README.md).

## Experimente o fluxo

Os links abaixo mostram a evolução pública. Para avaliar o recorte original da WeFit, com notificações sempre simuladas, use o mock integrado desta branch conforme [Executar localmente](#executar-localmente). A [seção 7 das regras](regras.md#7-recorte-de-avaliação-e-evolução-publicada) explica a diferença.

1. Abra a [Loja](https://chama-loja.vercel.app) e, se já houver uma pendência selecionada, escolha **Nova solicitação**. Informe referência, mensagem e um telefone fictício com DDD; revise e envie.
2. Abra o [Entregador](https://chama-entregador.vercel.app), localize a referência e confira os dados. Para demonstrar o encerramento, confirme a conversa pela ação explícita do app.
3. Abra o [Admin](https://chama-admin.vercel.app), encontre o mesmo contato e confira a mudança de status. Os três apps recebem atualizações pelo serviço compartilhado.

A operação pública é comum a todas as pessoas e dispositivos. Use dados fictícios. Limpar ou restaurar exemplos no Admin afeta todos os participantes e exige confirmação.

## Escolhas e limites

- A referência identifica o assunto; não consulta uma base de pedidos. O entregador já está associado à loja.
- **Atendido significa conversa confirmada pelo Entregador**, sem comprovar a solução ou conclusão da entrega.
- No desafio, o aviso é interno e **sempre simulado**. A publicação acrescentou **Web Push real opcional**, fora do escopo original; ela não representa um ambiente de notificações exclusivamente simuladas. Recebimento com tela bloqueada e validação no iPhone permanecem pendentes.
- A API guarda dados em memória, sem banco e sem autenticação de produção. Recarregar a página reconsulta os registros; reiniciar o processo pode perdê-los. Não há fila de envios offline.
- Foram feitas verificações técnicas. Não houve pesquisa com usuários nem medição de benefício operacional.

As [regras vigentes](regras.md) explicam as decisões e distinguem a entrega do backlog.

## Executar localmente

Requisitos: **Node.js 22.12+** e **npm**.

```sh
npm ci
npm run dev
```

O comando inicia a API em `127.0.0.1:4330` e os três apps de produto. Cada app encaminha `/api` para esse processo.

No desenvolvimento, Loja, Entregador e Admin usam as portas `4320`, `4321` e `4322`. Para iniciar também a Central (`4323`) ou a Marca (`4324`), execute `npm run dev:docs` ou `npm run dev:marca` em outro terminal.

**Local e publicado têm revisões diferentes.** Este checkout ainda não inclui a integração Web Push. Os frontends e a API publicados têm revisões próprias. Executar os comandos acima não reproduz integralmente esses componentes publicados. As [fichas técnicas](https://chama-portfolio.vercel.app/engineering/architecture) e suas [fontes por componente](https://chama-portfolio.vercel.app/engineering/architecture) registram a revisão examinada; os `release.json` das frentes identificam os builds publicados, que podem ser posteriores.

`npm run build` verifica a API e gera os cinco apps web. `npm run preview` inicia a API e os três apps de produto nas portas 4420–4422; Central e Marca têm comandos próprios de preview. Cenários explícitos como `?scenario=empty` usam dados locais isolados de revisão. Falha de rede não troca a API por um mock local.

### Organização e verificações

**React · TypeScript · Nx · Vite · TanStack Router/Query · Tailwind · Radix**

`apps` reúne as experiências e a API. `packages` separa UI, domínio, dados, transporte, mock, cenários, assets e configuração. A B-Boss serviu como referência de organização e composição. [Arquitetura](docs/architecture/README.md).

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run check:boundaries
```

Testes de navegador e integração exigem o ambiente indicado em [serviço compartilhado](docs/architecture/shared-service.md). Execute cenários que criam, confirmam ou reiniciam dados em uma API de teste isolada.

## Para avaliar e aprofundar

| Assunto | Onde consultar |
| --- | --- |
| Regras e decisões do produto | [regras.md](regras.md) |
| Critérios do desafio | [Critérios de aceite](docs/product/criterios-aceite.md) |
| Arquitetura e limites publicados | [API e apps](https://chama-portfolio.vercel.app/engineering/architecture) |
| Código e qualidade | [Loja](https://chama-portfolio.vercel.app/engineering/loja) · [Entregador](https://chama-portfolio.vercel.app/engineering/entregador) · [Admin](https://chama-portfolio.vercel.app/engineering/admin) |
| Uso de IA no projeto | [Ficha de IA](https://chama-portfolio.vercel.app/engineering/process) |
| Marca | [Identidade e entregáveis](docs/brand/README.md) · [Landing](https://chama-marca-jade.vercel.app) |
| Documentação e histórico | [Mapa da documentação](docs/README.md) · [Histórico de decisões](docs/product/historico-decisoes.md) |
