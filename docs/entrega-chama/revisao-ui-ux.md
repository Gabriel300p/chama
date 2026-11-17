# Revisão UI/UX · Chama

> Registro de etapa histórica. Decisões, comandos e verificações abaixo correspondem à revisão indicada; consulte a [entrega consolidada](../entrega-final/README.md) para o estado atual.

Implementação do escopo aprovado em 15/11/2026. A direção da interface é clara, acolhedora e voltada a pessoas não técnicas. Esta revisão está pronta para avaliação visual; não representa homologação com usuários nem aprovação da marca definitiva.

## Resultado por público

| Público | Entrega |
| --- | --- |
| Loja | Web desktop responsiva. Referência e mensagem como campos principais; telefone/nome resumidos e editáveis; até três pendências na entrada; histórico separado com busca, situação e paginação. Rascunho preservado ao navegar entre formulário e histórico. |
| Entregador | Leitura de um contato em destaque. Lista inferior persistente com gesto, botão e acesso por teclado. Confirmação explícita, estados de chegada/erro/vazio, contexto preservado ao receber outro contato e histórico com carregamento incremental. |
| Operação | Dashboard próprio, contatos em página separada com indicadores do conjunto filtrado e atividade consultável. Períodos Hoje/7/30 dias sobre fixtures de trinta dias. Busca e filtros persistem na URL. |

## Critérios visuais e interação

Manrope local, fundo #F7F8FA, superfície branca, texto #20252B e secundário #596273. Coral #F16B50 reservado à ação principal, com texto escuro. O contraste calculado entre ação e texto é aproximadamente 5,1:1. O verde identifica confirmação; erros têm texto explícito, não apenas cor.

| Before | After | Why |
| --- | --- | --- |
| Tema escuro denso, caixas e sinais concorrentes | Direção clara, menos superfícies aninhadas e maior espaço entre grupos | Facilitar a localização da tarefa principal. |
| Todos os dados do retorno expostos no formulário | Telefone/nome em resumo com “Alterar” | Reduzir a quantidade inicial de campos sem esconder onde o retorno acontecerá. |
| Histórico misturado à solicitação | Pendências resumidas na entrada e página “Meus contatos” | Separar pedir retorno de consultar solicitações. |
| Lista inferior com muitos detalhes em cada linha | Referência, espera e seleção visível; mensagem completa no destaque | Evitar leitura duplicada em uma tela pequena. |
| Indicadores junto da mesma listagem administrativa | Dashboard próprio e indicadores associados aos filtros na consulta | Distinguir visão da operação e investigação de contatos. |
| Transições genéricas | Propriedades explícitas; toque 120ms, conteúdo 180ms, gráfico 220ms, painel 320ms | Dar resposta ao gesto sem animar toda a página. |
| Painel expandido com final da lista fora do viewport | Compensação da translação de 8dvh no espaço inferior do painel | Manter “Ver mais contatos” alcançável em históricos longos. |
| Foco perdido ao recolher a edição do telefone | Foco devolvido ao botão “Alterar” | Manter continuidade para navegação por teclado. |

A preferência de movimento reduzido remove deslocamentos do Framer Motion e reduz as transições CSS. O Vaul é o único responsável pelo transform da lista. A duração foi ajustada sem sobrescrever `transition: none` durante o arraste.

## Base técnica

Nx/npm com apps independentes e pacotes locais de UI, domínio, demonstração e configuração. Componentes shadcn/Radix/CVA aproveitados da B-Boss; [inventário de origem e adaptações](../../packages/ui/REUSE.md). Framer Motion para transições pontuais e Recharts para a série de volume. Não há dependência do checkout da B-Boss.

O painel usa a data de criação do contato para definir o conjunto do período. “Hoje” começa à meia-noite em America/Sao_Paulo; 7/30 dias incluem o dia atual. A média conta somente conversas confirmadas com horário de confirmação e distingue zero minuto de ausência de dados. Os indicadores da listagem usam todos os resultados filtrados, independentemente da página visível. A atividade filtra pela data do evento.

## Skills utilizadas

- `nx-workspace`: descoberta e execução dos checks por projeto.
- `browser-qa` e `playwright`: inspeção visual, navegação real, teclado, auditoria automatizada e evidências.
- `vercel:react-best-practices`: revisão de componentes, estado derivado e separação de responsabilidades.
- `impeccable`, instalada de `pbakaus/impeccable`: hierarquia, densidade e consistência. O motor de contexto não concluiu o download; foram lidas diretamente as instruções e aplicada a alternativa prevista pela skill, usando o escopo aprovado.
- `emil-design-eng`, de `emilkowalski/skills`: feedback de toque, curvas, duração e movimento reduzido.
- `web-design-guidelines`, de `vercel-labs/agent-skills`: foco, formulários, nomes acessíveis, contraste e comportamento responsivo.

As três skills foram usadas no ambiente local. O repositório guarda apenas [suas origens e commits exatos](../../.agents/skills/sources.json), sem copiar as instalações. Instalar uma skill não substitui inspeção do resultado; os fluxos foram executados no navegador.

## Evidências e reprodução

[Comparativo de antes/depois e vídeos curtos](../evidence/chama-ui-review/index.html). As imagens “antes” foram preservadas antes da mudança; as imagens “depois” vêm dos apps executados localmente. Os vídeos mostram interações com animação normal; os testes de acessibilidade usam movimento reduzido.

- `npm run typecheck`, `npm run lint`, `npm test`, `npm run check:boundaries` e `npm run build`.
- `npm exec nx -- run quality:legacy-check`: tipagem e testes do piloto preservado.
- Com o preview iniciado: `CHAMA_QA_PORT_OFFSET=100 npm run test:e2e`.
- `npm exec nx -- run quality:record-review`: grava os três percursos e verifica também duração do painel e movimento reduzido.

Resultado final: **22 testes unitários** (6 de domínio, 6 do serviço local e 10 do piloto preservado), **10 grupos de navegador**, **16 auditorias Axe sem violações A/AA** e **3 vídeos concluídos**. Tipagem, lint, build e limites entre aplicações passaram. Nenhum erro de console ou recurso HTTP foi registrado nas seis rotas de produto inspecionadas. [Resumo dos checks](../evidence/chama-ui-review/checks.json).

O [relatório de navegador](../evidence/chama-ui-review/after/report.json) e o [relatório dos vídeos](../evidence/chama-ui-review/videos/report.json) registram a execução efetiva. Auditorias Axe por tela estão na mesma pasta das capturas. Viewports: loja 1440/1024/390px; entregador 390×844 e 360×740; admin 1440/1024/390px. Os testes cobrem fluxo válido, validação, duplicidade, foco ao fechar, mensagem longa, gesto, chegada de novo contato, paginação, filtros/URL, média e limites de períodos.

## Limites e próximos marcos

Dados locais e independentes por aplicação; recarregar reinicia a demonstração. Não houve integração de backend, envio de notificações, autenticação, instalação PWA, deploy ou sincronização entre perfis. A marca definitiva permanece em trabalho separado. Apoio do admin e pausa da loja seguem como ideias de backlog.

A auditoria automática não equivale a certificação de acessibilidade ou teste de usabilidade com pessoas. A avaliação seguinte deve observar se loja e entregador encontram a próxima ação sem orientação e validar a interface em um telefone físico. O build do admin ainda sinaliza chunk acima de 500KB minificado (cerca de 257KB gzip nesta revisão); dividir o carregamento dos gráficos é uma melhoria antes de produção.
