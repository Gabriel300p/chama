# Arquitetura da API e dos apps

## O essencial

Loja, Entregador e Admin são experiências independentes que leem e alteram uma única operação fictícia na API pública. O servidor é real: recebe HTTP, valida contratos, aplica regras e conserva registros em memória. São simulados o contexto operacional, os participantes e os dados. A API não é apenas uma troca visual de estado no navegador.

Esta ficha descreve a demonstração pública examinada em 16/11/2026. Central, apps e API têm revisões próprias, identificadas nas fontes. Ela não certifica uma arquitetura de produção. Documentos de app único, ausência de transporte e salas por visitante pertencem a etapas anteriores.

## Mapa da execução

Os frontends são arquivos estáticos na Vercel. Cada origem encaminha /api por HTTPS ao processo Node.js da VPS, exposto pelo Tailscale Funnel. O processo público conserva um ContactStore e suas conexões SSE; não existe banco durável. Ele executa um artefato JavaScript independente, com usuário exclusivo sem login e código somente para leitura. A Central documenta a operação e não é um intermediário obrigatório das chamadas dos apps.

O acesso normal usa HTTP. Parâmetros de cenário explicitamente selecionados habilitam runtimes locais isolados para revisão. Uma falha de rede nunca troca silenciosamente a API por um mock local. O preview privado é outro processo e não deve ser confundido com a operação pública.

## Camadas e responsabilidades

| Camada | Responsabilidade | Fronteira |
| --- | --- | --- |
| Apps | Rotas, providers, composição e interação por experiência | Nenhum app importa outro app. Cada experiência controla seu contexto. |
| UI e assets | Primitivas, forms, composições, fontes, vetores e tokens | Sem fixtures, serviço de dados ou transporte. |
| Data | Hooks, QueryClient, consultas, mutações e invalidação | Depende dos contratos do domínio, sem importar o store mockado. |
| Domain | Contact, ContactService, configurações, schemas, cálculos e contratos de push | Sem React, HTTP ou armazenamento. |
| Transport | Cliente fetch/EventSource, protocolo HTTP e cliente de push | Depende do domínio; valida respostas com schemas. |
| Mock | ContactStore, OperationStore e fixtures sem React | Regras, coleções, configurações e idempotência em memória. |
| API | node:http, validação, store compartilhado, SSE e envio de push | Dona da memória do processo e do envio externo. |
| Demo | Cenários locais e controles de revisão | Implementação explícita, separada do acesso normal. |
| Config | Ferramentas, portas e destinos compartilhados | Não é um serviço operacional. |

O check de fronteiras verifica os limites de importação. A B-Boss contribuiu como referência de composição; o Chama não importa seu runtime, credenciais ou regras de negócio.

## Fluxo de uma solicitação

1. A Loja preenche referência livre, mensagem e telefone de retorno. O vínculo fictício com o entregador já existe; a referência não consulta uma base de pedidos.
2. O formulário valida o preenchimento. Data executa a mutação sobre ContactService; Transport envia JSON a POST /api/contacts, com sessionId e operationId.
3. A API valida o contrato e a operação vigente. O store verifica tentativa anterior, disponibilidade, duplicidade e capacidade antes de inserir um novo contato.
4. A criação registra contato pending, eventos created/notified e uma nova revisão. notified representa o aviso interno simulado; não comprova recebimento de push.
5. A API responde com o contato e publica changed por SSE. O evento leva sessionId/revision; os clientes invalidam consultas e leem o snapshot atualizado.
6. O Entregador vê a pendência; o Admin acompanha o mesmo registro. Ler, copiar telefone, abrir o discador ou aguardar não altera atendimento.
7. O deslize envia confirm-return diretamente. A API confere vínculo, sessão e versão; o contato passa a awaiting_store e inicia prazo de 24 horas. A Loja finaliza, reabre ou dispensa antes do retorno. Sem decisão no prazo, o sistema encerra como Loja não confirmou. SSE comunica as mudanças e cada evento conserva ator e horário.
8. Push habilitado e autorizado acontece em paralelo. A criação não espera o provedor externo; falha do push não desfaz o contato.

