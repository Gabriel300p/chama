# Retomada e acabamento do Entregador

A revisão atende aos relatos de estado antigo após inatividade e aos ajustes visuais pedidos por Gabriel. A retomada consulta contatos e configurações, renova SSE e usa o skeleton durante a reconciliação. Leitura de avisos e seleção continuam na mesma operação; gestos e drawers são recriados. Não há regra de trinta segundos nem fila de confirmações.

Os avisos de tempo voltaram ao drawer com leitura própria. A entrada por push é consumida uma vez e o aviso antigo pode ser fechado. Saudação menor, ícones de 20 px em botões de 48 px separados por 12 px, card sem borda e referência completa do pedido em layouts estreitos.

Fundos alinhados à referência do Admin publicado, inspecionada visualmente: #101112, #17191b e #252729. [Origem e contribuição](admin-reference.json). O refinamento está em [capturas e oito casos locais](final-style/report.json). Tipos e lint passaram; os 46 testes de lógica e as fronteiras foram verificados na implementação da retomada. A checagem Axe do drawer voltou a passar após ajustar o contraste do texto de confirmação na nova paleta.

O primeiro deploy e seus seis casos públicos ficam preservados em public-v1. O recibo final identifica a publicação seguinte, feita a partir de fonte limpa. A API existente e os dados públicos não são reiniciados nem alterados pelos testes; as falhas e pedidos longos são controlados nas respostas do navegador de QA. Nenhum serviço pago novo. A reprodução física no celular de Gabriel continua distinta da automação em viewport móvel.


Publicação final verificada: [recibo](public-final/publication.json), [seis casos no destino público](public-final/report.json) e [hashes dos arquivos servidos](public-final/readback.json). Origem limpa 956c84f; implementação integrada na frente do Entregador em 9c5df32. A comparação confirmou os mesmos 26 arquivos de código alterados na frente consumidora, preservando sua base de demonstração pendente.


## Header e instalação direta no celular

Correção posterior ao feedback de Gabriel: header e skeleton usam o mesmo grupo de ações. Os botões coincidem em tamanho, espaçamento e posição em 320/390/768 px, inclusive quando o PWA já está instalado. O layout também mantém o grupo alinhado antes da fonte terminar de carregar.

No celular, tocar no ícone chama a instalação nativa disponível, sem abrir o drawer ou pedir um convite. Recusa e indisponibilidade mantêm orientação curta no header; iPhone usa instruções de Tela de Início. O desktop preserva QR e instalação pelo drawer. [Cinco cenários de navegador](mobile-install/report.json), [tipos, lint e 31 testes](mobile-install/checks.log) e [fronteiras](mobile-install/boundaries.log). As chamadas de instalação são controladas em QA; instalação física é uma validação separada.
