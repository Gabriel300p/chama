# Regras do Chama

Regras, hipóteses e decisões da entrega. Revisão: **17/11/2026**. Fonte: [briefing da WeFit](https://drive.google.com/file/d/1ItUDhsEGV5JfOsER3X8_MwW1Jv9NjNKq/view), seções 2–4 e 7–9. Os [critérios de aceite](docs/product/criterios-aceite.md) relacionam as regras aos cenários de avaliação; o [histórico](docs/product/historico-decisoes.md) preserva as decisões anteriores.

**Recorte do desafio:** serviço mockado funcional e compartilhado, com notificações sempre simuladas. A execução local sem configuração de envio externo oferece esse canal interno. A mesma base consolidada também inclui uma evolução com Web Push real opcional; ela excede o escopo original e está identificada na seção 7.

## 1. Propósito e perfis

A loja pede retorno sem conhecer o telefone pessoal do entregador. O entregador recebe referência, mensagem e telefone de quem vai atender. Depois de conversar, confirma o atendimento; o Admin acompanha o mesmo registro.

**Atendimento significa conversa realizada, declarada pelo Entregador.** Ler o aviso, abrir o discador ou aguardar não confirma conversa nem comprova a solução ou conclusão da entrega.

Loja e Admin são interfaces web responsivas; o Entregador é orientado ao celular. Participantes e vínculos são fictícios e predefinidos. Selecionar um perfil ou participante não autentica uma pessoa.

## 2. Regras do desafio

| ID | Regra |
| --- | --- |
| RN01 | A referência do pedido é livre. Não consultar nem exigir sua existência em uma base de pedidos. |
| RN02 | Encaminhar a solicitação diretamente ao entregador associado à loja, sem lista intermediária de escolha. |
| RN03 | O envio cria um registro no serviço mockado compartilhado, consultável nos três apps. |
| RN04 | Avisar o Entregador da solicitação pelo canal escolhido e justificado em P04. |
| RN05 | O Admin lista todos os contatos solicitados e identifica quais foram atendidos. |
| RN06 | O Admin pode filtrar os contatos por status, no mínimo. |
| RN07 | O telefone do solicitante é o contato de retorno na notificação. O telefone do entregador é outro campo, interno e visível no Admin, sem exposição à Loja. |
| RN08 | Login é opcional no desafio; a demonstração não exige autenticação. |
| RN09 | Cada perfil tem sua própria interface, com informações e ações correspondentes à sua tarefa. |

A seção 2 do briefing exclui envio real de notificações, banco e persistência entre sessões, confirmação automática, histórico de entregas, avaliação do entregador, mapas e rastreamento. O registro de solicitações e atendimento no Admin faz parte do MVP.

## 3. Decisões adotadas

P01–P04 resolvem as perguntas deixadas pelo briefing. São hipóteses desta solução, sem validação com usuários.

| ID | Decisão e motivo | Consequência |
| --- | --- | --- |
| P01 | Somente o Entregador confirma que conversou, por ação explícita. A declaração humana evita confundir leitura ou tentativa de ligação com atendimento. | O status muda nos três apps. Admin e Loja acompanham; não confirmam, cancelam ou reabrem o contato. |
| P02 | Além de status, o Admin combina busca, loja, entregador e período de criação, para localizar contatos e acompanhar a operação. | Filtros se combinam; limpar recupera os resultados. Ausência de correspondências não apaga registros. |
| P03 | Sem pendências e com dados carregados, o Entregador mostra uma ilustração, “Por aqui, tudo em dia.” e “Nenhum contato pendente. Se uma loja chamar, você vê por aqui.” A orientação explica o próximo evento sem exigir uma ação. | O primeiro contato substitui o vazio pelo cartão e pela fila. Carregamento e falha têm mensagens próprias; erro não é apresentado como ausência de demanda. |
| P04 | Aviso dentro do app, simulado e criado junto do registro. É simples de implementar, não exige credenciais nem custo de provedor de mensagens. A Loja recebe confirmação de registro; o Entregador vê referência, mensagem e telefone de retorno. | O Entregador precisa acessar o app conectado para acompanhar os avisos. No desafio, não há disparo real de push, SMS ou WhatsApp. A confirmação de envio não comprova leitura nem conversa. |

## 4. Solicitação, validação e repetição

- **Referência:** obrigatória, de 1 a 40 caracteres após remover espaços externos; `0` é válido. Sem consulta de existência.
- **Mensagem:** obrigatória, de 5 a 500 caracteres após remover espaços externos.
- **Telefone:** obrigatório, com DDD e 10 ou 11 dígitos após remover a formatação. Sem verificar titularidade ou existência do número.
- **Nome:** opcional, até 60 caracteres; vazio aparece como “Equipe da loja”.

A Loja revisa os dados antes do envio. Nome e telefone editados ficam por loja durante a sessão da interface; enviar limpa referência e mensagem. Consultar histórico ou detalhes preserva o rascunho.

A mesma referência em outra pendência da mesma loja exige confirmação de reenvio. A comparação preserva caixa, espaços internos e zeros à esquerda. Um contato já atendido não bloqueia nova solicitação.

O envio bloqueia novo clique enquanto está em andamento. Repetir a mesma tentativa recupera o registro, sem duplicá-lo; reutilizar a identidade da tentativa com dados diferentes é rejeitado. Sucesso exige confirmação do serviço. Falhas preservam os campos; resposta incerta exige reconsulta. Não há fila offline nem reenvio automático. Confirmar novamente um contato atendido não cria outro horário ou evento.

## 5. Administração

O Admin oferece dashboard, contatos com filtros, ordenação, paginação, detalhe e CSV. Lojas e Entregadores são consultas de leitura.

- **Pausa por loja:** exige motivo e impede novos contatos no servidor. Retomar libera o envio; contatos anteriores continuam disponíveis. Recuperar uma tentativa já aceita não cria outro contato.
- **Tempo de atenção:** inteiro positivo, inicialmente 15 minutos. Destaca pendências; não é SLA validado nem confirmação automática.
- **Configurações:** o servidor guarda o valor salvo. Com edição local, o formulário preserva o rascunho e informa mudanças recebidas; a última escrita aceita prevalece.
- **Limpar ou restaurar exemplos:** exige confirmação e afeta toda a operação conectada. Limpar remove contatos; restaurar repõe exemplos com horários renovados. Ambos restauram configurações e invalidam tentativas anteriores.

Indicadores contam solicitações criadas no período. A visão de pendências inclui contatos ainda não atendidos de qualquer data. Atividade recente considera a última mudança real do contato no período do evento.

## 6. Compartilhamento e memória

Os três apps usam a mesma API HTTP e recebem atualizações por SSE. Recarregar reconsulta os registros enquanto o processo está ativo; reconectar busca o estado atual. Uma falha não troca a API por dados locais silenciosamente.

O estado operacional fica na memória do servidor, sem banco ou persistência durável. Reiniciar pode perder registros e configurações; sem restauração explícita, começa pelos exemplos. Rascunhos e preferências de interface não equivalem à persistência operacional.

Na publicação pública, pessoas e dispositivos compartilham a mesma operação, sem salas por visitante, com limite de 500 contatos. Participantes e telefones são fictícios, sem integração com as empresas representadas. Público e previews privados usam processos separados. Cenários explícitos de revisão têm memória local isolada e não substituem a demonstração integrada entre os três apps.

## 7. Recorte de avaliação e evolução publicada

Para avaliar o escopo original, execute o código consolidado conforme o [README](README.md#executar-localmente), usando a API mockada comum aos três apps. O aviso interno simulado funciona sem provedor externo.

A publicação na Vercel inclui PWA, Service Worker e **Web Push real opcional**, acrescentados depois. Push real está fora do recorte pedido pela WeFit; chamá-lo de opcional não o torna simulado. A operação pública não deve ser apresentada como um ambiente de notificações exclusivamente simuladas. Deixar de ativar push em um navegador também não garante que outros aparelhos da operação compartilhada não recebam avisos.

Essa evolução depende de configuração, suporte e permissão. Falha do push não desfaz o registro; abrir o aviso não confirma conversa. Instalação e permissão no Android foram relatadas por Gabriel; recebimento com tela bloqueada e validação no iPhone permanecem pendentes. [Ficha do Entregador](https://chama-central.vercel.app/engineering/entregador).

Não há autenticação de produção, banco durável, mapas ou rastreamento. Registro de retorno e contestação (B11), apoio do Admin, chat com IA, perfis e temas permanecem no backlog. O aceite bilateral B09 permanece como alternativa histórica, fora da fase B11. Não houve pesquisa com usuários nem medição de benefício operacional. Publicação não comprova apresentação realizada ou submissão ao Classroom.

## 8. O que levar para alinhamento com produto

- Como determinar e atualizar o entregador responsável em uma operação real, mantendo a referência livre e sem seleção intermediária?
- O que fazer quando o entregador não retorna? Qual espera justifica atenção, escalonamento ou apoio?
- Quem pode corrigir uma confirmação indevida? Reabertura exige nova regra e registro de responsabilidade.
- É necessário alcançar o entregador fora do app? Qual canal, custo e experiência são aceitáveis para Loja e Entregador?

Essas perguntas não impedem o MVP com vínculos fictícios e confirmação manual; orientam uma evolução após validação.

## 9. Resumo das mudanças de decisão

| Etapa | Mudança e motivo |
| --- | --- |
| 12/11 · primeira versão | P01–P04 adotadas: confirmação pelo Entregador, filtros adicionais, vazio orientativo e aviso interno simulado. O serviço compartilhava memória na mesma aba. |
| 16/11 · integração | O compartilhamento passou a usar API HTTP/SSE entre apps e dispositivos. Configurações evoluíram de nomes/telefone para pausa por loja e tempo de atenção. A operação pública passou de salas por visitante para uma operação comum. |
| 16/11 · publicação e revisão final | A evolução pública acrescentou Web Push real. Esta revisão explicita sua divergência do escopo do desafio, mantém o aviso interno simulado como decisão de P04 e detalha P03 e as perguntas de alinhamento. |

O [histórico integral](docs/product/historico-decisoes.md) e os commits preservam escolhas substituídas e suas justificativas. As evidências técnicas estão nas fichas de [Loja](https://chama-central.vercel.app/engineering/loja), [Entregador](https://chama-central.vercel.app/engineering/entregador) e [Admin](https://chama-central.vercel.app/engineering/admin); cada registro vale para a revisão examinada.


## 10. Próxima fase documentada · B11 · 17/11/2026

**Briefing definido · implementação pendente.** O [briefing de registro de retorno e contestação](docs/product/briefing-finalizacao-contato.md) define um drawer com sete resultados, estados Pendente/Atendido/Dispensado e contestação pela Loja em até 24 horas corridas do encerramento mais recente. Somente a Loja poderá reabrir; tentativas e impedimentos manterão a pendência, com histórico visível nos três perfis.

A documentação desta fase tem porte P; a implementação futura tem porte G, sem estimativa de prazo ou orçamento. B05 é detalhado dentro de B11. O aceite bilateral B09 permanece como alternativa histórica, fora desta fase. Esta publicação documental não altera P01 nem o comportamento atual dos apps descrito acima. O [histórico](docs/product/historico-decisoes.md) registra a mudança de direção.