As alterações do store são síncronas no processo único: validação, mutação e incremento da revisão não se intercalam com outra alteração. Isso não constitui uma transação distribuída ou uma estratégia de múltiplas réplicas.

## Contratos HTTP e erros

Escritas de contatos/configurações recebem sessionId, que identifica a operação vigente e não autentica uma pessoa. O cliente envia X-Chama-Protocol: 3; EventSource usa /api/events?protocol=3. Metadados de resposta declaram protocolVersion: 3. Consumidores antigos recebem HTTP 426 com código unavailable e pedido explícito de recarga. As respostas JSON usam Cache-Control: no-store. Os caminhos são relativos à origem de cada app.

| Operação | Entrada relevante | Saída e efeito |
| --- | --- | --- |
| GET /api/health | Sem corpo | status, mode e protocolVersion no público; não identifica a revisão de código. |
| POST /api/demo/session | Objeto JSON | sessionId/revision da operação comum. Bootstrap compatível, sem criar cookie ou sala. |
| GET /api/contacts | Sem corpo | sessionId, revision e contacts: snapshot completo. |
| POST /api/contacts | sessionId, storeId, data, operationId, allowDuplicate opcional | 201 com metadados e contact; repetição aceita recupera o mesmo registro. |
| POST /api/contacts/:id/confirm-return | sessionId, courierId, expectedVersion, operationId | Informa retorno; aguarda a Loja por 24 horas. Recibo com contact, eventId e operationId. |
| POST /api/contacts/:id/finalize | sessionId, storeId, expectedVersion, operationId, comment opcional | A Loja finaliza a solicitação aguardando sua decisão. |
| POST /api/contacts/:id/dismiss | sessionId, storeId, expectedVersion, operationId, comment obrigatório | Dispensa antes do retorno, sem registrar conversa. |
| POST /api/contacts/:id/reopen | sessionId, storeId, expectedVersion, operationId, comment obrigatório | Reabre enquanto aguarda a Loja ou até 24 horas inclusivas de qualquer encerramento. |
| POST /api/contacts/:id/confirm ou /returns | Rotas anteriores | HTTP 426; não altera o estado. |
| GET /api/settings | Sem corpo | Metadados e settings: attentionMinutes e disponibilidade por loja. |
| POST /api/settings/availability | sessionId, storeId, paused; reason ao pausar | Configurações atualizadas; preserva outra loja e contatos existentes. |
| POST /api/settings/attention | sessionId e minutes inteiro positivo | Atualiza o limite de atenção/lembrete, sem confirmar atendimento. |
| GET /api/events | EventSource | Stream changed com sessionId/revision, estado inicial e heartbeat. |
| POST /api/demo/reset | sessionId e mode: empty ou examples | Substitui contatos/configurações, limpa idempotência, cria outra identidade e avisa todos. |

data contém reference (1–40 caracteres), contactName (até 60; pode ser vazio), phone (10–11 dígitos com DDD após normalização) e message (5–500). Espaços externos são removidos. Valida-se formato, sem verificar pedido, titularidade ou entrega real.

Cada Contact inclui os dados da solicitação, id, storeId/courierId, nomes fictícios, status (pending/awaiting_store/closed), createdAt, courierConfirmedAt, storeReviewDeadlineAt, closedAt, closureKind, version, operationSessionId e eventos com ID estável. attendedAt permanece como alias compatível do horário do entregador. closureKind distingue aceite da Loja, automático, dispensa e legado. Novos eventos são courier_confirmed, store_finalized, store_dismissed, auto_closed e reopened; descrições têm até 500 caracteres. Confirmações e resultados anteriores são preservados como histórico. O telefone de retorno é distinto do telefone interno do entregador. Participantes predefinidos não são contas autenticadas.

