# Histórico, drawers e estado vazio — 16/11/2026

Pedido de Gabriel, restrito ao Entregador: corrigir scroll desnecessário do drawer,
manter foco ao trocar cards, desmarcar ao tocar novamente na conversa, incluir
scroll infinito com cuidado de performance e melhorar espaço/entrada do empty
state, sem seção de pendências quando não existirem pendências.

Referências reaproveitadas e inspecionadas: composição atual em
[`../minimal-drawers/flow/history-carousel.png`](../minimal-drawers/flow/history-carousel.png)
e gaveta de notificações já usada pelo produto. A primeira preserva a hierarquia
Manrope/Bricolage e o foco cinza; a segunda preserva handle, overlay e movimento.
A ilustração existente foi mantida. Não foi criada outra direção visual.

## Implementação

- O `overflow` fica no corpo dos drawers, com `min-height: 0`. O Content não rola a
  extensão `::after` que o Vaul adiciona abaixo da tela. Em tela baixa, apenas o
  conteúdo que não cabe tem rolagem; handle, título e fechar permanecem acessíveis.
- O histórico carrega blocos de 20 por IntersectionObserver. TanStack Virtual
  limita os elementos montados à área próxima da janela; o item selecionado e o
  item com foco de teclado continuam montados. Chaves e alturas são medidas por
  identidade, incluindo o crescimento de “Em foco”. O carrossel mantém todo o
  histórico e apenas quatro cards visíveis, mais a eventual transição.
- A troca pelo carrossel inclui a linha ativa mesmo além do bloco atual. Tocar
  nela novamente limpa a seleção; a volta usa saída/entrada suaves. Se ainda há
  pendências, o texto convida a escolher uma conversa, sem afirmar que está tudo
  em dia. Ao confirmar a última, a próxima solicitação continua entrando normalmente.
- A seção de pendências deixa de existir quando sua contagem é zero. Empty state
  recebe mais padding e anima a ilustração/texto juntos, depois de decodificar a
  imagem, com respeito a movimento reduzido. Preload antecipa a imagem.

## Verificação

- Tipos, lint e 14 testes do Entregador passaram; fronteiras de apps/pacotes
  conferidas. Não houve mudança na API, em contratos ou no agendamento de push.
- [Layout](layout/report.json): imagem deliberadamente atrasada não aparece após
  o texto; composição conjunta, padding e ausência da seção vazia. Drawer sem
  scroll extra em 390×844 e 1440×1000; conteúdo acessível em 320×568. Duas análises
  Axe sem violações nos estados registrados.
- [Interação](interaction/report.json): navegação até a 23ª conversa, foco único
  e desmarcação por clique/teclado. [Gesto](gesture/report.json) verifica a troca
  com movimento normal e a volta ao estado vazio.
- [Performance](performance/report.json): scroll infinito com mil registros
  sintéticos. O relatório registra blocos carregados e máximo de linhas montadas;
  isso mede o DOM, não FPS ou experiência de usuários reais. A QA continua até o
  novo final do bloco, pois a medição das linhas pode mudar a altura da página.
- [Última confirmação](confirmation/report.json): criação HTTP → SSE → pendência
  → confirmação explícita → empty state. A fixture permite dois mil contatos;
  não altera o limite do serviço usado pelas pessoas.
- [Regressão](regression/report.json): cinco cenários de ativação, histórico,
  toast/inbox, lembrete, confirmação e aviso expirado; duas análises Axe. Push usa
  inscrição/provider controlados; não comprova entrega em telefone físico.
- [Destino privado](live/readback.json): artefato servido, layout/cópia, foco após
  próxima conversa, desmarcação e empty state. API e configuração preservadas.

## Custo e limites

Adicionada `@tanstack/react-virtual` 3.14.26 e seu core. O JS do Entregador passou
aproximadamente de 774,14 para 811,63 kB (gzip de 242,66 para 254,11 kB), incluindo
os novos componentes. Sem serviço pago ou novo processo de servidor.

A [codificação WebP lossless](image-encoding.json) reduz a ilustração de 1.154.837
para 670.730 bytes (~42%). Comparação de BGRA decodificado confirmou alpha e RGB
visível iguais. Apenas RGB de pixels totalmente transparentes foi normalizado
pelo encoder; PNG original preservado. Isso não é uma ilustração nova.

A otimização é de renderização/rolagem no cliente. A API compartilhada continua
entregando seu snapshot completo por HTTP/SSE; não foi implementada paginação de
rede ou alegada escala ilimitada. O botão de carregar mais permanece disponível
somente ao foco de teclado, como alternativa ao observador.

Implementação guiada pelo [exemplo oficial de janela do TanStack Virtual](https://tanstack.com/virtual/latest/docs/framework/react/examples/window)
e pela [API de virtualização](https://tanstack.com/virtual/latest/docs/api/virtualizer).
