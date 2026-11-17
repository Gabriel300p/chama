# Central pública do Chama · histórico da publicação

Referência histórica da publicação inicial. A leitura técnica atual está em [Arquitetura da API e dos apps](public-demo.md), com revisões por componente. Na operação pública examinada em 16/11/2026, visitantes/dispositivos compartilham os dados e o Entregador dispõe de Web Push opt-in; descrições abaixo de salas por visitante pertencem à etapa anterior.

O endereço atual da Central passa a ser [chama-central.vercel.app](https://chama-central.vercel.app) em 17/11/2026. O endereço anterior continua disponível. Nomes de serviços, scripts e referências de evidência abaixo conservam os identificadores técnicos existentes.

A Central e os três apps são um build estático Vite na Vercel. `/api/*` é encaminhado por HTTPS ao processo em memória na VPS existente. O contrato das operações continua em [shared-service.md](shared-service.md); esta publicação muda o isolamento e o acesso.

## Estado vigente em 16/11/2026

A publicação evoluiu para frentes próprias: [Loja](https://chama-loja.vercel.app), [Entregador](https://chama-entregador.vercel.app), [Admin](https://chama-admin.vercel.app) e [Central](https://chama-portfolio.vercel.app). As rotas antigas continuam disponíveis. A API pública atual é uma operação fictícia compartilhada entre navegadores e dispositivos: limpar/restaurar afeta todas as pessoas conectadas. Não há isolamento por cookie de visitante nessa operação. Público e privado continuam em processos separados, em 4331 e 4330.

A unit pública foi conferida com WorkingDirectory em `/root/workspaces/chama-courier-push`. O checkout principal preserva código anterior de salas por visitante; ele não deve substituir a API ativa ao publicar estes frontends. O fechamento do Admin não instala backend nem reinicia a unit. O contrato e a proveniência da API vigente estão em [public-demo.md](public-demo.md) e em [sources.json](../engineering/sources.json), que vinculam a revisão `e4ca3f2ab480bebb2d2620d554fd0b3d2ec350b2` ao processo instalado; a seção 16 das regras registra a operação compartilhada. Não presumir que HEAD local representa o backend instalado.

**Histórico abaixo:** as descrições de salas, cookies, expiração por visitante e comandos da publicação inicial são preservadas para rastreabilidade. Elas não descrevem o isolamento atual. Para executar a versão anterior localmente, use seu código correspondente; isso não configura uma migração autorizada do serviço público.

## Rotas e fronteira da demonstração

- Central em `/`, apresentação em `/apresentacao`.
- Loja em `/loja/`, Entregador em `/entregador/`, Admin em `/admin/`.
- Landing da marca em `/marca/`, acessível pelo menu e pelo capítulo de marca da Central; a documentação continua em `/brand`.
- A API pública ocupa somente `127.0.0.1:4331`, publicada pelo Tailscale Funnel em `https://pure-pandora.tail323ebb.ts.net:10000`. O processo privado em `4330` e os handlers HTTPS privados permanecem independentes.
- O projeto Vercel é `chama-portfolio`, no escopo `gabriel300ps-projects`, plano Hobby. Domínio atribuído pela plataforma: `https://chama-portfolio.vercel.app`.

O modo público não pede login. Perfis são perspectivas da mesma demonstração, sem autorização operacional. Navegadores diferentes têm dados separados; três abas no mesmo navegador usam a mesma sessão. Uma janela anônima permite experimentar outro visitante.

## Sessões e atualizações

`POST /api/demo/session` inicializa ou recupera uma sala. O cookie `chama-demo` é `Secure`, `HttpOnly`, `SameSite=Lax`, com `Path=/api`. A inicialização entre abas é coordenada por Web Locks. O cookie nunca vai para localStorage ou para URLs.

Cada sala tem seu próprio ContactStore, configurações operacionais e conjunto de streams SSE. Criações, confirmações e reinício só notificam essa sala. O cliente consulta o estado completo ao receber uma mudança e ao reconectar; não depende de replay de todos os eventos. Respostas de API usam `no-store`, e o rewrite da Vercel tem caching desabilitado.

O servidor admite até 100 salas e 500 contatos por sala. Salas expiram após duas horas sem requisições; heartbeat SSE não prolonga esse prazo. Ao atingir capacidade, retorna 429 com mensagem explícita. Idempotência da mesma operação permanece válida mesmo no limite de contatos.

Expiração retorna 410 e encerra o SSE com evento `expired`. A interface preserva o formulário e oferece “Iniciar nova demonstração”. Retomar é explícito, sincronizado com as outras abas, e não reenvia uma mutação antiga. Reiniciar o processo descarta as salas; os visitantes precisam iniciar outra demonstração. Não existe persistência após reinício.

## Configurações compartilhadas

`GET /api/settings` lê disponibilidade e tempo de atenção. `POST /api/settings/availability` recebe `sessionId`, `storeId` e `paused`; pausar exige `reason` com 1–500 caracteres. `POST /api/settings/attention` recebe `sessionId` e `minutes` inteiro positivo. Escritas com revisão de sessão antiga são rejeitadas. Mudanças publicam SSE somente na sala do visitante. Pausa é revalidada ao criar no servidor, preservando a recuperação idempotente de uma operação já aceita. Limpar/restaurar também restaura essas configurações.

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

A unit versionada [chama-portfolio-api.service](../../ops/portfolio/chama-portfolio-api.service) mantém o processo público separado dos previews privados. O checkout `/root/workspaces/chama-portfolio` é um consumidor vivo dessa unit e deve ser preservado. `/etc/chama-portfolio-api.env` define `CHAMA_ALLOWED_ORIGINS` com a origem permanente e o endereço de validação efetivo; não usa wildcard. Alterar o arquivo exige reiniciar apenas essa unit.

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


## Resultado publicado

Domínio público conferido sem autenticação: https://chama-portfolio.vercel.app. [Evidência da publicação](../evidence/chama-portfolio/publication.json), [navegador](../evidence/chama-portfolio/public-browser-report.json) e [readback HTTP](../evidence/chama-portfolio/public-readback.json). A unit instalada coincide com a fonte versionada e permanece ativa/habilitada.
