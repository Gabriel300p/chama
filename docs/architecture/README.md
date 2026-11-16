# Arquitetura do Chama — índice e histórico

A referência atual da demonstração pública é [Arquitetura da API e dos apps](public-demo.md), conferida em 16/11/2026. Ela distingue os releases de cada frontend, o processo público e os cenários locais.

As seções abaixo preservam o registro da integração e do preview privado. Descrições anteriores de configurações locais, salas por visitante ou ausência de push não devem ser usadas para caracterizar o público atual. O código compartilhado e os ambientes podem estar em revisões diferentes.

[Fechamento do Admin](admin-finalizacao.md): avaliação, engenharia reversa, SOLID, antes/depois e cobertura do teste prático.

[Avaliação e finalização do Entregador](entregador-finalizacao.md): exemplos antes/depois, estados, performance e validação.

# Arquitetura do Chama

[Entrega e evidências da reconstrução do solicitante em 16/11/2026](refactor-20261116.md).

[Fechamento do solicitante: tabela, filtros, CSV, toasts e evidências](../entrega-chama/solicitante-demonstracao.md).

[API de tabela, filtros, CSV e toasts compartilhados](../../packages/ui/README.md). O solicitante controla a consulta e sua URL; a UI recebe dados, estado e callbacks. Ação de sucesso usa `ToastProvider` no escopo do app; validações permanecem no formulário. Colunas opcionais ampliam a API da tabela iniciada no admin sem alterar os parâmetros existentes.

## Dependências e responsabilidade

| Módulo | Responsabilidade | Dependências internas |
| --- | --- | --- |
| Apps | Rotas, composição e providers por experiência | UI, data, domain, demo e assets conforme uso |
| UI | Primitivas, forms e composições de apresentação | Assets e config; nenhum serviço |
| Data | Consultas/mutações sobre ContactService | Domain |
| Domain | Contratos, schemas e cálculos | Nenhum runtime React |
| Mock | Regras e fixtures em memória | Domain |
| Demo | Cenários locais e controles de revisão | Domain, mock e data |
| Transport | Cliente HTTP/SSE e protocolo | Domain |
| API | Sessão única e endpoints HTTP/SSE | Domain, mock e protocolo de transport |
| Assets | Vetores, fontes e tokens aprovados | Nenhum runtime |
| Config | TypeScript, Biome e portas | Nenhum runtime |

`npm run check:boundaries` verifica esses limites. Não existem imports de um app em outro nem dependência de execução da B-Boss.

## Solicitante

`apps/loja/src/app` contém router, layout e providers. `features/requests` contém páginas, componentes, schemas, hooks e modelos puros. O módulo expõe sua API em `index.ts`; o app não precisa conhecer seus arquivos internos. Componentes não fazem transporte e os hooks de dados não importam fixtures.

Cada app cria seu próprio serviço e QueryClient. Consultas incluem runtime e loja; uma mutação invalida o runtime pertinente. No modo compartilhado, cada runtime assina o mesmo serviço por SSE e invalida suas consultas ao receber uma mudança. O serviço implementa `ContactService`; trocar o transporte não exige substituir controles ou formular regras dentro da UI. Os exports existentes de `@chama/demo` e `@chama/ui` continuam disponíveis para entregador/admin.

Rascunhos e contato editado vivem no provider da sessão, separados por loja. Navegar entre formulário e histórico não perde os dados; recarregar os remove. O envio mantém o contato, limpa referência/mensagem e mostra todas as pendências recentes primeiro. Duplicidade continua exigindo confirmação explícita e o serviço reconhece repetições da mesma operação.

## Estilos e assets

UI exporta `@chama/ui/primitives`, `/forms` e `/composites`. Variantes usam CVA e classes Tailwind com tokens semânticos. O CSS da loja contém apenas tema e base; não há uma camada de seletores para sobrescrever controles compartilhados.

