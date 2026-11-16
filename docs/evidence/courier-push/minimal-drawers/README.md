# QR em gaveta, histórico e permissão na entrada

Recorte solicitado por Gabriel em 16/11/2026: simplificar o QR, eliminar ações
extras, padronizar foco entre listas e oferecer notificação ao entrar no PWA ou
navegador. A implementação permanece no preview privado de push.

Referências inspecionadas: captura anterior
[`../qr-relocation/flow/invite-1440.png`](../qr-relocation/flow/invite-1440.png) e
gaveta de notificações do próprio Entregador. A primeira identifica o excesso de
ações que o pedido remove; a segunda fornece superfície escura, handle, overlay,
raio e movimento. Mantidos Manrope/Bricolage, hierarquia curta e teal nos estados
já definidos pela marca. Não houve redesenho do restante do produto.

O QR agora usa ícone cinza em círculo de 48 px em todos os tamanhos. A gaveta
mostra explicação curta e cópia dentro do campo. Sem download, diálogo secundário
ou geração manual; o link expira e se renova enquanto a gaveta está aberta.
As listas usam o mesmo componente de foco e animação. O histórico completo entra
no carrossel, independentemente da paginação da lista.

Ao entrar, a interface oferece a permissão em uma gaveta curta. O pedido nativo
acontece no toque em “Permitir notificações”, necessário para iOS. Permissão
existente reconecta sem novo prompt; recusa não cria credencial. O navegador do
iPhone recebe instrução de instalação, sem botão de download ou segundo diálogo.
O QR é opcional para ativar a entrada direta.

## Validação

- Tipos e lint do Entregador; 14 testes; fronteiras entre apps e pacotes.
- [QR e entrada](qr/report.json): círculo em 320/390/768 px, cópia real pelo
  clipboard, fechamento/foco e renovação ao reabrir; duas análises Axe.
- [Fluxo](flow/report.json): ativação direta, quatro conversas anteriores no
  carrossel e mesmo foco das pendências, criação pela Loja, toast/inbox, link sem
  confirmação automática, lembrete único e confirmação explícita, estado atual
  de aviso confirmado/expirado; duas análises Axe.
- [Acesso](access/report.json): recusa única, navegador iPhone e PWA com permissão
  já concedida; uma análise Axe.
- [Destino privado](live/readback.json): artefato servido comparado por SHA-256,
  cópia e layout reais, entrada em outro contexto e escopo do worker. API e
  configuração do Admin preservadas, sem reinício.

Capturas do QR e do foco foram inspecionadas. A QA usa Chrome com sandbox e
inscrição/provider controlados. O Service Worker é real; isso não demonstra
entrega física, instalação real ou exibição na tela bloqueada de Android/iPhone.
As capturas privadas ocultam o QR/link temporário. Nenhum serviço pago foi criado.
