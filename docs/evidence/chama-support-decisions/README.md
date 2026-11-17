# Apoio no backlog e tabela de decisões · 17/11/2026

Correções solicitadas por Gabriel após a reconciliação de notificações. Base integrada: `fd5059b02490bf0a8c9836775492bfe81cb7bde2`. A publicação altera somente a Central; os quatro apps embutidos conservam os arquivos da publicação observada antes da troca, sem reiniciar ou alterar a API.

## Correções

- “Apoio e ciência” foi retirado de Experiência de uso e incorporado à ficha B04, sob “Apoio e ciência · em backlog”. Diagramas F03, conteúdo histórico, relações, PDF, originais e fonte foram preservados; a nota distingue especificação de funcionalidade implementada. Links F03 apontam para B04; a URL antiga redireciona e conserva o fragmento do diagrama.
- A tabela de decisões importava `docs/product/rules.md`, que passou a ser apenas um índice para a fonte vigente. A extração antiga descartava silenciosamente todas as linhas. Agora lê `regras.md` da raiz e apresenta P01–P04, com decisão e fundamento. Ênfases são renderizadas pelo componente existente. Fonte ausente, incompleta ou duplicada impede o build em vez de produzir tabela vazia.
- Testes cobrem a fonte real e as falhas de extração; a navegação verifica que o apoio planejado pertence ao backlog. Não há mudança de domínio ou dos contratos dos apps.

## Validação

Tipos, lint, 31 testes da Central, build, inventário técnico e fronteiras aprovados. O navegador confere quatro combinações (390/1440 px e temas claro/escuro), as quatro linhas preenchidas, ausência do antigo item no menu, redirecionamento, fragmento F03, links de subfluxo e downloads. As capturas da tabela são inspecionadas; evidências locais e públicas são registradas após a conferência.

Skills utilizadas: `pandora-playwright`, `vercel:react-best-practices`, `vercel:verification`, `vercel:deployments-cicd`, `vercel:vercel-cli` e `vercel:access-protected-vercel-deployment`. A composição reutiliza componentes e estilos existentes; não há nova direção visual, serviço contratado ou pesquisa com usuários.

## Publicação conferida

Fonte limpa `3e089d6b09f895293abc53737775934c100f795c`, integrada à main. O candidato `dpl_J3LnGog9EkNwAeBsQS3tARFNt9GZ` foi preparado sem promoção automática e seus 1.815 arquivos foram comparados à montagem local, além de HTML e release por HTTP autenticado: [conferência do candidato](stage-verification.json). Os mesmos arquivos foram promovidos.

A [leitura HTTP pública](public-http.json) confirmou HTML e revisão exatos no domínio canônico. O [navegador público](public-browser.json) aprovou as quatro combinações de tamanho e tema, sem erros de página ou overflow: quatro decisões com conteúdo, B04, ausência do menu antigo, redirecionamento simples e com fragmento, F03, subfluxo e dois materiais de origem. A verificação não cria contatos nem inscrições de push.

Os [222 arquivos dos quatro apps embutidos](retained-apps.json) conservaram os bytes da publicação anterior observada (`dpl_EypUvcKxXKmMcwbGSVR8KjQsJEEG`). Os destinos independentes e a API não foram publicados ou reiniciados por esta tarefa. Assets imutáveis anteriores foram mantidos para páginas abertas. A publicação usa os recursos/cotas existentes; não houve contratação nem apuração de custo incremental.

Destinos: [Decisões](https://chama-central.vercel.app/product/decisions), [Apoio e ciência na B04](https://chama-central.vercel.app/product/backlog/apoio-operacional#apoio-ciencia) e [endereço antigo compatível](https://chama-central.vercel.app/patterns/operational-support).
