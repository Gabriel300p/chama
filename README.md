# Chama

Um pedido de retorno conecta a loja, o entregador e quem acompanha a operação. A Loja informa o assunto e um telefone de retorno; o Entregador conversa e confirma; o Admin acompanha o mesmo registro.

Projeto de Gabriel Andrade para o desafio da WeFit. Participantes e dados de exemplo são fictícios. A entrega reúne cinco aplicações web, uma API em memória e uma Central que explica o produto e seu processo de construção.

## Explorar a entrega

| Experiência | Endereço |
| --- | --- |
| Central do Produto | [chama-central.vercel.app](https://chama-central.vercel.app) |
| Processo criativo | [Como o Chama ganhou forma](https://chama-central.vercel.app/design/creative-process) |
| Loja | [chama-loja.vercel.app](https://chama-loja.vercel.app) |
| Entregador | [chama-entregador.vercel.app](https://chama-entregador.vercel.app) |
| Administração | [chama-admin.vercel.app](https://chama-admin.vercel.app) |
| Marca | [chama-marca-jade.vercel.app](https://chama-marca-jade.vercel.app) |

Os endereços antigos continuam compatíveis. A Central oferece o conteúdo essencial sem exigir acesso ao repositório privado ou às ferramentas usadas nos estudos.

## Executar localmente

Use Node.js 22.12+ e npm. O lockfile versionado fixa a resolução das dependências.

```sh
npm ci
npm run dev
```

O comando inicia a API em `127.0.0.1:4330` e Loja/Entregador/Admin nas portas 4320/4321/4322. Cada app encaminha `/api` para o mesmo processo. Em terminais adicionais:

```sh
npm run dev:docs   # Central: 4323
npm run dev:marca  # Marca: 4324
```

No desenvolvimento, notificações internas funcionam sem credenciais. Web Push real só é habilitado quando a API recebe configuração externa de envio; não coloque credenciais no repositório. Para um app de produto isolado, mantenha `npm run dev:api` em outro terminal.

## Experimentar

1. Na Loja, preencha referência e mensagem, confira o contato e revise o pedido antes de enviar.
2. No Entregador, encontre o contato, leia o contexto e use o telefone de retorno. Confirmar significa declarar que houve conversa; abrir o discador não confirma atendimento.
3. No Admin, acompanhe o registro, consulte o histórico e experimente filtros, detalhes e CSV.

A demonstração pública compartilha uma operação entre pessoas e dispositivos. Não informe dados pessoais reais. Limpar/restaurar pelo Admin exige confirmação e afeta a operação conectada inteira. Testes destrutivos e de notificações devem usar uma API exclusiva.

## O que está implementado

Formulário com revisão e confirmação de duplicidade; fila, histórico e confirmação pelo Entregador; consultas, indicadores, diretórios e configurações no Admin; sincronização HTTP/SSE; componentes compartilhados; PWA e Web Push opcional; guia da identidade, diagramas, catálogo de componentes e processo criativo na Central.

A API conserva dados na memória, sem banco ou autenticação de produção. Reinícios podem descartar o estado. A interface preserva rascunhos durante falhas e reconsulta o serviço ao reconectar; não há fila de envio offline. Instalação e notificações dependem do dispositivo, navegador e permissão.

O [recorte original do desafio e a evolução posterior](regras.md#7-recorte-de-avaliação-e-evolução-publicada) são distintos: o desafio prevê aviso simulado; a publicação possui Web Push real opcional. Não houve pesquisa com usuários nem demonstração de benefício operacional medido.

## Estrutura

| Diretório | Responsabilidade |
| --- | --- |
| `apps` | Loja, Entregador, Admin, Central, Marca e API |
| `packages` | UI, assets, domínio, dados, transporte, mock, cenários e configuração |
| `docs` | Documentos atuais, história selecionada, fontes editáveis e evidências revisadas |
| `tools` | Builds, distribuição da marca e verificações reproduzíveis |
| `ops` | Modelo de operação da API; configuração privada fica fora do Git |

Os apps organizam composição em `app`, comportamento em `features` e reutilização local em `shared`. Packages possuem responsabilidades verificadas; componentes têm arquivos nomeados e APIs públicas explícitas. Tailwind no JSX é o padrão de apresentação.

## Verificar

```sh
npm run typecheck
npm run lint
npm test
npm run check:boundaries
npm run build
```

A [avaliação final](docs/entrega-final/README.md) registra cobertura, revisão e limitações. Ela explica também como executar os testes de navegador com uma API descartável e Chrome com sandbox, sob usuário sem privilégios. Passar nos checks não certifica todos os dispositivos ou substitui pesquisa com usuários.

## Documentação

Comece pelo [mapa da documentação](docs/README.md), pelas [regras vigentes](regras.md) ou pelo [processo criativo](docs/design/processo-criativo.md). [AGENTS.md](AGENTS.md) reúne as convenções de desenvolvimento. O histórico de commits preserva a evolução; materiais brutos e versões substituídas foram separados da entrega atual.
