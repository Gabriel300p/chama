# Admin · rolagem, tabelas e estados vazios · 18/11/2026

Pedido de Gabriel: corrigir dois scrolls, remover “Ordenar por” e “Direção”, CSV somente com ícone no responsivo, dashboard inicialmente em 30 dias e novos estados vazios.

Base remota confirmada pela API nativa GitHub: `9d0f4787e4c4a5d0a80d14c93b114e6cd4e17224`. O conector GitHub retornou Repository not found; a rota nativa já autenticada forneceu a revisão disponível localmente. Implementação em worktree isolada.

Referências inspecionadas: dashboard público atual e `docs/evidence/admin-v1/dashboard-desktop.png`. Contribuições: hierarquia dos painéis, superfícies escuras, Manrope/Bricolage e composição existente. A direção atual foi recuperada de `docs/design/README.md`: teal #164D49 e creme, com laranja pontual. O corpus foi consultado sem selecionar outra direção de mercado. O feedback “está muito preguiçoso” é específico dos estados vazios deste dashboard. A repetição da prancheta foi substituída por cinco ícones Phosphor duotone (volume, situação, loja, pendências e atividade), em composição vetorial decorativa; nenhum serviço de geração ou custo novo.

A tabela acessível oculta do gráfico tinha altura intrínseca de 450 px mesmo com `sr-only`, e escapava do contêiner para o documento (1.434 px numa viewport de 900 px). A ocultação agora envolve a tabela em um elemento adequado, e shell/rolagem contêm seus descendentes posicionados. Conteúdo acessível mantido. Conferência depois: documento de 900 px e apenas `admin-scroll` com rolagem vertical.

Ordenação pelos cabeçalhos preservada no desktop. Exportação compacta usa o comportamento já existente do componente ExportCsv, com nome acessível e rótulo visível a partir de 640 px. Contatos e diretórios mantêm seus próprios padrões de período; o dashboard usa 30 dias quando o período não é especificado e respeita links explícitos Hoje/7 dias/30 dias.

Validação: tipos e lint de Admin/UI, 37 testes do Admin, 30 da UI, build do Admin e fronteiras. Navegador gerenciado com sandbox: 390/1440 px; ausência de controles extras nas três consultas; CSV com texto oculto apenas no celular; download real de CSV; ordenação pelo cabeçalho; abertura/fechamento do detalhe; 30 dias na entrada e Hoje por URL explícita; documento sem overflow vertical/horizontal nas telas verificadas. [Estados vazios no desktop](empty-desktop.png). O build mantém avisos prévios de chunk grande e imports dinâmicos ineficazes.

Publicação e leitura do destino serão registradas após a entrega.
