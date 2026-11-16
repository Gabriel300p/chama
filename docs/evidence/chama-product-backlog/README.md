# Backlog e evoluções · evidências

## Revisão local

Tipos, lint e build de `docs` passaram; fronteiras passaram em 379 arquivos. Build mantém o aviso anterior de chunk principal acima de 500 kB. A nova página é carregada por rota.

[Relatório do navegador](local-browser.json): temas claro/escuro em 390 e 1440 px, cinco pedidos, expansão por Enter/Espaço, quatro auditorias Axe A/AA sem violações com todas as fichas abertas, ausência de overflow, âncoras de capítulo e item, foco após navegação, menu móvel, anterior/próximo, links de Decisões e Entrega atual e histórico do navegador. Regressão de visão de produto, jornada, critérios, processo e uma etapa da apresentação. Sem erros de página ou recursos no recorte executado. Chrome com sandbox ativo via launcher existente sob usuário sem privilégios.

Capturas inspecionadas: [claro/desktop](light-desktop.png) e [escuro/celular](dark-mobile.png). A abertura preserva a hierarquia e o índice da Central; as fichas usam títulos neutros, origem identificada, espaço entre itens e resumo expansível. Capturas não comprovam movimento ou benefício de uso.

Os primeiros ensaios encontraram uma suposição inválida do roteiro sobre navegação na mesma URL com hash e um servidor de preview encerrado; o roteiro e o processo foram corrigidos. O isolamento de dependências recebeu instalação própria para que os imports e a varredura Tailwind usem este checkout. O relatório vinculado corresponde à revisão posterior a esses ajustes.

Revisão React com `vercel:react-best-practices`: página estática, dados derivados sem efeitos ou estado duplicado, carregamento por rota, componentes separados, controles nativos de teclado e tipos explícitos. Sem alteração dos contratos operacionais.

## Reprodução e publicação

O [roteiro de navegador](browser-check.mjs) aceita `CHAMA_BACKLOG_ORIGIN` e `CHAMA_BACKLOG_OUTPUT`. Usa dependências do projeto e o launcher sandbox existente do host; ajustá-lo ao launcher aprovado em outro ambiente.

[Preparação do artefato](build-public.mjs): confere a revisão pública-base `5744ceb661b44e042576061d0158d171c3ee9cfa`, copia seus arquivos estáticos, gera apenas a Central com `VITE_PUBLIC_DEMO=true` e sobrepõe os arquivos novos, preservando assets antigos para páginas abertas. Compara recursivamente os hashes de Loja, Entregador, Admin e Marca; interrompe se qualquer app diferir ou se a árvore de origem não estiver commitada. `release.json` identifica a revisão documental e a revisão dos apps retidos.

Usar o fluxo Vercel existente com configuração local derivada de `vercel.json`, `installCommand: true` (dependências já instaladas) e `buildCommand: node docs/evidence/chama-product-backlog/build-public.mjs`, mantendo projeto `chama-portfolio` e escopo `gabriel300ps-projects`. Construir produção, publicar com `--prebuilt --prod --skip-domain`, validar o candidato e promover o mesmo deployment. Não altera processos, API, outras frentes ou infraestrutura.

Leitura do domínio permanente e resultado da publicação serão registrados nesta pasta após sua conclusão. Sem contratação; há consumo das cotas e recursos existentes. Pesquisa e validação em celular físico não foram realizadas nesta tarefa.
