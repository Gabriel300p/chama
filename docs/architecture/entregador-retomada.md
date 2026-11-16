# Retomada do Entregador no navegador móvel

Revisão de 16/11/2026, solicitada por Gabriel após bugs ao sair e voltar ao Chrome. O corte proposto de trinta segundos foi rejeitado: a necessidade de reconciliação vem da transição de ciclo de vida, sem limite arbitrário de inatividade.

## Comportamento adotado

Ao voltar ao primeiro plano, consultar contatos e configurações atuais e renovar o SSE. Enquanto as leituras não estiverem reconciliadas, mostrar o skeleton existente e manter ações indisponíveis. Falha apresenta a recuperação já existente, com tentativa explícita; a recuperação automática das leituras continua disponível. Não recarregar o documento inteiro nem reenviar confirmações.

A API continua autoritativa. SSE comunica mudanças, mas não prova que um snapshot guardado antes da suspensão ainda representa a operação atual. Um EventSource pode aparentar estar aberto depois que o navegador suspendeu a página; por isso a retomada substitui esse stream, inclusive quando seu readyState ainda indica aberto.

| Evento ou situação | Resposta |
| --- | --- |
| visibilitychange para hidden ou pagehide | Suspender a superfície de interação e os avisos temporários |
| visibilitychange para visible após suspensão | Consultar contatos e configurações; renovar SSE; exibir skeleton durante a espera |
| pageshow com persisted | Reconciliar também a restauração pelo bfcache |
| Duas leituras novas e bem sucedidas | Liberar a interface com dados atuais |
| Falha ou ausência de rede | Manter ações antigas indisponíveis e apresentar recuperação |
| Mudança de operação | Provider descarta o snapshot anterior; a sessão visual anterior também é descartada |
| Chrome descartou a aba inteira | Entrada normal, com skeleton inicial |

O hook de retomada acompanha os marcadores de atualização das duas consultas, sem usar tempo decorrido como regra de produto. Falhas curtas enquanto a página já está em primeiro plano continuam seguindo a tolerância de conexão anterior; a retomada após suspensão é um caso distinto.

## Continuidade e estado transitório

WorkspaceSession mantém em memória a leitura de avisos e a seleção explícita do contato enquanto a operação permanece a mesma. Os gestos, timers de animação e drawers pertencem a Workspace e são recriados depois da reconciliação. Isso evita restaurar um gesto ou uma apresentação de sucesso pela metade. Se a conversa selecionada deixou de existir, o índice atual define o foco disponível.

O estado de ativação de push permanece montado na sessão. A retomada não volta a oferecer uma permissão já apresentada naquela entrada. Credenciais e inscrições existentes seguem o ciclo anterior. Não há persistência nova, fila offline ou retry automático de mutações.

## Entrada por push antigo

Antes, contact e operation permaneciam na URL e a consulta do alvo participava das invalidações posteriores. Um reset podia transformar uma navegação já resolvida em uma faixa permanente de operação encerrada.

Agora, a entrada é resolvida uma vez. Depois da resposta, remover somente esses dois parâmetros, mantendo participante, outros parâmetros, hash e estado do histórico. Um alvo válido abre a conversa exata; um alvo antigo explica a situação e oferece Fechar. A retomada descarta essa mensagem de entrada. Erro de rede preserva o link e a tentativa explícita. Uma entrada consumida deixa de ser reconsultada por alterações posteriores da operação.

## Alertas de tempo no drawer

Esta revisão substitui a decisão anterior de manter atenção apenas como sinal transitório, registrada no teste de notificações da revisão 1abc97b65331254f499d09e668d5184d2a826d52. Gabriel pediu recuperar esses avisos no drawer.

Cada solicitação pode ter um aviso de chegada e um aviso de tempo, com identidades e leitura independentes. O alerta informa loja, pedido, espera observada e horário do limiar. Ele aparece também quando a página recebe uma pendência já atrasada; a entrada não reproduz toasts antigos. Novos snapshots ou alterações repetidas de limiar não duplicam o aviso para a mesma identidade do contato.

Ler qualquer aviso apenas abre a conversa. Confirmação continua explícita pelo entregador. Avisos de conversas confirmadas podem ser consultados no histórico; contatos removidos ou operação reiniciada descartam seus avisos.

## Validação e destino

Testes de lógica cobrem transições de visibilidade, restauração pelo bfcache, falha, limpeza de listeners, consumo de URL e deduplicação/leitura independente. O runner tools/quality/courier-resume.mjs verifica o fluxo no Chrome com sandbox e viewport móvel, contra API de teste ou destino público. As verificações públicas não criam nem confirmam contatos. Relatórios e recibos ficam em docs/evidence/courier-resume.

Automação de eventos de ciclo de vida e inspeção em viewport móvel não equivalem a teste físico de suspensão do Chrome. A confirmação do resultado no celular de Gabriel permanece uma validação de uso, separada dos testes. Não há serviço pago ou infraestrutura adicional nesta revisão; a API pública não precisa ser reiniciada para publicar o frontend.


## Ajustes visuais incluídos no mesmo pedido

Saudação reduzida para 18 px em telas estreitas e 20 px nas demais. Ícones do header usam 20 px, com controles circulares de 48 px e intervalo de 12 px após o ajuste solicitado por Gabriel. O cabeçalho do card usa quebra intrínseca de flex: uma referência que não cabe ao lado da loja ocupa a linha seguinte e pode quebrar dentro do texto, sem cortar ou esconder parte do pedido. A decisão depende do espaço disponível, sem regra de contagem de caracteres para escolher o layout. Casos numéricos e alfanuméricos de quarenta caracteres foram verificados em 320, 390 e 768 px.


Refino posterior ao primeiro deploy: contorno e linha superior decorativa removidos do card do carrossel. Os ícones do header continuam com 20 px; o pedido de aumentar os botões refere-se aos alvos de notificação e QR/download, agora com 48 px e mais espaço entre eles.


## Correção do header e instalação móvel

O skeleton havia mantido apenas a classe histórica do grupo de ações depois que seu layout migrou para utilitários no header real. HeaderActions agora é compartilhado entre os dois. O grupo fica na mesma posição durante a carga das fontes em telas estreitas; o skeleton respeita também a ausência da ação de instalar no PWA móvel já instalado e nos cenários locais sem QR.

No celular, o botão de baixar chama diretamente o evento de instalação capturado pelo runtime, dentro do gesto do usuário. Não monta o drawer de QR nem solicita um convite. Se a instalação programática não estiver disponível, o header oferece orientação curta e dispensável para o menu do navegador ou, no Safari, Compartilhar → Adicionar à Tela de Início. A instalação só é tratada como concluída após appinstalled ou modo standalone. Desktop preserva o drawer com QR.

A automação controlou beforeinstallprompt, appinstalled e standalone; verificou chamada dentro de userActivation, recusa, instruções de iPhone, ausência de pedidos de convite no móvel, QR no desktop, contraste e igualdade das posições dos botões entre skeleton e header carregado. Isso não equivale a instalar no sistema operacional de um aparelho físico.
