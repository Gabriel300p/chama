# Tecnologias do Chama

## O essencial

O Chama usa um monorepo TypeScript com aplicações React e uma API Node.js. O domínio e os contratos são compartilhados; os dados operacionais da demonstração vivem na memória do servidor. As ferramentas de interface, comunicação e qualidade têm papéis distintos.

Esta ficha descreve uso encontrado no código. As justificativas explicam a função técnica observada; não reconstituem uma decisão histórica de seleção que não tenha sido registrada.

## Inventário por responsabilidade

O inventário abaixo distingue a faixa declarada no manifesto da versão resolvida no lockfile da revisão indicada. Não é uma consulta à versão mais recente disponível. Cada entrada aponta para o arquivo que comprova seu uso; bibliotecas do Entregador com push são verificadas na fonte dessa frente.

## Ambiente e publicação

Os manifests examinados exigem Node.js a partir de 22.12.0. A execução da API foi observada com Node.js 22.23.3 em Linux. Essa observação é diferente da configuração de build da hospedagem e deve ser refeita após mudanças do processo.

| Parte | Tecnologia / mecanismo | Uso e limite |
| --- | --- | --- |
| Frontends | Vercel, build estático Vite | Central e apps têm artefatos e revisões próprios. Rotas antigas do portfólio permanecem compatíveis. |
| API | Node.js, node:http, JavaScript CommonJS empacotado com esbuild | Um processo sem privilégios na VPS conserva a operação fictícia. TypeScript é empacotado antes da instalação; tsx continua disponível no desenvolvimento. Não existe banco durável ou coordenação entre réplicas. |
| Publicação da API | Tailscale Funnel e encaminhamento HTTPS da Vercel | O navegador usa /api na própria origem. A API permanece no loopback da VPS; o caminho público depende dos serviços existentes. |
| Supervisão | systemd | Mantém usuário exclusivo, código somente leitura e restrições de arquivos/privilégios. Limites de 512 MiB, uma CPU, 64 tarefas e 4.096 arquivos. Reiniciar encerra vínculos de push; handoff único pode transferir contatos/ajustes. |
| APIs do navegador | fetch, EventSource, Service Worker, Push API e Notifications API | HTTP e SSE atendem os apps online; o worker do Entregador recebe avisos. Compatibilidade e permissão dependem do navegador. |
| Código e dependências | Git e npm workspaces | O lockfile fixa a resolução por revisão. Artefatos publicados precisam ser vinculados à fonte correspondente. |

Vercel, Tailscale, systemd e APIs do navegador não têm uma versão única fixada pelo package-lock.json. Não se atribui a eles a versão de uma biblioteca npm.

## Escolhas e limites

- React e os componentes compartilhados compõem as experiências. TanStack Query administra leitura e invalidação; não substitui a fonte de verdade da API.
- Zod valida dados em execução; TypeScript verifica tipos durante o desenvolvimento. Os dois mecanismos cobrem momentos diferentes.
- HTTP transporta comandos e snapshots; SSE avisa que algo mudou. Web Push é outro canal, opcional e sujeito à permissão do aparelho.
- O store em memória torna explícito o recorte demonstrativo. Ele não fornece persistência durável, autenticação de produção ou escalabilidade horizontal.
- Nx coordena tarefas; Biome, Vitest, Playwright e Axe apoiam verificações. A presença dessas ferramentas não demonstra cobertura completa ou certificação de acessibilidade.
- A B-Boss foi referência de organização e componentes; não é uma dependência operacional do Chama.

## Custos e evidências

Os registros de publicação informam uso do plano Hobby e da VPS/Tailscale existentes, sem contratação de novo servidor ou plano pago naquela entrega. Há consumo desses recursos e das cotas aplicáveis; não se garante custo zero, SLA ou entrega de notificações.

A arquitetura explica as dependências operacionais e os contratos. A ficha de IA separa ferramentas de construção de recursos do produto. O parecer desta revisão registra quais checks foram executados e o que permanece não verificado.

## Como manter esta ficha

Atualize o inventário ao alterar dependências ou componentes publicados. Releia o manifesto e o lockfile na mesma revisão do uso citado. Uma versão instalada no checkout não comprova a versão do bundle publicado. Se uma frente mudar, atualize somente sua linha de proveniência após conferir o release e os arquivos correspondentes.
