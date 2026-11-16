# Ação de instalar o Entregador

Gabriel pediu adicionar a ação de baixar como PWA usando a B-Boss como referência.
A instalação aparece como **Instalar app** no drawer do QR Code. No iPhone, a
mesma ação também aparece na orientação inicial de notificações. Não abre outro
modal da aplicação.

## Referência e adaptação

Inspeção de objetos Git da B-Boss local em
`c88dee28c0b56e6f3fb91a08c1dbac6319ac37f6`: captura diferida, PWAProvider, InstallPrompt
e ação direta do perfil. Não foi verificada a atualidade do remoto. O padrão
reutilizado é uma captura compartilhada e antecipada do evento, chamada nativa
no clique e consumo único; aparência, textos e estado pertencem ao Chama. As
origens/hashes constam em [REUSE.md](../../../../packages/ui/REUSE.md).

A referência visual é o próprio drawer escuro do Chama, preservando tipografia,
superfície cinza e ícone teal. A B-Boss foi consultada em código, sem afirmar
inspeção visual nova desse produto. As capturas locais do drawer e das instruções
foram inspecionadas.

- A captura começa antes de montar o React, conservando o evento até abrir o drawer.
- O clique chama o prompt antes de qualquer await. O evento é consumido uma vez,
  inclusive após recusa/erro; outro evento do navegador permite nova tentativa.
- Duas ações não abrem dois prompts simultâneos. Aceite não é anunciado como
  instalação concluída: `appinstalled`/standalone confirmam o estado e ocultam a ação.
- Safari/iPhone e ausência do evento recebem instruções no próprio drawer.
- Não há novo banner automático, alteração de permissão de push, dependência de
  execução da B-Boss ou pacote adicional. O backend não precisa reiniciar.

## Validação

21 testes do Entregador, tipos, lint e fronteiras passaram; sete cenários unitários
cobrem o instalador. [Navegador local](local/report.json): cinco cenários, captura
antes de abrir, gesto, recusa/novo evento, larguras 320/390/768, iPhone e modo PWA;
duas análises Axe sem violações. Os eventos e modos de instalação são controlados,
sem afirmar instalação física em Android/iPhone.

[Regressão](regression/report.json): recusa de notificações, orientação de iPhone
e conexão em PWA com permissão existente. [Destino publicado](public/report.json):
os estados e a ação conferidos na Vercel. Tokens/QR de teste foram ocultados nas
capturas. Não houve reset dos contatos, reinício da API ou novo serviço pago.

Publicado em `https://chama-entregador.vercel.app/`, com fonte limpa
`eb75c56749e7192095b3e74ac7ffa0857739bd68` e deployment
`dpl_EA3eCbUAMQh8AW2Hdph2ufyk7Jga`. O [readback público](public/readback.json)
comparou os sete arquivos de entrada/PWA por SHA-256, confirmou o worker na raiz,
push habilitado e nenhum erro de instalabilidade informado pelo Chrome. As
capturas públicas também foram inspecionadas. O primeiro diagnóstico aguardou
`networkidle` e expirou por tráfego contínuo da aplicação; a conferência foi
repetida aguardando os estados relevantes da interface e do worker, com sucesso.

O JS cresceu aproximadamente 4,6 kB (1,2 kB gzip), incluindo o controle e o ícone.
As APIs nativas continuam dependentes do navegador; o botão usa o caminho do menu
quando não há prompt disponível. A entrega de push no aparelho continua sendo
uma validação física separada.
