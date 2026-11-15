# Escopo e rastreabilidade

**v0.1 · comportamento esperado da evolução; nenhum cenário abaixo foi executado nesta entrega de definição.**

## Regras fixas do desafio

| Regra WeFit | Compromisso da evolução | Aceite |
| --- | --- | --- |
| RN01 | Referência livre; não consultar existência do pedido. Validação de preenchimento é separada. | E02 |
| RN02 | Notificar diretamente o responsável predefinido, sem seleção intermediária. | E02 |
| RN03 | Criar o registro efetivo no mock compartilhado e alimentar as demais visões. | E03 |
| RN04 | Aviso interno claramente simulado, com referência, telefone da loja e mensagem. | E03 |
| RN05 | Admin acessa todos os contatos do cenário e seu atendimento. | E05 |
| RN06 | Filtrar por status, sem apagar registros. | E05 |
| RN07 | Separar telefone interno do entregador e telefone da loja para retorno. | E04 |
| RN08 | Login não obrigatório; identidades fictícias de demonstração. | E01 |
| RN09 | Experiências separadas para os três públicos. | E01 |

Configurações do Admin, decisões P01–P04, documentação em tempo real e apresentação com interação também são exigidos pelo briefing. A pausa por loja dá um efeito funcional às configurações (E09). O apoio operacional é uma extensão escolhida por Gabriel, não uma exigência WeFit (E08).

## Compromissos adicionais acordados

| Compromisso | Limite nesta versão | Aceite |
| --- | --- | --- |
| Vários participantes fictícios | Um entregador exclusivo por loja, sem cadastro ou edição de participantes no Admin. | E01, E02 |
| PWA do entregador | Instalável, avisos internos, indicação de conexão; sem push ou ações offline. | E11 |
| Contato habitual | Salvar por loja neste navegador; editar na configuração da loja ou apenas no envio atual. | E10 |
| Repetição consciente | Avisar sobre mesma referência pendente da mesma loja; permitir consultar ou enviar novamente. | E07 |
| Apoio operacional | Registrar pedido e ciência; manter pendente até confirmação do entregador. | E08 |
| Espera em destaque | A partir de 15 minutos, sinal de atenção com texto e cor; sem rotular descumprimento de SLA. | E05 |

**Premissa de M3/M4, fora da entrega atual:** publicar três acessos HTTPS e permitir avaliação autônoma. A topologia candidata é três frontends e um mock comum em memória. Fornecedor, custo e viabilidade permanecem para estudo posterior; nenhum ambiente público é compromisso de conclusão de M1.

## Cenários de aceite da implementação futura

| ID | Cenário | Resultado verificável |
| --- | --- | --- |
| E01 | Abrir apps com loja A, entregador A e Admin; manter loja B e entregador B no cenário. | Sem seletor global; seleção/saída de um app não muda os demais; as experiências de A não exibem registros de B. É isolamento funcional do cenário fictício, não garantia de segurança de produção. Admin acompanha o conjunto. |
| E02 | Criar contato com referência inédita ou “0”. | Aceitar referência válida localmente sem consulta de pedido; direcionar ao vínculo fixo da loja. |
| E03 | Enviar na loja e consultar os demais apps em computador/celular. | Mesmo identificador, mensagem e estado; sucesso só após registro; aviso simulado gerado. |
| E04 | Usar telefones distintos. | Entregador vê telefone de retorno da loja; Admin distingue ambos; telefone pessoal do entregador ausente do app da loja. |
| E05 | Misturar pendentes/atendidas e esperas abaixo/acima de 15 minutos. | Indicadores e lista concordam; filtros preservam registros; atenção não depende só de cor; histórico usa eventos reais do mock. |
| E06 | Ler contato, abrir discador, cancelar confirmação e depois confirmar conversa. | As primeiras ações mantêm pendente; confirmação muda para atendida e registra horário; confirmações repetidas não duplicam evento. |
| E07 | Enviar mesma referência pendente na mesma loja. | Mostrar aviso; consultar preserva rascunho; reenviar conscientemente cria registro distinto; duplo clique durante envio não duplica. |
| E08 | Entregador solicita apoio; Admin registra ciência; entregador confirma conversa posteriormente. | Apoio é sinal separado do atendimento; loja vê “Operação avisada”; Admin não atende pelo entregador; histórico preserva sequência. Repetição e retirada do destaque dependem de Q02: definir os casos antes de considerar E08 integralmente especificado para implementação. |
| E09 | Admin pausa loja A e depois retoma. | A não cria contatos durante pausa; B continua disponível; contatos anteriores e rascunho de A permanecem; retomar permite enviar. |
| E10 | Salvar contato após primeiro envio, recarregar e trocar de loja. | Reutilizar só na loja correta/neste navegador; edição pontual não substitui preferência sem salvar; “Agora não” mantém envio confirmado. |
| E11 | Instalar PWA e retornar do discador em Android/iPhone. | Recuperar leitura e estado atualizado; instalação varia conforme navegador; abertura do discador não é chamada comprovada. |
| E12 | Interromper conexão ou simular falha de envio/consulta. | Distinguir erro de vazio; preservar dados e última consulta com aviso de desatualização; impedir mutações indisponíveis e permitir nova tentativa. |
| E13 | Receber novo contato durante leitura; zerar fila; filtrar sem resultado. | Preservar contato selecionado; diferenciar início sem contatos, tudo atendido e busca sem resultados; painel inferior acessível por botão e teclado. |
| E14 | Reiniciar o mock. | Restaurar cenário inicial; comunicar mudança de sessão e invalidar dados anteriores nos apps. Preferências locais não viram registros operacionais. |

Os critérios antigos CA01–CA11 permanecem como histórico da v1. E01–E14 descrevem a evolução e não herdam seus resultados de teste.

## Fora do compromisso

Banco de dados operacional, autenticação de produção, notificações externas, confirmação automática, mapa, rota, rastreamento, avaliações, cadastros, edição de participantes e resolução de problemas de entrega. Não há chat entre loja e entregador nem SLA de atendimento. O pedido de apoio não cria uma central completa de suporte.

A preferência de contato local é uma exceção explícita à ausência de persistência do mock; não sincroniza dispositivos. Acesso público, arquitetura de deploy e elegibilidade de plano gratuito continuam sem implantação nesta etapa.
