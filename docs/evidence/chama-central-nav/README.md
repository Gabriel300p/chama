# Central · ícones por seção e link da landing

Gabriel corrigiu a revisão anterior: “Deixe os icones apenas para as sessões, cada pagina não precisa” e “Agora o landing page ficou muito aparente, deixe como link no fundo da navbar”. Escopo: navegação da Central.

Os ícones permanecem nos grupos e subseções; os links de página, inclusive Visão geral, usam apenas texto. O link da landing está após todos os grupos, no rodapé da barra lateral, sem card, ícone ou fundo colorido. No desktop, o rodapé ocupa o espaço inferior disponível; menus maiores continuam roláveis. No celular, fica no final do menu. O indicador da página ativa, teclado, estado dos grupos e movimento reduzido permanecem.

Verificação: tipos, lint e build de Docs passam. O runner existente foi atualizado para o novo contrato de navegação: seis larguras, dois temas, 13 verificações e nove auditorias Axe sem violações; leitura por teclado, menu móvel, histórico e redirects também passam. Capturas locais de desktop escuro e menu móvel claro foram inspecionadas. [Acabamento](local.json), [leitura](reading.json).

A publicação parte da Central `59197259e0d9df7a09f285a03a064637e290bf7e`, cujo artefato foi recuperado da saída local já conferida no provedor e no domínio. O guard compara o objeto de release inteiro. O builder atualiza apenas Docs, preservando por SHA-256 todos os arquivos dos quatro apps e do kit. A árvore compartilhada com trabalho concorrente permanece intocada. A revisão factual final segue na [continuidade](../../entrega-chama/central-consolidacao.md).

Os resultados de publicação e conferência HTTPS serão acrescentados após a promoção.