Estilos específicos de entregador/admin vivem nesses apps. A ordem de camadas Tailwind é explícita nos arquivos de entrada. Documentação mantém seu próprio tema. `@chama/assets` é a fonte dos logos, fontes e tokens; `npm run brand:exports` prepara cópias de distribuição ignoradas em `output/brand-distribution`. O gerador do kit consome esses mesmos arquivos e nunca os reescreve, preservando fontes/licenças e arte aprovada.

## Referência B-Boss

Inspeção estática do checkout local `gabriel300p/bboss`, revisão `c88dee28c0b56e6f3fb91a08c1dbac6319ac37f6`: organização `app/features/shared`, providers por app, fronteiras públicas de funcionalidades, separação primitives/forms/composites, variantes CVA e chaves de consulta por escopo. Exemplos lidos: AppProviders, QueryProvider, StaffForm, staff-query-keys e primitivas Input/Button.

Foram adaptados os padrões de composição; não foram copiados singleton de QueryClient, retries de mutação, políticas de staleTime, auth, vibração, traduções ou regras de barbearia. Não se afirma que essa revisão local equivale ao remoto atual. npm, Nx, Biome e a identidade Chama foram preservados.

## Operação e limites

[Recuperação do legado](legacy-recovery.md). A frente de marca adicionou `apps/marca` durante esta execução; sua atualização foi incorporada e os caminhos foram adaptados, preservando composição e publicação próprias. Os links de preview atuais são preservados; nome antigo de serviço não identifica seu conteúdo. O acesso normal usa a API compartilhada em memória; apenas cenários explícitos ficam locais por aplicação. Sem autenticação ou banco durável. Web Push opt-in está publicado no Entregador; instalação e permissão no Android foram relatadas por Gabriel, com o ciclo físico de push e iPhone ainda em validação. [Serviço compartilhado e HTTPS](shared-service.md).

## Admin consolidado

O Admin organiza rotas/providers/layout em `app`, funcionalidades em `features` e composições comuns em `shared`. O provider de contatos mantém a entrada normal por HTTP/SSE; somente cenários conhecidos e explícitos usam a instância local. O reinício confirmado fica em Configurações; `/__demo` reúne cenários e um acesso aos ajustes. Atualizações de frontend não exigem reiniciar a API.

A consulta consome os componentes portados da B-Boss em `@chama/ui/composites`: tabela responsiva, cards, filtros pesquisáveis, busca, chips e paginação. O app controla filtros/ordenação/URL e fornece o conjunto já paginado. Todas as colunas e informações dos cards ficam disponíveis, com densidade padrão. A URL controla 10/25/50 registros por página, com padrão de dez; preferências antigas do navegador não são mais lidas. CSV usa o conjunto filtrado e ordenado inteiro com as colunas de dados visíveis, excluindo ações e identificadores técnicos. A UI não conhece serviços ou fixtures.

Disponibilidade e tempo visual de atenção são contratos próprios do domínio, com provider/hooks em data. No acesso normal, a API compartilha os ajustes da sessão e pausas bloqueiam novos pedidos da loja. Cenários explícitos mantêm o serviço local isolado. Rascunhos e Salvar/Descartar permanecem sob responsabilidade do Admin; sucesso usa toasts e falhas ficam no formulário. Formulário limpo acompanha o valor salvo recebido; edição local é preservada com aviso de atualização externa. Descartar restaura o último valor recebido. Escritas continuam sem controle de concorrência por versão.

`ContactService.reset` é uma capacidade opcional com modos `empty` e `examples`. `useResetPlatform` cancela leituras em curso, executa a mutação sem repetição automática e reconcilia consultas de contatos e operação, inclusive se a resposta se perder. O HTTP reutiliza `POST /api/demo/reset`; a apresentação não testa classes de transporte. Em Configurações, Ajustes da plataforma reúne atenção e reinício em linhas compactas, após o grid de lojas. [Entrega e validação](../entrega-chama/admin-platform-settings.md).


[Portfólio público](public-portfolio.md): Vercel Hobby, API dedicada e uma operação fictícia compartilhada entre dispositivos.
