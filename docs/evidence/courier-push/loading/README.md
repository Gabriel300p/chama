# Abertura e alinhamento do Entregador

Pedido de Gabriel: substituir o loading inicial por skeleton, usar download no
lugar de QR no mobile e tirar o padding esquerdo dos itens das listas.

O skeleton usa a composição e as superfícies do Entregador existente: saudação,
duas ações circulares, card de conversa e lista. A referência foi o código atual
e as capturas renderizadas desta mesma tela; não houve mudança de direção da marca.
As capturas mobile de skeleton, tela e lista foram inspecionadas. O preenchimento
cinza pulsa sem deslocamento e fica estático com movimento reduzido. O estado é
anunciado a leitores de tela, sem botões falsos focáveis nem espera artificial.
Erros continuam com a ação de tentar novamente. O aviso transitório de conexão é
omitido enquanto o primeiro carregamento estiver pendente.

Até 640 px o utilitário mostra download; acima mantém QR. Ambos abrem o drawer
existente, agora com nome acessível “Instalar app ou abrir QR Code”. Removidos
12 px à esquerda dos itens pendentes e anteriores, mantendo o espaço da direita.
A verificação compara a posição dos logos com a do título em 320/390/768 px.

- Tipos, lint, 21 testes do Entregador e fronteiras passaram.
- [Navegador local](local/report.json): resposta lenta controlada, falha/retry,
  movimento reduzido, ícone responsivo, drawer e alinhamento; Axe sem violações.
- [Regressão de instalação](install-regression/report.json): cinco cenários e
  duas análises Axe sem violações. Uma primeira execução não encontrou a ação no
  viewport; repetida com captura de diagnóstico habilitada, passou sem mudança
  no código da interface. A captura full-page durante resize mostrou o estágio
  sticky expandido; capturas de viewport e da lista foram usadas na revisão.
- [Verificação pública](public/report.json): os mesmos estados de carregamento
  e alinhamento conferidos na URL publicada, com resposta inicial interceptada
  apenas no navegador de teste. Não altera contatos ou permissões dos usuários.

Sem dependências novas, alteração de backend ou reinício da API. A validação de
instalação física no aparelho continua separada dos eventos controlados.

Publicado em `https://chama-entregador.vercel.app/`, fonte limpa
`b55ad69036d4e191020c9a05d253b3a4a4eb595b`, deployment
`dpl_8G3VeUBBvZsTypassZtv4cikcSUG`. O [readback](public/readback.json) confirmou
os hashes da entrada, JS/CSS, manifest e worker, push habilitado e os mesmos
processos das APIs, sem reinício.
