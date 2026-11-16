# Prova de conceito de Web Push — 16/11/2026

Implementação isolada em `/root/workspaces/chama-courier-push`, incorporando a
integração visual `bbdcf1fb572abf19842771981f300477261d787d` sem alterar os checkouts
em uso pelo Admin, Central ou publicação pública.

Referência visual inspecionada: `courier-sp-refinement/screen-390.png` do preview
15443, registrada na direção do projeto. Contribuição: superfícies cinzas escuras,
Manrope/Bricolage, acentos teal no sino e confirmação, agrupamento por espaço e
hierarquia curta. O corpus local de referências foi consultado, sem resultado
específico adicional. A captura não demonstra movimento. Os diálogos de convite
e ativação foram conferidos em pixels após corrigir contraste herdado do diálogo
claro. Não há aprovação visual nova ou pesquisa com usuários.

## Verificado

- API: 21 testes, incluindo integração HTTP, destinatário, idempotência, expiração,
  reuso, reset durante envio, retentativas, alteração do limite e interrupção após
  confirmação. O sender instalado foi carregado e gerou uma requisição VAPID
  criptografada com chaves efêmeras de teste.
- Entregador: 14 testes, incluindo o modelo/gaveta existente e três cenários do
  Service Worker (aviso visível, link seguro, janela aberta/fechada).
- Suítes de regressão executadas: Domain 9, Mock 7, Data 5, Transport 6, Loja 8,
  UI 22. As verificações nativas de tipos, lint e fronteiras foram executadas para
  os módulos afetados. Verificar os registros finais de qualidade/publicação
  junto deste arquivo para a revisão efetivamente servida.
- Navegador: sete cenários e cinco análises Axe sem violações nos estados
  registrados em [browser/report.json](browser/report.json). Navegadores separados
  para Loja e Entregador, Chrome com sandbox sob usuário sem privilégios.

O teste do navegador usa inscrição e adaptador de entrega controlados; o Service
Worker e a aplicação são reais. O Chrome automatizado recusou a inscrição nativa
com “Registration failed - permission denied”. Não há evidência de instalação,
entrega externa, tela bloqueada ou toque no aviso em Android/iPhone físico.
Esse limite é preservado no relatório e no contrato de arquitetura.

## Operação e teste físico

O preview HTTPS privado usa a porta 24443: Loja em `/loja/`, Entregador em
`/entregador/`, Admin em `/admin/`. Exige o acesso à tailnet já usado nos previews.
A configuração VAPID foi gerada fora do Git, em arquivo 0600, para esse processo.
Não foi contratado serviço pago; os dois serviços consomem recursos da VPS.
A publicação pública das frentes existentes foi preservada.

1. Abra o Entregador no computador e escolha “QR Code”, ao lado das notificações.
2. Leia o QR com o celular, instale quando necessário e ative as notificações.
3. Bloqueie a tela, crie uma solicitação e confira conteúdo e abertura do card.
4. Para o lembrete, ajuste o limite no Admin deste preview; visualizar não confirma.
5. Confirme explicitamente no Entregador e confira que não surgem novos lembretes.
6. Confira recusa, desativação, reativação por novo convite e vínculo expirado.

O artefato é preparado por `node tools/portfolio/build-push-preview.mjs`; a troca
do link `output/push-preview/current` ocorre só após os três builds. Os units em
`ops/push` são os consumidores deste checkout. Reiniciar a API descarta os vínculos
em memória. Não remover o checkout, chave ou artefato ativo enquanto usados.

[Contrato e limites](../../architecture/courier-push.md).

## Conferência final no artefato

- [Fluxo no artefato servido](release-browser/flow/report.json): cinco cenários, quatro análises Axe sem violações.
- [Recusa e instalação](release-browser/access/report.json): dois cenários, uma análise Axe sem violações.
- [Conferência HTTPS privada](private-readback.json): HTMLs e worker comparados por SHA-256 com o artefato ativo, API com push configurado, convite entre contextos, worker no escopo correto e limite salvo/restaurado pelo Admin. Os handlers existentes do Tailscale foram preservados.

A captura privada oculta o campo do convite. A revisão final de React preserva hooks incondicionais, efeitos para integração externa, permissão no gesto, credencial no cliente com prazo e consultas no Data. Receber ou ler continua distinto de confirmar. O Admin explica que o limite também pode disparar o lembrete em aparelhos ativados.

## Mudança de localização do QR Code

Pedido de Gabriel: remover o botão/modal de conexão da Loja e colocá-lo no PWA do Entregador, junto ao sino. O cabeçalho oferece QR Code com ícone no celular e rótulo em telas maiores; instalação fica no modal. O link usa origem/basepath do PWA. A biblioteca de QR foi movida para as dependências do Entregador; os contratos da API permanecem iguais.

Validação da mudança: [layout no destino privado](qr-relocation/live-layout.json)
em 320/390/768px, sem sobreposição ou rolagem horizontal; botão/modal ausentes
na Loja. [Fluxo atualizado](qr-relocation/flow/report.json) cobre geração no
Entregador e abertura/ativação em outro contexto, com três análises Axe sem
violações. As capturas do cabeçalho e do modal foram inspecionadas. A publicação
foi feita por troca do artefato, sem reiniciar a API ou invalidar vínculos ativos.

## QR minimalista e interação atual

A [revisão de gavetas, histórico e entrada](minimal-drawers/README.md) substitui
os detalhes da revisão anterior: QR agora é cinza/circular, sem texto em qualquer
largura; drawer com cópia no campo, sem geração manual nem download. A oferta de
permissão aparece na entrada, independente do QR, com pedido nativo no toque.
“Conversas anteriores” compartilha foco/movimento com as pendências e disponibiliza
todo o histórico no carrossel. Os relatórios e as capturas atuais estão nessa
pasta; os anteriores permanecem como evidência histórica.

A [revisão de foco, scroll e empty state](history-motion/README.md) corrige o
scroll extra dos drawers, introduz histórico virtualizado e desmarcação da
conversa em foco, e coordena a entrada da ilustração e texto sem seção de
pendências vazia. Os relatórios anteriores ficam preservados como histórico.
