# Central · menu acompanha a página

Gabriel relatou que um link em Produto levava à Engenharia, mas Produto continuava aberto e a seleção ficava escondida. A [reprodução pública](before.json) confirmou `/engineering/loja` selecionada, com Produto aberto e Engenharia fechada, na revisão `ee2391c0891c9abac7c0d67493768a3c268b49c8`.

O shell agora controla a expansão. Uma assinatura de `onResolved` acompanha mudanças de página concluídas pelo router; o reducer usa os metadados do destino para abrir somente seu grupo e sua subseção. Controles deixam de guardar estados locais independentes. A entrada inicial, links diretos e recarga continuam com todos os grupos fechados. Hash/query da mesma página preservam a exploração manual; voltar/avançar entre páginas acompanha o destino. No celular, a troca de página também fecha o menu externo. Backlog seleciona seu link pai.

O contrato foi conferido no código/tipos instalados do TanStack Router: o primeiro evento não tem `fromLocation`, e `pathChanged` distingue capítulos de hash/query. A assinatura retorna seu cleanup. Não há storage, heurísticas pelos rótulos ou efeitos de sincronização repetidos por botão. O capítulo de código/qualidade e os runners existentes foram atualizados para a regra atual.

Validação: tipos/lint, 17 testes Docs (sete cenários de expansão), fronteiras e build passam. [Browser local](local-browser.json): 12 verificações agrupadas e oito auditorias Axe sem violações, em desktop/celular e movimento normal/reduzido; entrada direta/redirecionada, Produto→Engenharia por link real do conteúdo, subseções, histórico, hash, home, backlog, leitura sequencial e reabertura móvel. [Leitura](local-reading.json): interação por teclado, histórico e menu móvel. O primeiro runner usava um link ausente na página específica de Button; passou a usar o link real da página de Select antes da execução válida.

A distribuição de cor, os cards neutros, as URLs e os apps permanecem. O [builder](build-public.mjs) parte da base pública verificada, exige árvore limpa e release inalterado, recompila só a Central e compara todos os arquivos dos apps e do kit. A confirmação do artefato e dos dois endereços será registrada nesta mesma entrega.

Uma segunda passagem, em telas de 390×844 e 1440×900, verificou a seleção realmente dentro da viewport. [Antes da correção](visibility-before.json), Select estava selecionado e seu submenu aberto, mas a linha ficava fora da área visível. O candidato `dpl_6UJJ9J1bt6veLz4dTAp8HZiMVgxe` não foi promovido. A revelação agora ajusta somente `scrollTop` da navegação, após a abertura do painel e ao reabrir o menu móvel. Não usa `scrollIntoView` para mover a página; abrir outro grupo manualmente não puxa a seleção de volta, pois o callback é restrito ao painel revelado.

[Verificação final de visibilidade](visible-selection-browser.json): 12 grupos de verificações e oito auditorias sem violações, com `toBeInViewport({ratio: 1})` para a seleção, movimento normal/reduzido e os mesmos fluxos. Tipos, lint e 17 testes passaram novamente após a correção.

## Publicação verificada

Publicado em [chama-central.vercel.app](https://chama-central.vercel.app), fonte `2744142e366044f5310418018640b43d2b68747d`, implantação `dpl_ESR8PmDHJaUVUqVcUUzpnsPatEMj`, READY e promovida. O endereço anterior serve o mesmo artefato. O commit posterior guarda os recibos sem alterar o runtime.

[Recibo de publicação](publication.json): o artefato exato passou em 12 verificações agrupadas e oito auditorias antes da promoção. Todos os 1687 arquivos estáticos enviados coincidem com os UIDs do provedor; 105 respostas públicas foram comparadas aos bytes esperados. Os dois releases coincidem com a fonte e as homes com o build. Apps e kit foram preservados byte a byte; a proteção do projeto não foi alterada nem foi criado bypass.

[Browser no destino público](public-browser.json): 12 verificações agrupadas, oito auditorias sem violações e nenhum erro, nos dois modos de movimento e em desktop/celular. A seleção fica inteiramente na viewport após as trocas de grupo/subseção, histórico e reabertura do menu; entrada/recarga continuam fechadas. Capturas inspecionadas de Produto→Engenharia: [desktop](engineering-1440-reduce.png) e [celular](engineering-390-reduce.png).
