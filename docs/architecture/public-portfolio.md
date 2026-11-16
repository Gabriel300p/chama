# Portfólio público do Chama

A Central e as rotas compatíveis são um build estático Vite na Vercel. As frentes também têm projetos estáticos próprios, publicados na raiz de endereços separados. `/api/*` é encaminhado por HTTPS ao processo em memória na VPS existente. O contrato das operações continua em [shared-service.md](shared-service.md); esta publicação compartilha a operação entre dispositivos.

## Rotas e fronteira da demonstração

- Central em `/`, apresentação em `/apresentacao`.
- Loja em `/loja/`, Entregador em `/entregador/`, Admin em `/admin/`.
- Landing da marca em `/marca/`, acessível pelo menu e pelo capítulo de marca da Central; a documentação continua em `/brand`.
- A API pública ocupa somente `127.0.0.1:4331`, publicada pelo Tailscale Funnel em `https://pure-pandora.tail323ebb.ts.net:10000`. O processo privado em `4330` e os handlers HTTPS privados permanecem independentes.
- O projeto Vercel é `chama-portfolio`, no escopo `gabriel300ps-projects`, plano Hobby. Domínio atribuído pela plataforma: `https://chama-portfolio.vercel.app`.

O modo público não pede login ou pareamento. Todas as pessoas e dispositivos usam uma única operação fictícia. Perfis são perspectivas da mesma demonstração, sem autorização operacional. Não usar dados reais. Cenários explicitamente selecionados continuam locais e isolados. A regra vigente é a seção 16 de [rules.md](../product/rules.md); registros de salas por visitante são históricos.

## Endereços por frente

- Central: https://chama-portfolio.vercel.app
- Loja: https://chama-loja.vercel.app
- Entregador: https://chama-entregador.vercel.app
- Admin: https://chama-admin.vercel.app
- Marca: https://chama-marca-jade.vercel.app

`packages/config/public-fronts.json` é o mapa consumido pela Central. Os quatro projetos usam `ops/fronts/NOME.json` e `npm run build:front -- NOME`; cada build gera `output/fronts/NOME`, com base `/` e release identificada. A raiz e deep links pertencem ao app correspondente. Os caminhos antigos na Central continuam compatíveis. `/api` em cada origem encaminha para o mesmo processo público de 4331; somente essas origens e os endereços efetivos de validação entram na whitelist. Não há cookie de pareamento ou isolamento entre subdomínios.

O Entregador incorpora a interface aprovada de 15443, preservando carrossel, confirmação por gesto/teclado e notificações internas. O provedor HTTP substitui o mock local no acesso normal; `scenario` explícito continua local. O tempo de atenção vem do Admin. Gabriel e os três restaurantes fictícios são comuns aos apps. O histórico mostra três conversas na abertura e carrega mais sob demanda, mantendo todo o histórico analítico da API.

## Estado e atualizações

Um único ContactStore e conjunto de streams SSE pertencem ao processo público. Cookies antigos não particionam dados. `POST /api/demo/session` permanece compatível como bootstrap dos mesmos metadados, sem criar cookie. Criações, confirmações, configurações e reset notificam todos os dispositivos; cada app filtra seus participantes fictícios fixos.

Os clientes consultam o estado completo ao receber mudanças, recuperar conexão ou voltar ao primeiro plano. SSE encerrado é reaberto com espera progressiva; uma conexão ainda em reconexão usa o comportamento nativo do EventSource. Respostas usam `no-store`, e o rewrite da Vercel tem caching desabilitado. Não há fila ou reenvio automático de mutações. Falhas preservam formulário e os últimos dados, com aviso.

São permitidos 500 contatos na operação pública. Ao atingir o limite, uma nova operação recebe 429; retry da mesma operação aceita continua idempotente. Não há prazo de expiração por visitante. Limpar/restaurar é manual no Admin com confirmação explícita de que afeta todas as pessoas e dispositivos. O reset troca o identificador da operação e rejeita escritas antigas. Reiniciar o serviço também restaura exemplos. A memória não persiste após reinício.

## Configurações compartilhadas

`GET /api/settings` lê disponibilidade e tempo de atenção. `POST /api/settings/availability` recebe `sessionId`, `storeId` e `paused`; pausar exige `reason` com 1–500 caracteres. `POST /api/settings/attention` recebe `sessionId` e `minutes` inteiro positivo. Escritas com identificador antigo são rejeitadas. Pausa é revalidada ao criar no servidor; retry de operação já aceita continua válido durante a pausa. Outra loja permanece independente. Reset restaura contatos e configurações para todos.

## Entregador instalável

`/entregador/manifest.webmanifest` declara identidade, `start_url` e `scope` relativos ao caminho do app, display standalone e ícones PNG 192/512. O HTML fornece apple-touch-icon de 180. O botão “Instalar app” usa o prompt nativo quando disponível e oferece instruções de Android/Chrome e iPhone/Safari. Em modo instalado, o botão desaparece. A instalação depende do suporte e das regras do navegador.

O app exige conexão e continua acessível pelo navegador. Não há service worker, cache offline ou push. Validar manifesto, ícones e interface em Chromium não comprova instalação física em Android ou iPhone.

## Construção e execução local

