# Central · restaurar os cards dos apps

Pedido de Gabriel: “Os cards dos apps da home deixe como estava”. Restaurado apenas `apps/docs/src/AppCards/index.tsx`, idêntico ao arquivo da revisão `66c737cb3c42bfe79fda2a9e2951fb61ce076ae0`: fundos neutros, bordas/textos e seta anteriores. A nova distribuição de verde/creme permanece nos demais componentes. Referências já inspecionadas: [home anterior clara](../chama-central-colors/central-before.png) e [home anterior escura](../chama-central-text/public-home-dark-1440.png).

A publicação parte do artefato público `b0094d21a5f4814c32536d966fba9aef6d7b98e6`, preserva apps/kit e mantém os dois endereços. A alteração não acrescenta dependências, imagens ou comportamento. A conferência de cores, links, imagens, temas e responsividade dos três cards fica nos recibos desta entrega.

Publicada e conferida em [chama-central.vercel.app](https://chama-central.vercel.app), fonte `ee2391c0891c9abac7c0d67493768a3c268b49c8`, implantação `dpl_AkXroVswtUD8ArhAMbbxvUwYme3b`. O endereço anterior serve o mesmo artefato. [Recibo de publicação](publication.json): tipos/lint e build passam, 1599 arquivos enviados e 104 respostas públicas comparados aos bytes esperados; apps e kit idênticos à base. O blob do componente é exatamente o anterior.

[Browser público](browser.json): oito verificações em 320/390/768/1440px, nos dois temas, e quatro auditorias Axe sem violações. Cores neutras dos cards, laranja das ações, destinos dos três apps, imagens e ausência de overflow foram conferidos; o título da home conserva o papel editorial verde/creme. Capturas inspecionadas: [escuro desktop](home-dark-1440.png) e [claro móvel](home-light-390.png). A mesma conferência passou no artefato antes da promoção.
