# Serviço compartilhado do Chama

> Publicação posterior: o portfólio usa salas isoladas por visitante e processo próprio. Veja [public-portfolio.md](public-portfolio.md); os detalhes abaixo preservam o contrato e o preview privado originais.

## Composição e ciclo de vida

Uma API Node.js/TypeScript em um único processo mantém a sessão na memória. `@chama/mock` concentra regras e fixtures sem React; `@chama/transport` implementa `ContactService` por HTTP e SSE. Cada app possui seu QueryClient e uma conexão SSE, fechada ao desmontar o provider. O domínio não depende de transporte e UI não conhece serviços.

A sessão inicia com exemplos. Recarregar qualquer app consulta o estado corrente. Limpar/restaurar pelo `/__demo` do admin exige confirmação, substitui todos os registros e cria uma nova identidade de sessão. Reiniciar o processo restaura exemplos. Nada operacional é persistido em disco ou no navegador.

## Contrato

| Operação | Entrada / saída |
| --- | --- |
| `GET /api/health` | `status`, `sessionId`, `revision` |
| `GET /api/contacts` | `sessionId`, `revision`, `contacts` |
| `POST /api/contacts` | Recebe `sessionId`, `storeId`, `data`, `operationId`, `allowDuplicate`; retorna `sessionId`, `revision`, `contact` |
| `POST /api/contacts/:id/confirm` | Recebe `sessionId`, `courierId`; retorna `sessionId`, `revision`, `contact` |
| `GET /api/events` | SSE `changed`, com `sessionId` e `revision`; inclui o estado corrente ao conectar |
| `POST /api/demo/reset` | Recebe `sessionId`, `mode: examples\|empty`; retorna o snapshot substituto |

Erros JSON contêm `message`, `code` e, para duplicidade, `existingId`. Validação usa 400, vínculo ausente usa 404 e conflitos de duplicidade/operação/sessão usam 409. Origin externo usa 403. Mutações exigem JSON e uma sessão vigente. A checagem de origem protege o preview contra chamadas de outras páginas; não representa autenticação de produção.

Criação valida os mesmos schemas do formulário, reconhece `operationId` e mantém o destinatário fictício predefinido. Confirmação repetida não repete evento ou horário. As operações de alteração são síncronas no núcleo, portanto validação, alteração e incremento de revisão não se intercalam com outra operação. A API publica eventos apenas após mudanças concluídas.

SSE transporta invalidação, sem replicar contatos. Heartbeat de 15 s mantém a conexão; o navegador tenta reconectar em 1 s. Conexão inicial, reconexão e retorno da rede provocam uma consulta completa. O provider cancela leituras anteriores antes de refazer consultas, inclusive durante o primeiro carregamento. Respostas de uma sessão antiga são descartadas. Dados em cache ficam visíveis com aviso durante falhas.

Mutações têm retry desativado e `networkMode: always`: uma ação offline falha, preserva o formulário e não fica em fila para enviar depois. Se o servidor registrar mas a resposta se perder, a nova tentativa consciente mantém o identificador da operação e recupera o mesmo registro. Nenhum erro de rede substitui a API por um mock local.

## Desenvolvimento e configuração

`npm ci`, `npm run dev` iniciam a API e os três apps. `npm run dev:api` inicia somente a API; `npm run dev:loja` precisa dela em outro terminal. `npm run build` verifica a API e gera os cinco apps web; `npm run preview` abre API e apps de produto.

- `CHAMA_API_PORT`: porta local da API, padrão 4330; bind sempre em `127.0.0.1`.
- `CHAMA_API_TARGET`: destino do proxy Vite, padrão `http://127.0.0.1:4330`, lido ao iniciar dev/preview.
- `CHAMA_ALLOWED_ORIGINS`: lista separada por vírgula para substituir as origens permitidas; padrão inclui as portas locais e os previews privados deste projeto.

Cada app encaminha `/api` para o mesmo processo. O navegador no preview usa HTTPS também para operações e eventos; o trecho HTTP fica no loopback do servidor. Não é necessário expor uma porta pública da API nem configurar CORS permissivo.

## Preview privado e operação

| App | HTTPS Tailscale | Serviço local |
| --- | --- | --- |
| Loja | `https://pure-pandora.tail323ebb.ts.net:17443` | `chama-solicitante-preview`, porta 51917 |
| Entregador | `https://pure-pandora.tail323ebb.ts.net:21443` | `chama-entregador-preview`, porta 51921 |
| Admin | `https://pure-pandora.tail323ebb.ts.net:20443` | `chama-admin-preview`, porta 51922 |
| API | Via `/api` em cada app | `chama-api-preview`, porta 4330 |

A porta 19443 e a porta local 51918 foram ocupadas por outra frente durante a implementação e foram preservadas. Portal, marca e pilotos anteriores mantêm os seus destinos. O acesso depende da rede privada existente; não foi habilitado Funnel nem contratado serviço externo.

Logs: `journalctl -u chama-api-preview.service`. Saúde: `/api/health` por qualquer app. Reiniciar `chama-api-preview.service` descarta os registros e restaura exemplos; atualização apenas de frontend não reinicia a sessão. Os units do preview usam o checkout integrado `/root/workspaces/welearn-chama` e supervisão systemd. Rollback exige restaurar uma revisão compatível de API e apps e reconstruir; não há migração de dados.

## Verificação

`npm test`, typecheck, lint, build e check:boundaries cobrem contratos e isolamento. As suítes visuais existentes usam explicitamente cenários locais. `npm run test:integration:e2e` usa três contextos de navegador independentes e reinicia os dados fictícios; não execute durante outra demonstração.

A suíte integrada aceita `CHAMA_REQUESTER_ORIGIN`, `CHAMA_COURIER_ORIGIN`, `CHAMA_ADMIN_ORIGIN`, `CHAMA_CHROME`, `CHAMA_QA_OUTPUT` e, se o ambiente não resolver MagicDNS, `CHAMA_TAILNET_IP` para resolução no Chrome com TLS verificado. Usa Chrome com sandbox e launcher sem privilégios, seguindo o padrão existente do projeto. [Resultados e capturas revisadas no destino](../evidence/chama-shared-service/README.md).

Não houve pesquisa com usuários reais. O requisito de atualização imediata é para apps abertos e conectados; o serviço não implementa push para apps fechados. Há consumo adicional de memória e CPU no host; não foi adicionado custo de provedor.

## Recuperação de contatos · 17/11/2026

O hook de contatos mantém SSE imediato e acrescenta uma conferência HTTP a cada 15 segundos enquanto a aba estiver visível. Ao voltar ao primeiro plano, reconsulta mesmo com cache de menos de 30 segundos. Isso recupera avisos perdidos e leituras que falharam após um aviso; a conferência é suspensa em segundo plano. A primeira publicação desta correção é o Admin. Mutações continuam sem repetição automática. [Reprodução e verificação](../evidence/admin-live-update/README.md).