Exemplo fictício de criação; o UUID deve ser substituído pela identidade atual obtida do serviço:

```json
{
  "sessionId": "00000000-0000-4000-8000-000000000001",
  "storeId": "esquina",
  "operationId": "tentativa-exemplo-01",
  "allowDuplicate": false,
  "data": {
    "reference": "EXEMPLO-01",
    "contactName": "",
    "phone": "11900000001",
    "message": "Combinar o acesso à loja."
  }
}
```

| Resposta | Significado |
| --- | --- |
| 400 | Contrato/JSON inválido, loja pausada ou outra validação. |
| 403 | Origin informado fora da lista permitida. |
| 404 | Operação, contato ou vínculo não encontrado. |
| 409 | duplicate, operation_conflict ou session_changed. Duplicidade inclui existingId. |
| 410 | Vínculo/convite temporário de push ausente ou expirado; não é uma sala pública por visitante. |
| 429 | Limite de contatos ou aparelhos atingido. |
| 500 | Erro interno; não deve ser apresentado como sucesso. |

Erros de serviço têm message e code; existingId é opcional. Escritas exigem application/json; o corpo é limitado a 16 KiB. A checagem de Origin protege o contexto demonstrativo, sem representar autenticação ou autorização de produção.

## Consistência e recuperação

Uma criação aceita associa operationId (1–100 caracteres) à assinatura dos dados normalizados. Repetir a tentativa recupera o registro; reutilizar o identificador com dados diferentes gera operation_conflict. Isso permite recuperar uma resposta perdida. A memória de idempotência dura até reset ou encerramento do processo.

A mesma loja/referência já pendente provoca duplicate. Novo contato exige confirmação explícita com allowDuplicate e tentativa coerente. Uma tentativa aceita pode ser recuperada mesmo após pausa da loja ou ao atingir a capacidade. Confirmar duas vezes não acrescenta evento ou outro horário.

Cada app possui QueryClient e cache próprios. A API é a fonte de verdade; o cache é temporário. SSE envia invalidações, heartbeat de 15 segundos e retry inicial de um segundo. Conexão inicial, recuperação de rede e retorno ao primeiro plano provocam reconciliação. O transporte fecha a conexão ao desmontar o provider.

Mutações não têm fila offline ou repetição automática. Falhas preservam o formulário e exigem decisão consciente para tentar novamente. sessionId invalida escritas anteriores ao reset; os clientes reconsultam. Leituras antigas são canceladas/descartadas conforme o contrato do cliente. O Entregador tem recuperação adicional de leitura, documentada em sua ficha de código e qualidade; isso não habilita retry automático de confirmação.

## Web Push e seus limites

