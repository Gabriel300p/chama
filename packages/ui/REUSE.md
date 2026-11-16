# Origem da base visual

A base desta revisão é o B-Boss, com identidade própria do Chama. Os arquivos foram incorporados ao workspace; nenhum aplicativo depende do checkout local da B-Boss para compilar ou executar.

Referência inspecionada: `bboss-monorepo`, commit `d208b409e2e729cee8ccb68b6e4c9d8c2bc9acd6`.

| Origem na B-Boss | Destino | Reutilização e adaptações |
| --- | --- | --- |
| `packages/ui/src/primitives/button.tsx` e `button-variants.ts` | `src/primitives/Button/` | Implementação e variantes CVA incorporadas. Slot da instalação Radix existente; removidas dependências de vibração e animação nativa. |
| `packages/ui/src/primitives/input.tsx` | `src/primitives/Input/` | API de variantes e composição com ícones preservadas; implementação simplificada para o tema claro, com estados de foco/erro e sem vibração. |
| `packages/ui/src/composites/metric-card.tsx` | `src/composites/MetricCard/` | Componente incorporado, com densidades e tons. Tipos e estilos separados. `MetricGrid` não incorporado. |
| `packages/ui/src/composites/app-home-header.tsx` | `src/composites/AppHomeHeader/` | Cabeçalho incorporado com nome, saudação e slot lateral. |
| `packages/ui/src/composites/dashboard-shell.tsx` | `src/composites/DashboardShell/` | Shell extraído para composição de sidebar, barra e conteúdo. Variável CSS de navegação renomeada para o Chama. |
| `apps/barbershop/src/index.css` | `src/styles.css` | Estrutura semântica de tokens como referência. Paleta clara grafite/coral e Manrope próprias desta revisão; estilos das telas e responsividade próprios. |
| Sidebar, cabeçalhos CRUD e tabela responsiva da B-Boss | `apps/admin/src/` | Referência de arquitetura e comportamento; implementação adaptada ao domínio de contatos. Não são cópias integrais desses componentes. |
| `packages/ui/src/animations/motion.tsx` | `src/composites/StateTransition/`, `apps/loja/src/ReturnDetails/` | Padrão de wrapper com Framer Motion e `useReducedMotion`; transições locais de 180ms. Não controla o transform do Vaul. |
| Estrutura de apps e pacotes do monorepo | `apps/`, `packages/`, `nx.json` | Apps separados, bibliotecas locais, grafo e tarefas por projeto. npm workspaces e executores Nx configurados para este repositório. |

Os controles seguem a composição shadcn/Radix/Tailwind/CVA já presente na B-Boss. Não foi instalado um segundo tema shadcn concorrente. Marca, Status, Feedback, ContactDetail e as composições de produto são específicos desta entrega.

## Limites importantes

- Base clara provisória; não representa aprovação da marca final do Chama.
- Não foram trazidos módulos de agenda, financeiro, serviços, autenticação ou regras de barbearia.
- A lista do entregador é persistente, não modal. Vaul 1.1.2 não encaminha `modal` para seu Dialog interno; um contexto Radix não modal explícito mantém o conteúdo principal acessível. Gesto e expansão continuam sob o contexto do Vaul.
- Os contatos são fixtures locais. Nenhuma notificação, ligação ou confirmação externa é executada pelos testes.
- A auditoria automática de acessibilidade complementa a inspeção visual e de teclado; não substitui homologação com usuários.

## Reconstrução do solicitante — 16/11/2026

A referência arquitetural posterior foi o checkout local B-Boss em `c88dee28c0b56e6f3fb91a08c1dbac6319ac37f6`. A [arquitetura atual](../../docs/architecture/README.md) distingue essa revisão do reuso original acima. UI agora expõe primitives/forms/composites, dados têm pacote próprio e os assets pertencem a `@chama/assets`. Não se copiaram políticas de cache/retry, providers globais ou regras do negócio doador. A loja usa a marca final escura; entregador/admin preservam sua apresentação anterior.

## Tabela, filtros e toasts do solicitante

