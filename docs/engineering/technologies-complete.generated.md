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
| Frontends | Vercel, build estático Vite | Central e apps têm artefatos e revisões próprios. Os endereços anteriores continuam compatíveis. |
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


## Inventário da fonte consolidada

Revisão examinada: 25177766e33bdb2ff5e930a7dd5b7d216e4485e1.

| Tecnologia | Declarada | Resolvida | Uso |
| --- | --- | --- | --- |
| react | ^19.2.0 | 19.2.7 | Composição das páginas e experiências. |
| react-dom | ^19.2.0 | 19.2.7 | Renderização React no navegador. |
| @tanstack/react-router | latest | 1.170.16 | Rotas e navegação das páginas. |
| tailwindcss | ^4.1.18 | 4.3.1 | Utilitários e tokens da interface. |
| radix-ui | ^1.4.3 | 1.6.0 | Primitivas acessíveis reutilizadas pela UI. |
| react-hook-form | ^7.75.0 | 7.80.0 | Estado e validação do formulário da Loja. |
| framer-motion | ^12.43.0 | 12.43.0 | Movimento e interação no Entregador. |
| @phosphor-icons/react | 2.1.10 | 2.1.10 | Iconografia usada nas interfaces. |
| vaul | ^1.1.2 | 1.1.2 | Gavetas do Entregador. |
| qrcode.react | ^4.2.0 | 4.2.0 | Representação do convite de vínculo em QR. |
| @tanstack/react-virtual | ^3.14.26 | 3.14.26 | Renderização virtual do histórico do Entregador. |
| @tanstack/react-query | ^5.100.9 | 5.101.1 | Consultas, cache temporário e invalidação. |
| @tanstack/react-table | ^8.21.3 | 8.21.3 | Composição da consulta tabular. |
| zod | ^4.4.3 | 4.4.3 | Schemas e validação em execução. |
| tsx | ^4.22.2 | 4.22.4 | Execução local de TypeScript nos comandos dev e preview. |
| esbuild | 0.28.1 | 0.28.1 | Empacota a API e seus módulos em JavaScript CommonJS para Node 22. |
| web-push | ^4.0.0 | 4.0.0 | Criptografia e envio VAPID aos provedores de push. |
| typescript | ^6.0.2 | 6.0.3 | Verificação estática em modo strict. |
| vite | ^8.0.0 | 8.1.0 | Build e preview dos frontends estáticos. |
| nx | 22.7.2 | 22.7.2 | Coordenação e cache das tarefas do monorepo. |
| @biomejs/biome | 2.4.5 | 2.4.5 | Lint e formatação. |
| vitest | ^4.1.5 | 4.1.9 | Testes de regras, contratos, transporte e API. |
| playwright | ^1.60.0 | 1.61.1 | Verificação de fluxos no navegador. |
| @axe-core/playwright | ^4.14.0 | 4.14.0 | Auditoria automatizada de acessibilidade nos estados examinados. |
