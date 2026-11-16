# Chama · primeira revisão das aplicações Nx

Três aplicações executáveis, independentes, para revisar a direção visual e os fluxos centrais antes de integrar dados entre elas.

## Executar

Node 22.12+ e npm. Na raiz:

```sh
npm ci
npm run dev
```

| Aplicativo | URL | Recorte desta revisão |
| --- | --- | --- |
| Loja | http://localhost:4320 | Solicitação de contato, validação, duplicidade, contatos recentes e detalhe. Desktop responsivo. |
| Entregador | http://localhost:4321 | Contato em destaque, ligação por `tel:`, confirmação explícita e lista inferior persistente expansível. Mobile. |
| Administração | http://localhost:4322 | Métricas derivadas, filtros combinados na URL, detalhe e atividade. Desktop responsivo. |

Cada aplicativo tem `/__demo` com cenários de revisão: normal, vazio, erro, carregamento lento, nova chegada e mensagem longa. A dupla alternativa usa `?participant=central`. A nova chegada aparece após a próxima consulta automática, aproximadamente 15 segundos depois.

**Dados fictícios em memória por aplicativo.** Recarregar restaura o cenário. Alterações na loja não chegam ao entregador ou admin nesta fase; a independência é intencional para esta revisão, não uma integração concluída. Não há autenticação, autorização de servidor nem notificações reais. `tel:` abre o discador; o status só muda após confirmação explícita.

## Estrutura e verificação

- `apps/loja`, `apps/entregador`, `apps/admin`: entradas, rotas, builds e contextos React Query próprios.
- `packages/ui`: componentes compartilhados e tokens. Origem e adaptações em [REUSE.md](../packages/ui/REUSE.md).
- `packages/domain`: contratos e validação; não importa React ou UI.
- `packages/demo`: fixtures, serviço local, provider e hooks de consulta/mutação.
- `packages/config`: configuração de TypeScript, Biome e portas.
- `tools/quality`: verificação dos limites de importação e roteiro de navegador.

```sh
npm run build
npm run typecheck
npm run lint
npm test
npm run check:boundaries
# Com os três servidores de desenvolvimento abertos:
npm run test:e2e
```

O roteiro de navegador usa Chrome em `/usr/bin/google-chrome` com sandbox habilitado. Outro executável pode ser informado em `CHAMA_CHROME`. Screenshots, relatórios Axe e resultado ficam em `output/playwright/chama-nx/`.

As tarefas anteriores permanecem com sufixo `:legacy`; o protótipo anterior mantém `:prototype`. As fontes anteriores foram preservadas, mas o comando padrão inicia os apps Nx.

## Próximo ponto de decisão

Revisar estas três telas com o cliente antes de expandir funcionalidades. Backend compartilhado, autenticação, instalação PWA, deploy e consolidação final de apresentação vêm depois. Apoio do admin, pausa da loja e preferências permanecem fora deste recorte. Configurações operacionais dependem da confirmação do requisito final da WeFit.

## Landing da marca

`apps/marca` é o case da identidade em React, separado das aplicações de operação. `npm run dev:marca` inicia em http://localhost:4324; `npm run build:marca` gera o site estático e `npm run preview:marca` abre o resultado em http://localhost:4424. [Estrutura e próxima etapa na Central do Produto](marca/README.md).