Na mesma revisão `c88dee28c0b56e6f3fb91a08c1dbac6319ac37f6`, foram lidos `responsive-crud-data-table`, `pagination`, `crud-table-filters`, `filter-toolbar`, `text-filter`, a família `toast` e `contexts/toast-provider`. A composição responsiva e controlada da tabela, chips/limpeza, seleção de colunas e o padrão de notificações com ação foram adaptados aos tokens Chama. A base `DataTable`/`DataPagination` iniciada na frente paralela do admin foi reaproveitada mantendo a API existente; somente a loja adota os novos recursos nesta entrega.

Os toasts preservam a assinatura de cartões, ícone de tipo, ação e duração da referência, com Radix para acessibilidade e relógio próprio com cleanup, pausa por foco/hover e movimento reduzido. Nenhuma dependência de execução da B-Boss, código de negócio, tradução ou credencial foi incorporada. A [API compartilhada](README.md) documenta o uso futuro pelo admin.
## Tema opcional da marca · 16/11/2026

`@chama/ui/brand-theme.css` acrescenta claro/escuro sob `data-chama-theme`, com valores escuros conciliados com os tokens canônicos de `@chama/assets` e fontes locais sob OFL. A Central é o primeiro consumidor; os apps mantêm os estilos existentes. Brand preserva o padrão e acrescenta `variant="approved"`. Button/MetricCard acrescentam atributos de apresentação para o tema opcional. [Contrato e evidências](../../docs/entrega-chama/central-marca.md).

## Correção: port direto da família CRUD e toast — 16/11/2026

A entrega anterior desta seção adaptava os padrões e recriava componentes simplificados; não usava as implementações originais de tabela/filtros/toast. A correção aprovada porta os módulos inteiros do checkout local em `c88dee28c0b56e6f3fb91a08c1dbac6319ac37f6`, sem afirmar atualização do remoto. O [manifesto](bboss-port.json) identifica cada origem/destino, SHA-256 original/final e adaptações.

Agora o solicitante usa diretamente `ResponsiveCrudDataTable` → `OptimizedTable`/`CrudMobileList`/`CrudPagination`, `TableSort`, `CrudTableFilters`, `TextFilter`, `Funnel` e a família original de toast com seu provider. Primitivas Table, Popover, Command, Checkbox, Switch, Select, Badge, Separator e Dialog e wrappers de Motion acompanham esses módulos. Preservam-se composição, estados, busca de opções, modos de seleção, expansão e APIs da origem.

As diferenças são imports locais, Radix já instalado, tokens Chama, textos em português e correções necessárias de acessibilidade, movimento reduzido e timers. A tabela recebe estado controlado de colunas, caption, tamanhos de página e slot de vazio. Vibração foi retirada, sem instalar hooks da B-Boss. Não há credenciais, serviços ou regras do produto doador. O único pacote novo é cmdk, usado pela implementação original do filtro. Adaptadores antigos delegam aos módulos portados e preservam consumidores externos ao solicitante.

Esta revisão substitui a afirmação anterior sobre toast Radix e fechamento automático por ação: o toast usa Motion e região live do original; o consumidor fecha por ID quando necessário. [Contrato atual](README.md), [validação e limites](../../docs/entrega-chama/bboss-components.md).

## Ação de instalar o PWA · Entregador

Consulta de código na B-Boss local, revisão `c88dee28c0b56e6f3fb91a08c1dbac6319ac37f6`, sem afirmar atualidade do remoto: `apps/client/src/shared/lib/pwa-deferred-install.ts` (SHA-256 `d3f16ae26d9ca59cb0c7bbdf87b3ab433e9934a7b96c8ffd9accf552d2d48e8e`), `PWAProvider.tsx` e ação de instalação do perfil. A contribuição é capturar `beforeinstallprompt` uma vez desde a abertura e compartilhar o evento entre ações, consumindo-o no gesto do usuário.

O Entregador adapta esse padrão em `src/InstallApp`, sem importar a B-Boss ou adicionar dependência. O botão fica no drawer do QR e na orientação inicial do iPhone; não foi copiado o banner automático, temporizador ou lógica de perfil/autenticação. A captura atende navegadores elegíveis também no desktop, bloqueia chamadas concorrentes e reconhece `appinstalled`, display standalone e `navigator.standalone`. As instruções de iPhone ficam no mesmo drawer. [Recorte e testes](../../docs/evidence/courier-push/install-action/README.md).