```sh
npm ci
npm run build:portfolio
# Em outro terminal:
CHAMA_PUBLIC_DEMO=true CHAMA_API_PORT=4331 CHAMA_ALLOWED_ORIGINS=http://localhost:51925 npm run dev:api
node tools/portfolio/preview.mjs
# Chrome com sandbox ativo, sob usuário sem privilégios:
CHAMA_CHROME=/caminho/do/launcher npm run test:portfolio:e2e
```

O build público gera `output/portfolio` e grava `release.json` com revisão Git e horário. As opções de basepath são exclusivas desse build; os builds privados preservam suas raízes. Os cenários `?scenario=...` continuam explicitamente locais, sem fallback automático para mock durante falhas da API.

## Operação na VPS

A unit versionada [chama-portfolio-api.service](../../ops/portfolio/chama-portfolio-api.service) mantém o processo público separado dos previews privados. O checkout `/root/workspaces/chama-courier-public` é um consumidor vivo dessa unit e deve ser preservado. `/etc/chama-portfolio-api.env` define `CHAMA_ALLOWED_ORIGINS` com a origem permanente e o endereço de validação efetivo; não usa wildcard. Alterar o arquivo exige reiniciar apenas essa unit.

```sh
systemctl status chama-portfolio-api.service
journalctl -u chama-portfolio-api.service -n 50
curl -fsS http://127.0.0.1:4331/api/health
# Publicação somente da porta dedicada, preservando os handlers privados:
tailscale funnel --bg --https=10000 --yes http://127.0.0.1:4331
# Retirar somente esta publicação:
tailscale funnel --https=10000 off
```

A configuração de Tailscale anterior e posterior deve ser comparada por handler. Não usar `funnel reset` ou publicar as portas privadas 443/8443.

## Publicação na Vercel

```sh
vercel link --scope gabriel300ps-projects --project chama-portfolio
vercel build --prod --yes --scope gabriel300ps-projects
vercel deploy --prebuilt --prod --skip-domain --scope gabriel300ps-projects
# Validar o endereço retornado antes de promover:
vercel promote ENDERECO_VALIDADO --scope gabriel300ps-projects
```

Não guardar tokens no código. A validação de um deployment protegido usa a autenticação existente; sua aprovação não demonstra acesso público. Após promover, conferir o domínio permanente em um navegador novo, sem sessão Vercel ou bypass. `CHAMA_PORTFOLIO_ORIGIN` seleciona a origem do teste; `CHAMA_SSE_SOAK=true` inclui três minutos de atualizações pelo rewrite público.

## Limites e custos

Não foi contratado plano pago, banco ou novo servidor. Há uso adicional do Hobby e da VPS/Tailscale existentes, sujeito às respectivas cotas. Não há custo zero garantido nem SLA: a API depende dessa VPS, do processo em memória e do Funnel. A documentação estática pode continuar disponível se a API cair; os apps mostram falha de conexão e preservam dados locais.

A evidência técnica comprova o comportamento nos cenários executados. Não comprova pesquisa com usuários, benefício operacional ou apresentação já realizada à WeFit.


## Evidência histórica da publicação anterior

Domínio público conferido sem autenticação: https://chama-portfolio.vercel.app. [Evidência da publicação](../evidence/chama-portfolio/publication.json), [navegador](../evidence/chama-portfolio/public-browser-report.json) e [readback HTTP](../evidence/chama-portfolio/public-readback.json). A unit instalada coincide com a fonte versionada e permanece ativa/habilitada.

## Entregador com Web Push · publicação de 16/11/2026

A revisão pública atual do Entregador substitui a ausência de service worker/push
registrada acima. A origem independente é `https://chama-entregador.vercel.app/`,
com worker e manifesto na raiz. A oferta de permissão aparece na entrada, e o
pedido nativo ocorre no toque. No iPhone, abrir pela tela inicial. O fluxo usa
os contratos de [courier-push.md](courier-push.md), mantendo a operação pública
compartilhada e as rotas antigas.

A unit pública mantém porta 4331 e Funnel 10000, com o drop-in
`ops/push/chama-public-push.conf`: seu consumidor atual passa a ser
`/root/workspaces/chama-courier-push`. Preservar esse checkout e o anterior.
`/root/.config/chama-push/public.env` guarda as chaves VAPID e origens autorizadas,
separadas do preview. `CHAMA_STARTUP_SNAPSHOT` permite um handoff validado e
consumido uma vez após o listener abrir; não oferece persistência contínua nem
conserva inscrições de push entre reinícios.

`node tools/portfolio/build-vercel-front.mjs entregador` prepara um artefato limpo
em `output/vercel/entregador`. A CLI resolve explicitamente o projeto existente,
constrói sem reinstalar dependências no checkout vivo, faz deploy de produção
com `--prebuilt --skip-domain` e promove o deployment escolhido. As proteções do
projeto não são desativadas. A validação pública usa o domínio permanente sem
bypass, e os grupos `CHAMA_PWA_GROUP=packaging|flow` de
`tools/quality/public-pwa.mjs`. Não publicar as pastas de ambiente da CLI.

[Publicação, verificações e limites físicos](../evidence/courier-push/public-pwa/README.md).
