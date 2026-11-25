## O que já funciona

As notificações do Entregador já estão implementadas: avisos dentro do app e Web Push real opcional. O aviso interno é o canal simulado escolhido para o desafio; push é uma evolução publicada. A atualização por SSE mantém os dados sincronizados enquanto a página está conectada, mas não é uma notificação do sistema.

| Canal | Comportamento entregue | Condições e limites |
| --- | --- | --- |
| Avisos no Entregador | Novo contato e tempo de atenção aparecem na gaveta. Novos acontecimentos podem gerar um aviso breve; ao entrar, o app recupera as pendências sem repetir os avisos breves antigos. | Exige o app aberto e conectado para receber atualizações. A marcação de leitura pertence à sessão da página; recarregar pode mostrar avisos novamente. |
| Avisos na Loja | Ao receber o retorno informado pelo Entregador, a Loja vê “Confirme o retorno”. O encerramento automático também gera aviso, com a ação Ver contato para abrir o acompanhamento. | São avisos dentro do app, após uma atualização dos registros. Não são Web Push para a Loja. |
| SSE | Sinaliza mudanças e faz o app consultar o estado atual. Ao reconectar ou retomar a página, o app reconcilia os registros. | Não avisa sozinho na tela bloqueada e não oferece envio offline. |
| Web Push | Uma criação aceita tenta avisar os aparelhos vinculados ao entregador; um único lembrete pode ocorrer ao atingir o tempo de atenção atual do Admin. | Depende de configuração do servidor, suporte e permissão no aparelho. Não envia o nome, telefone ou mensagem do solicitante: mostra loja e referência do pedido. |

Ler um aviso, tocar no push ou abrir o discador não registra atendimento. O Entregador confirma a conversa pelo deslize direto. A solicitação aguarda a Loja, que finaliza ou reabre conforme B11 revisado; sem decisão em 24 horas, o sistema encerra como Loja não confirmou. A Loja pode dispensar antes do retorno. Reabrir atualiza o estado compartilhado; não cria um novo disparo externo de criação.

Quando não há contato aberto, uma pendência recebida abre automaticamente o carrossel, com a mais antiga primeiro, inclusive após fechar o histórico. Se já há um contato aberto, a chegada entra na fila sem trocar a seleção. Fechar o histórico volta à pendência mais antiga, quando houver.

Ao sair e voltar ao app, a tela permanece montada e consulta contatos e configurações em segundo plano. Seleção, posição, listas e leitura dos avisos continuam na mesma sessão. Novas confirmações aguardam a revalidação; uma confirmação já enviada não é repetida automaticamente. Se a recuperação continuar pendente por cinco segundos, aparece um aviso com nova tentativa, preservando o conteúdo. O carregamento inicial e a sessão expirada têm tratamento próprio.

## Permissão, abertura e recuperação

- A permissão inicial é solicitada na ação **Permitir notificações**. Recusar mantém o app disponível; para permitir depois, use os ajustes do navegador ou do aplicativo. Ao voltar ao Chama, o app reconhece a nova permissão e tenta ativar os avisos.
- No iPhone, instale na tela de início e abra pelo ícone antes de ativar os avisos. Navegadores sem suporte continuam com o canal interno.
- O vínculo do aparelho dura duas horas. Com permissão já concedida, o app aberto tenta recuperar um vínculo expirado ou perdido; uma falha é informada e permite nova tentativa. Reiniciar a API perde os vínculos, mesmo quando contatos são conservados por handoff.
- Tocar no push abre o contato e consulta seu estado atual. Contatos já atendidos ou dispensados continuam no histórico; avisos de outra operação ou de contatos removidos recebem uma explicação. Uma falha de rede permite tentar abrir novamente.
- Falha de push não desfaz a solicitação. O servidor limita tentativas e interrompe as ainda não enviadas quando o contato deixa de estar pendente. Um aviso já aceito pelo provedor pode chegar depois; isso não garante recebimento, exibição ou leitura.

## O que falta validar em aparelhos reais

Gabriel relatou instalação e permissão no Android. Faltam evidências completas de recebimento com a tela bloqueada no Android e do ciclo no iPhone. Os testes controlados de API, navegador e Service Worker não substituem essa conferência.

H01 acompanha instalação, H02 acompanha push e V02 acompanha uso móvel. Um mesmo registro de teste serve às três fichas, conforme o cenário; não são três implementações pendentes.

| Cenário | O que registrar |
| --- | --- |
| Identificação | Data, modelo do aparelho, versões do sistema e navegador, URL e revisão do Entregador. |
| Instalação e permissão | Abrir pelo navegador e pelo ícone; permitir ou recusar, conferir orientação de recuperação e continuar usando o canal interno. No iPhone, conferir a instalação na tela de início. |
| Recebimento | Com o aparelho vinculado, criar um contato fictício no ambiente de teste. Conferir aviso com app em segundo plano e tela bloqueada; registrar horário e conteúdo exibido. |
| Abertura | Tocar e conferir loja e referência corretas. Repetir com contato já atendido ou dispensado e com aviso antigo; nenhuma abertura pode registrar atendimento. |
| Lembrete | Manter o contato pendente até o tempo de atenção; conferir no máximo um lembrete desse contato, sem duplicação por leitura ou reconexão. |
| Continuidade | Retomar após perda de conexão, expiração do vínculo e reinício da API de teste; conferir reativação, mensagem de falha e nova tentativa. |

Executar em ambiente isolado, com aparelhos inscritos somente para esse teste. Registrar resultado, evidência e pendência por cenário; não marcar a validação física como concluída sem realizar o roteiro.
