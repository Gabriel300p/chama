# Apoio no backlog e tabela de decisões · 17/11/2026

Correções solicitadas por Gabriel após a reconciliação de notificações. Base integrada: `fd5059b02490bf0a8c9836775492bfe81cb7bde2`. A publicação altera somente a Central; os quatro apps embutidos conservam os arquivos da publicação observada antes da troca, sem reiniciar ou alterar a API.

## Correções

- “Apoio e ciência” foi retirado de Experiência de uso e incorporado à ficha B04, sob “Apoio e ciência · em backlog”. Diagramas F03, conteúdo histórico, relações, PDF, originais e fonte foram preservados; a nota distingue especificação de funcionalidade implementada. Links F03 apontam para B04; a URL antiga redireciona e conserva o fragmento do diagrama.
- A tabela de decisões importava `docs/product/rules.md`, que passou a ser apenas um índice para a fonte vigente. A extração antiga descartava silenciosamente todas as linhas. Agora lê `regras.md` da raiz e apresenta P01–P04, com decisão e fundamento. Ênfases são renderizadas pelo componente existente. Fonte ausente, incompleta ou duplicada impede o build em vez de produzir tabela vazia.
- Testes cobrem a fonte real e as falhas de extração; a navegação verifica que o apoio planejado pertence ao backlog. Não há mudança de domínio ou dos contratos dos apps.

## Validação

Tipos, lint, 31 testes da Central, build, inventário técnico e fronteiras aprovados. O navegador confere quatro combinações (390/1440 px e temas claro/escuro), as quatro linhas preenchidas, ausência do antigo item no menu, redirecionamento, fragmento F03, links de subfluxo e downloads. As capturas da tabela são inspecionadas; evidências locais e públicas são registradas após a conferência.

Skills utilizadas: `pandora-playwright`, `vercel:react-best-practices`, `vercel:verification`, `vercel:deployments-cicd`, `vercel:vercel-cli` e `vercel:access-protected-vercel-deployment`. A composição reutiliza componentes e estilos existentes; não há nova direção visual, serviço contratado ou pesquisa com usuários.
