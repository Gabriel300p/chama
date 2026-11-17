# Foco da lista e fechamento do histórico — 17/11/2026

Pedido de Gabriel: mover imagem e informações um pouco à direita no item em foco,
após a retirada do padding à esquerda, e oferecer um fechamento simples no topo
do carrossel de conversas anteriores.

Referência inspecionada: Entregador publicado em `chama-entregador.vercel.app`,
release limpa `4ca52c634f4b6515deb57ca863c002ad676ddbf3`. A captura `before-390.png`
orienta a preservação das superfícies cinza, hierarquia e composição atuais;
o estado selecionado tinha padding inicial de 0 px. Sem nova direção estética.

A linha ativa recebe 12 px à esquerda, com transição curta e movimento reduzido;
as demais mantêm o alinhamento atual. O topo do histórico oferece “Fechar” + X,
sem contorno decorativo, em área de toque de 44 px. Os dois caminhos de fechamento
usam a mesma desmarcação e preservam os registros. O cancelamento por teclado
ocorre na captura do evento, antes de o Enter agendar o novo retorno. O foco no
título usa a montagem real do elemento após a saída do carrossel, sem temporizador.

Verificação local: tipos, lint, fronteiras, build e 31 testes existentes passaram.
`local-report.json` registra 320×568, 390×844, 768×1024 e 1440×1000, sem overflow
horizontal; recuo de 12 px, botão de 44 px, fechamento por clique e Enter, foco no
conteúdo vazio e fechamento original pela linha. A navegação seguinte foi
conferida nas três telas mais altas. Em 320×568, a lista sticky existente cobre
a seta abaixo da viewport; esse comportamento anterior não foi alterado.

Uma resposta de contatos controlada somente no navegador conferiu o mesmo recuo
nas pendências, ausência do botão durante uma pendência e “Escolha uma conversa.”
ao fechar o histórico com pendências. Nenhuma escrita ou reinício da API real.
Capturas finais de 390 e 320 px foram inspecionadas. Não é validação em aparelho
físico nem pesquisa de usabilidade. Sem dependência, serviço pago ou custo novo.

Publicação e readback ficam registrados nesta pasta após a atualização.
