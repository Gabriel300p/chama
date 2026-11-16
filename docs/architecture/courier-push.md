# Web Push do Entregador — prova de conceito

Gabriel pediu estudar push e aprovou implementar o plano em 16/11/2026. O recorte
usa pedidos fictícios e envio real somente a aparelhos que ativam os avisos.
Não é autenticação ou operação de produção. A operação comum entre dispositivos
das seções 16–17 de `product/rules.md` foi preservada: o convite vincula os avisos,
sem criar salas ou restringir os contatos públicos.

## Fluxo

Na Loja, “Conectar entregador” cria QR code/link de uso único, válido por dez
minutos. Gerar outro substitui o convite anterior ainda não utilizado. No celular,
o entregador instala quando necessário e toca em “Ativar notificações”. A permissão
é solicitada diretamente nesse gesto; nenhuma permissão é pedida ao abrir a página.
No iPhone é necessário abrir pela tela inicial. O convite pode ser copiado e colado
nesse contexto se o navegador e o aplicativo instalado não compartilharem o estado.

O aparelho recebe uma credencial temporária de duas horas, ligada ao identificador
da operação e ao entregador. A credencial fica no navegador; as inscrições,
convites e tentativas ficam somente na memória da API. Reset, reinício ou prazo
encerram o vínculo. Ter permissão no navegador não restaura esse vínculo sozinho.
“Desativar neste aparelho” remove a inscrição do servidor e do navegador.

Cada nova solicitação aceita dispara uma tentativa de push com loja e referência.
Nome, telefone e observação não entram no payload. Um único lembrete é gerado
quando a pendência atinge o limite atual do Admin, inclusive se já foi visualizada.
Exemplos iniciais não são reenviados. Confirmar antes do envio interrompe o lembrete
e tentativas pendentes. Abrir o aviso navega ao card e consulta a operação atual;
não confirma atendimento. Um aviso antigo mostra o estado confirmado, a ausência
do registro ou o encerramento da operação.

Push nativo e avisos internos são canais distintos sobre o mesmo registro: não
criam contatos ou entradas duplicadas na gaveta. O Service Worker sempre apresenta
um aviso visível; ele não tenta usar push silencioso para atualizar dados. A
aparência e a entrega do aviso nativo são controladas pelo navegador e pelo sistema.

## Contratos

| Operação | Função |
| --- | --- |
| `GET /api/push/configuration` | Habilitação, chave pública VAPID e operação atual. |
| `POST /api/push/invitations` | `storeId` e `sessionId`; devolve convite temporário do destinatário fixo. |
| `POST /api/push/redeem` | Consome o convite e devolve a credencial do aparelho. |
| `GET /api/push/device` | Consulta o vínculo com `Authorization: Bearer`. |
| `POST /api/push/subscribe` | Registra endpoint e chaves do navegador no vínculo. |
| `POST /api/push/unsubscribe` | Desativa o envio para esse vínculo. |
| `GET /api/push/target` | Confere `sessionId` e `contactId` ao abrir um aviso. |

Schemas e interface React-free vivem em Domain; HTTP em Transport; consultas e
mutações em Data. A API detém convites, inscrições, agendamento e envio. UI comum
recebe apenas apresentação. `Modal.className` é opcional e permite o tema escuro
da ativação sem mudar diálogos existentes.

O serviço aceita apenas endpoints HTTPS de serviços de push conhecidos, sem
credenciais na URL ou portas alternativas; valida tamanhos das chaves e aplica
o limite de cem aparelhos. Um endpoint só pertence a um vínculo por vez. Há
limite de doze tentativas por aparelho/minuto e até três tentativas por evento,
com esperas de 5 e 30 segundos para falhas transitórias. 404/410 removem a
inscrição; outros erros 4xx definitivos encerram aquela tentativa. Nenhum log
inclui endpoint, credencial ou chave privada.

Criação do pedido não aguarda o serviço de push. Repetir a mesma operação não
repete o envio. O servidor revalida pendência, vínculo e operação depois de cada
espera. Mensagens têm validade de até dois minutos e usam uma tag por contato.
O aceite do serviço externo não comprova exibição ou leitura; um aviso já aceito
pode chegar após a confirmação. Nesse caso, abrir consulta o estado atual.

## Configuração e operação

`CHAMA_VAPID_PUBLIC_KEY`, `CHAMA_VAPID_PRIVATE_KEY` e `CHAMA_VAPID_SUBJECT` são
configurações do processo da API. Omitir todas desabilita push com estado explícito
na interface; configuração parcial impede iniciar a API. Gere as chaves uma vez
usando `generateVAPIDKeys` de `web-push` e guarde o arquivo de ambiente fora do Git,
com modo 0600. A chave privada nunca vai ao frontend. Não foi criado plano pago,
banco ou cadastro em serviço comercial; há consumo adicional da VPS e dos serviços
de push dos navegadores, sem garantia de custo zero ou de entrega.

O preview desta prova usa API em 4334 e web em 51936, somente no loopback, com
HTTPS privado na porta 24443. Os units versionados estão em `ops/push` e o arquivo
privado de ambiente em `/root/.config/chama-push/preview.env`. O checkout que os
serve é um consumidor vivo e deve ser preservado. O artefato ativo é o destino
do link `output/push-preview/current`; novos builds devem ser preparados em outro
diretório e publicados por troca desse link, preservando assets necessários.

Na distribuição conjunta, o convite aponta para `/entregador/` da mesma origem.
No build independente da Loja, `build:front` injeta o endereço canônico de
`packages/config/public-fronts.json`. `VITE_COURIER_URL` permite um destino de teste.
O Service Worker e o manifesto usam o basepath efetivo, inclusive a raiz do app
independente. Não há cache offline ou fila de mutações.

## Evidência e limites

O teste `node --import tsx tools/quality/push-browser.mjs` executa a criação pela
Loja, convite em outro contexto de navegador, ativação, gaveta/toast, lembrete,
confirmação explícita, link antigo, recusa e instruções de iPhone. A inscrição e o
adaptador de entrega são controlados; o Service Worker é real. Os testes do worker
cobrem apresentação e navegação; o teste do sender cria uma requisição VAPID
criptografada com a biblioteca instalada.

O Chrome automatizado recusou a inscrição nativa. Não houve demonstração em
Android/iPhone físico, instalação física, tela bloqueada ou confirmação de entrega
por Google/Apple. Esses testes precisam ocorrer no preview com aparelho real:
ativar pelo convite, bloquear a tela, criar pedido na Loja, tocar no aviso e
confirmar somente no app; repetir com atraso, recusa, desativação e novo vínculo.
Permissões do sistema, conectividade e modos de foco podem afetar o recebimento.

Fontes técnicas consultadas: [WebKit — Web Push em iOS/iPadOS](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/),
[Google — funcionamento do Web Push](https://web.dev/articles/push-notifications-overview),
[web-push — código e contrato do sender](https://github.com/web-push-libs/web-push).
Essas fontes confirmam a possibilidade técnica; não substituem teste nos aparelhos.

Para repetir a QA no artefato ativo, use `CHAMA_PORTFOLIO_ROOT` com o destino de
`output/push-preview/current`. `CHAMA_PUSH_CHECK` filtra os grupos independentes de
fluxo e acesso, e `CHAMA_PUSH_QA_OUTPUT` separa os relatórios.
`node tools/quality/push-preview.mjs` verifica o destino HTTPS e salva/restaura o
limite pelo Admin. A mudança da operação invalida também as consultas de push:
um aviso aberto não deve manter a validade antiga depois de reset.
