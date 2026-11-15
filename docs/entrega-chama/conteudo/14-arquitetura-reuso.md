# Arquitetura de referência e reaproveitamento

## Revisão atual · Marco 02 v0.5

[Consultar produto e arquitetura no Notion](https://app.notion.com/p/419e735a39f68136b531c5fa661f63e3). Padrão aprovado por Gabriel; novos diagramas, jornadas e matrizes para revisão. Textos e imagens v0.3 abaixo são referência da revisão anterior. A apresentação final permanece posterior.

**Entrega 02 · v0.3 · referência para engenharia futura; nenhum código de app alterado.**

## O que foi inspecionado

Chama: React 19, Vite, TanStack Router/Query, Tailwind 4, Zod, React Hook Form e shadcn/ui já presentes. `components.json` usa `radix-nova`, CSS variables e ícones Lucide. O piloto ainda é uma aplicação com rotas e estado de negócio compartilhado na aba; não são três builds independentes.

B-Boss: checkout local `bboss-monorepo`, revisão `d208b409e2e729cee8ccb68b6e4c9d8c2bc9acd6`, sem alteração pelo autor desta entrega. Nx confirmou apps e bibliotecas separados. Foram lidos pacotes UI, tema, hooks/serviços e providers do app administrativo/barbearia. A consulta estática comprova a organização do código, não teste funcional desses componentes.

## O que aproveitar

| Padrão observado | Evidência interna | Aplicação ao Chama | Adaptação necessária |
| --- | --- | --- | --- |
| Apps separados de pacotes | pnpm workspaces, Nx project views | Loja, entregador e Admin como entradas/builds próprios | Não importar um app dentro do outro |
| Primitivas e composições distintas | UI exporta primitives/composites/forms | Base shadcn e composições de contato | Não transportar cores/marca B-Boss |
| Providers por app | AppProviders e QueryProvider | Cada app cria seu runtime de tema e consultas | Não compartilhar singleton de seleção/cache entre apps |
| Tema configurável | ThemeProvider aceita storageKey | Chama com Sistema/Claro/Escuro | Namespace por app, sem copiar a chave padrão bboss-theme |
| Chaves de consulta por escopo | createCrudQueryKeys | Recorte por papel/participante e sessão | Invalidar consultas ao trocar identidade ou reiniciar cenário |
| Tabela desktop e lista móvel | ResponsiveCrudDataTable | Admin desktop responsivo e consulta móvel legível | Sem CRUD, seleção em massa ou paginação não requerida por acidente |
| Campo de telefone | PhoneInput e utilitários | Formatação/colagem e tipo tel | Escopo BR com DDD; não importar seletor de país sem necessidade |
| Camada de serviço isolada | Services/API exports | Transporte separado de domínio e apresentação | Mock em memória; não trazer auth, banco, upload ou pagamentos |

## Arquitetura alvo de referência

Três aplicações: **loja web desktop responsiva**, **entregador PWA orientado ao celular**, **Admin web desktop responsivo**. Compartilhar código e contratos sem compartilhar o estado de apresentação.

| Área | Responsabilidade | Dependência permitida |
| --- | --- | --- |
| Apps | Rotas, providers, configuração e composição das experiências | UI, domínio, contratos e cliente do mock |
| UI | Primitivas shadcn e composições reutilizáveis, sem acesso a dados | Tokens e utilitários de apresentação |
| Domínio/contratos | Solicitação, atendimento, apoio, disponibilidade, validações e eventos | Sem React ou detalhes de transporte |
| Cliente do mock | Consultas/mutações, erros e identificação da sessão | Contratos; sem controlar navegação |
| Serviço mockado | Dados operacionais e regras em memória | Contratos de negócio |
| Preferências | Tema por app e contato habitual por loja/navegador | Sem virar repositório de dados operacionais |

A organização apps/pacotes segue a referência B-Boss. O runner de workspace e o desenho de deploy serão definidos na fase de engenharia; esta entrega não instala Nx ou migra o repositório. Independência deve ser verificável por build e por uso simultâneo, não apenas por URLs diferentes.

## Percurso de uma consulta

Rota e filtros tipados → página e hook de apresentação → hook de consulta → cliente de serviço → mock → contrato de resposta → estado de consulta → componentes. Filtros pertencem ao contexto da experiência; dados remotos pertencem à consulta; abertura de detalhe e seleção são estado de apresentação.

## Percurso de uma ação

Ação explícita → validação → progresso → mutação → confirmação do mock → atualização/invalidação das consultas pertinentes → feedback e eventos. Não antecipar sucesso, não atender ao abrir o discador e não gerar eventos duplicados por tentativas repetidas.

## Cuidados para não copiar configuração inadequada

O QueryProvider observado na B-Boss usa cinco minutos de staleTime e desativa refetch no foco. Esses valores não devem ser adotados automaticamente para contatos recentes. O Chama precisa definir atualização/reconciliação ao retornar do discador e recuperar conexão. Repetir mutações automaticamente também exige proteção contra duplicação.

O ThemeProvider permite storageKey, mas outras preferências têm chaves próprias do produto doador. Adaptar o namespace de todas as preferências reaproveitadas e verificar mudança de tema do sistema; a leitura do código não prova seu comportamento em aparelhos.

## Contrato de isolamento

Seleção e saída de A não muda B; cada app possui QueryClient próprio; queries identificam sessão e participante; cache anterior não aparece como dado atualizado; tema por app; contato habitual por loja; servidor mock aplica vínculo e disponibilidade. Identidades fictícias não são autenticação nem garantia de segurança de produção.

## shadcn como base concreta

Button/IconButton usam Button; formulário usa Field/Input/Textarea; feedback usa Alert/Badge/Sonner; filtros usam Input/Select; confirmação usa Dialog/AlertDialog; lista inferior usa Drawer/Sheet como referência a validar no dispositivo; consulta usa Table e composições sobre TanStack Table quando necessário. Preservar semântica e contratos dos componentes, aplicando tokens Chama após definir identidade.

Documentação oficial consultada: [componentes](https://ui.shadcn.com/docs/components), [temas](https://ui.shadcn.com/docs/theming) e [tabelas](https://ui.shadcn.com/docs/components/data-table). Os nomes e arquivos efetivamente presentes foram conferidos no Chama; nenhuma biblioteca nova foi instalada.

## Evidência necessária na implementação

Builds independentes; testes de dependências; duas duplas e Admin simultâneos; troca de identidade sem vazamento de cache; preferência por app; envio e confirmação sem duplicação; falhas recuperáveis; teclado e leitor de tela; retorno do discador em aparelho. Isso complementa E01–E16, sem alegar execução agora.