O [enunciado WeFit](https://drive.google.com/file/d/1ItUDhsEGV5JfOsER3X8_MwW1Jv9NjNKq/view) pede notificações sempre simuladas. A demonstração pública da Central mantém Web Push real como extensão deliberada, autorizada pelo responsável. Portanto, esse canal adicional diverge do recorte literal do desafio; não é requisito solicitado pela WeFit.

O Entregador usa Service Worker e opt-in do navegador para avisos nativos. É um canal diferente do aviso interno e do SSE. A configuração VAPID privada fica no servidor; o contrato expõe somente a chave pública.

| Operação | Contrato resumido |
| --- | --- |
| GET /api/push/configuration | enabled, publicKey e sessionId. |
| POST /api/push/invitations | storeId/sessionId; convite temporário do destinatário fixo. |
| POST /api/push/redeem | token do convite; consome uma vez e retorna credencial temporária. |
| GET /api/push/device | Authorization: Bearer; consulta vínculo e inscrição. |
| POST /api/push/subscribe | Bearer e subscription com endpoint/chaves validados. |
| POST /api/push/unsubscribe | Bearer; remove inscrição. |
| GET /api/push/target | sessionId/contactId na query; verifica alvo de aviso antigo. |

Convites duram dez minutos e vínculos de aparelho duas horas. Não são salas de dados: a operação continua compartilhada. Há limite de cem aparelhos, endpoints HTTPS de provedores conhecidos e limites de tentativas. Inscrições, convites e trabalhos pendentes ficam na RAM.

Uma criação nova aceita gera tentativa de aviso; um único lembrete pode ser gerado ao atingir o limite atual do Admin. O payload contém loja/referência, sem nome, telefone ou mensagem do solicitante. Há até três tentativas por evento, com esperas de 5 e 30 segundos para falhas transitórias; 404/410 removem a inscrição. O servidor revalida operação, vínculo e pendência antes de continuar envios.

Confirmar impede tentativas ainda não enviadas; mensagem já aceita pelo provedor pode chegar depois. Abrir aviso consulta o estado atual e não confirma atendimento. Aceite do provedor não comprova exibição/leitura. Android teve instalação e permissão relatadas por Gabriel; recebimento com tela bloqueada e iPhone permanecem pendentes nos registros examinados.

## Memória, operação e segurança

| Situação | Comportamento atual |
| --- | --- |
| Dois dispositivos no público | Compartilham contatos/configurações, sem cookie de isolamento por visitante. |
| Recarregar frontend | Reconsulta a API. A memória do servidor permanece enquanto o processo viver; rascunho de interface não é persistência operacional. |
| Capacidade | Até 500 contatos na operação pública, incluindo exemplos. Nova criação além do limite recebe 429. |
| Atualizações simultâneas | Até 200 conexões SSE públicas. Excedentes recebem 503 com code unavailable e Retry-After de cinco segundos; desconectar libera a vaga. |
| Contenção do processo | Usuário chama-api; memória de até 512 MiB, heap Node de 256 MiB, CPU equivalente a um núcleo, 64 tarefas e 4.096 arquivos abertos. São limites de contenção, sem promessa de capacidade/SLA. |
| Reset | Afeta todas as pessoas/dispositivos da operação; remove contatos/vínculos de push, restaura configurações e troca sessionId. |
| Reiniciar API | Pode perder registros/configurações e encerra vínculos de push. Sem handoff explícito, parte dos exemplos. |
| Handoff de publicação | Snapshot validado pode restaurar contatos/configurações uma vez; não conserva inscrições de push nem oferece persistência contínua. |
| Atualizar frontend/documentação | Não exige reiniciar API ou limpar dados. |
| API indisponível | Central estática pode continuar acessível; apps mostram falha, sem substituir o serviço por dados locais. |

O acesso público compartilha dados entre visitantes e usa identidades fictícias. A checagem de Origin não impede, por si só, clientes externos que não sejam navegadores. Não há garantia de disponibilidade, autorização operacional ou escalabilidade de produção. Use somente dados de demonstração.

O systemd bloqueia acesso a diretórios pessoais, escrita no sistema e elevação de privilégios; arquivos temporários são privados. A configuração privada fica fora do Git e é carregada antes da troca de usuário. A saída de rede necessária ao Web Push é mantida. A API escuta apenas no loopback; Vercel e Funnel conservam os mesmos endereços.

A base pública atual contém três lojas com Gabriel: Z Deli, Holy Burger e Osnir Hamburger. Inicializar ou restaurar exemplos cria 60 atendimentos concluídos, 20 por loja nos últimos 14 dias, sem solicitações pendentes. Novos pedidos de teste permanecem pendentes até confirmação explícita. Para preparar a próxima apresentação, use Admin → Configurações → Reiniciar dados → Restaurar exemplos; abrir ou recarregar um app não limpa a operação compartilhada. Isso continua sendo identidade fictícia, sem login.

## Parecer técnico e fontes

Os cenários examinados sustentam separação de camadas, registro comum entre clientes, confirmação explícita, recuperação idempotente e configurações compartilhadas. A avaliação usa as regras vigentes da demonstração; banco durável e login de produção não são requisitos desta entrega.

Foram encontradas divergências documentais: proposta de app único junto da arquitetura atual; salas por visitante; ausência de push em trechos históricos; configurações descritas como locais apesar da API compartilhada. Esta leitura substitui essas descrições como referência principal. Os originais anteriores continuam identificados como históricos.

Na revisão documental inicial, 60 testes de Domain, Mock, Data, Transport, Demo e API passaram na fonte pública examinada, incluindo 24 testes da API. Tipos e lint dos seis módulos também passaram. O parecer detalhado e os checks acompanham as fichas. Checks aprovados não demonstram ausência de erros. Validação física de push e benefício operacional permanecem sem comprovação. Na publicação de isolamento, os 25 testes da API passaram, incluindo contenção e recuperação de SSE; o pacote também restaurou uma cópia exata do estado público antes da troca. A manutenção de isolamento preservou os dez contatos existentes naquele momento, operação e ajustes. Depois, outra tarefa publicou a remoção das duas lojas adicionais; essa revisão mantém as mesmas proteções. As fontes de código são fixadas por revisão, com frontends e API identificados separadamente. Publicações posteriores de frontend com fonte local são registradas como observações distintas do inventário examinado.

## Como manter esta ficha

Atualize ao mudar contrato, topologia, comportamento, publicação ou limite. Confira os releases de cada frente e o processo ativo. Links de código devem usar a revisão examinada; não atribua alteração local ao produto publicado. Preserve propostas antigas como históricas e registre o que continua não verificado.

## B11 · concorrência, prazo e handoff

Cada ação confere versão e sessão, preserva recibo e rejeita o reuso da operação com outro conteúdo. Uma repetição aceita devolve o estado atual com a identidade do evento original, sem sobrescrever reaberturas. A versão de sete resultados está preservada no histórico de produto; não é o contrato vigente.

CHAMA_STARTUP_SNAPSHOT aceita handoffs anteriores e atuais. CHAMA_HANDOFF_EXPORT habilita SIGUSR2 para suspender escritas e exportar atomicamente contatos, configurações e recibos; SIGHUP retoma. A suspensão é conferida antes e depois de ler o corpo da requisição e também pausa a varredura de prazos. GET /contacts não expõe o ledger privado. O arquivo não oferece persistência contínua.

A troca bloqueia escritas no ingresso antes da captura viva. Depois de novas escritas com protocolo 3, um rollback exige runtime compatível e o handoff atual; não restaurar snapshot antigo apagando novos eventos ou decisões.

## B11 revisado · protocolo 3

O [briefing vigente](../product/briefing-finalizacao-contato.md) separa confirmação do entregador da decisão da Loja. O endpoint `POST /api/contacts/:id/confirm-return` recebe identidade, sessão e versão, sem resultado ou comentário. A Loja usa `/finalize` (descrição opcional), `/dismiss` e `/reopen` (descrição obrigatória). Três estados: pending, awaiting_store e closed; closureKind informa a origem, courierConfirmedAt mede retorno e storeReviewDeadlineAt governa as 24 horas.

O servidor liquida prazos antes de ler ou decidir e a cada minuto; a data limite original é o horário do automático. A varredura pausa junto das escritas no handoff e recupera vencimentos ao iniciar. Mudanças publicam SSE, inclusive quando uma ação desatualizada encontra uma expiração. Recibos idempotentes conservam evento e operação, devolvendo o estado atual do contato. Protocolo anterior e rotas antigas não escrevem e exigem recarga.

O handoff aceita representações anteriores, converte encerramentos para origem legada e mantém IDs, datas, eventos, revisão, configurações e recibos. Não cria aceite da Loja ou espera retroativa. A captura deve usar o estado vivo mais recente sob suspensão de escritas, nunca substituir a operação por um backup anterior. A migração não altera os limites de persistência ou autenticação da demonstração.
