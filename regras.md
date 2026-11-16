# Regras do Chama

Fonte canônica das regras e decisões vigentes da entrega. Revisão: **16/11/2026**. Origem: desafio da WeFit e escolhas documentadas durante a construção. As propostas anteriores estão no [histórico de decisões](docs/product/historico-decisoes.md); os [critérios de aceite](docs/product/criterios-aceite.md) mantêm os identificadores do desafio.

## 1. Propósito e perfis

A loja solicita que o entregador retorne o contato sem precisar conhecer o telefone pessoal dele. O entregador lê o contexto, conversa e confirma o atendimento. O Admin acompanha a operação.

**Atendimento é conversa realizada, declarada pelo Entregador.** Não significa tentativa de ligação, resolução do problema ou conclusão da entrega.

Loja e Admin são interfaces web responsivas; o Entregador é orientado ao celular. São três visões separadas, com participantes fictícios predefinidos. A seleção de perfil ou participante não autentica nem autoriza uma pessoa.

## 2. Regras do desafio

| ID | Regra |
| --- | --- |
| RN01 | A referência do pedido é livre. Não consultar nem exigir sua existência em uma base de pedidos. |
| RN02 | Encaminhar a solicitação diretamente ao entregador associado à loja, sem lista intermediária de escolha. |
| RN03 | O envio cria um registro no serviço compartilhado, consultável nos três apps. |
| RN04 | Avisar o Entregador da solicitação. O aviso interno simulado atende ao canal do desafio; Web Push é uma extensão opcional. |
| RN05 | O Admin consulta os contatos e identifica quais foram atendidos. |
| RN06 | O Admin pode filtrar contatos por status. |
| RN07 | Separar o telefone de retorno do solicitante do telefone interno do entregador. O primeiro aparece no contato recebido; o segundo é consultável no Admin e não é exposto à Loja. |
| RN08 | Login é opcional no desafio; a demonstração não exige autenticação. |
| RN09 | Cada perfil tem sua própria interface, com informações e ações correspondentes à sua tarefa. |

## 3. Decisões adotadas

P01–P04 resolvem as perguntas deixadas pelo briefing. São escolhas desta solução, sem alegação de validação com usuários.

| ID | Decisão e motivo | Consequência |
| --- | --- | --- |
| P01 | Somente o Entregador confirma que conversou, por ação explícita. A confirmação humana evita inferir atendimento pela leitura ou pela tentativa de ligação. | Ler, copiar telefone, abrir o discador ou aguardar não muda o status. Admin e Loja acompanham, sem confirmar, cancelar ou reabrir o contato. |
| P02 | O Admin combina status, busca, loja, entregador e período de criação para localizar contatos e acompanhar a operação. | Limpar filtros recupera os resultados correspondentes; ausência de resultados não remove registros. |
| P03 | O Entregador distingue ausência de pendências, carregamento e falha de conexão, para não comunicar tranquilidade quando os dados são desconhecidos. | Um novo contato aparece após atualização do serviço; erro não é tratado como lista vazia. |
| P04 | O canal básico é o aviso dentro do app, simulado e criado junto do registro. Permite demonstrar o fluxo sem depender de provedor externo. | A versão pública acrescenta Web Push opcional. Falha ou recusa do push não impede registrar o contato e não significa atendimento. |

## 4. Solicitação, validação e repetição

- **Referência:** obrigatória, de 1 a 40 caracteres após remover espaços nas extremidades. Não validar existência; `0` é válido.
- **Mensagem:** obrigatória, de 5 a 500 caracteres após remover espaços nas extremidades.
- **Telefone de retorno:** obrigatório, com DDD e 10 ou 11 dígitos após remover a formatação. Não verificar titularidade ou existência do número.
- **Nome:** opcional, até 60 caracteres; sem preenchimento, a interface usa “Equipe da loja”.

A Loja revisa os dados antes de enviar. Nome e telefone editados são mantidos por loja durante a sessão da interface; enviar limpa referência e mensagem. Consultar histórico ou detalhes preserva o rascunho.

Uma referência igual à de outra pendência da mesma loja exige confirmação para novo envio. A comparação preserva maiúsculas, espaços internos e zeros à esquerda. Referência de contato já atendido não bloqueia nova solicitação.

Enquanto envia, a interface impede novo clique. A API reconhece a mesma tentativa e devolve o registro já criado, sem duplicá-lo. Reutilizar a identidade da tentativa com outros dados é rejeitado. Sucesso só é apresentado após resposta de confirmação do serviço.

Falhas preservam os campos e permitem nova tentativa consciente. Não há fila offline nem reenvio automático de mutações. Após resposta incerta, o estado é reconsultado. Confirmar novamente um contato atendido não cria outro evento ou horário de atendimento.

## 5. Administração

O Admin consulta contatos com filtros combinados, ordenação, paginação, detalhe e exportação CSV. Lojas e Entregadores são consultas de leitura; não são cadastros editáveis.

- **Pausa por loja:** exige motivo e impede novos contatos dessa loja no servidor. Retomar permite novos envios. Contatos existentes continuam disponíveis para confirmação; recuperar uma tentativa já aceita não cria outro contato.
- **Tempo de atenção:** inteiro positivo, inicialmente 15 minutos. Orienta o destaque de pendências e o lembrete de push quando habilitado; não é SLA validado nem confirmação automática.
- **Edição de configurações:** sem edição local, o formulário acompanha o servidor. Com rascunho, preserva a edição e informa o valor recebido. A última escrita aceita prevalece.
- **Limpar ou restaurar exemplos:** exige confirmação e afeta toda a operação conectada. Limpar remove contatos; restaurar repõe os exemplos com horários renovados. Ambos restauram configurações e invalidam tentativas da operação anterior.

Indicadores contam solicitações criadas no período escolhido. A visão de pendências considera contatos ainda não atendidos de qualquer data. Atividade recente usa a última mudança real do contato no período do evento.

## 6. Demonstração, notificações e memória

**Público:** todos os navegadores e dispositivos compartilham a mesma operação, sem salas por visitante. Lojas e entregadores têm vínculos predefinidos; selecionar outro participante muda o contexto, sem criar uma conta. Os exemplos incluem contatos pendentes e atendidos. Participantes, telefones e situações são fictícios, sem integração com as empresas representadas.

Os apps consultam a API por HTTP e recebem avisos de atualização por SSE. Recarregar reconsulta os registros enquanto o processo está ativo. Retomar a conexão ou voltar ao primeiro plano reconcilia os dados; uma falha nunca substitui silenciosamente a API por um mock local.

O estado fica na memória do servidor, com limite de 500 contatos na operação pública. Reiniciar o processo pode perder registros e configurações; sem restauração explícita, começa pelos exemplos. Não há banco nem persistência durável. Rascunhos e preferências de interface não equivalem à persistência operacional.

**Web Push:** a versão pública do Entregador inclui PWA, Service Worker e ativação opcional de notificações. Depende de configuração do servidor, suporte e permissão do navegador. Abrir um aviso não confirma conversa; aceite do provedor não comprova exibição ou leitura. Instalação e permissão no Android foram relatadas por Gabriel; recebimento com tela bloqueada e validação no iPhone permanecem pendentes. [Registro dos testes físicos](https://chama-portfolio.vercel.app/engineering/entregador).

**Execução local:** o checkout principal conserva versões anteriores do Entregador e da API, sem Web Push. A demonstração pública e os previews privados têm processos separados. Cenários explícitos de revisão usam memória local isolada. A quantidade de exemplos pode variar por revisão. [Arquitetura e limites](https://chama-portfolio.vercel.app/engineering/architecture) e [fontes por componente](https://chama-portfolio.vercel.app/engineering/architecture).

## 7. Fora da entrega e validação

Não há autenticação de produção, banco durável, mapas, rastreamento ou avaliação do entregador. Confirmação bilateral, apoio do Admin, chat com IA, perfis e alternância de temas nos apps são evoluções de backlog, não regras implementadas por esta documentação.

As evidências técnicas estão nas fichas de [Loja](https://chama-portfolio.vercel.app/engineering/loja), [Entregador](https://chama-portfolio.vercel.app/engineering/entregador) e [Admin](https://chama-portfolio.vercel.app/engineering/admin). Não houve pesquisa com usuários nem medição de benefício operacional. Preparação da apresentação e publicação não comprovam apresentação realizada ou submissão ao Classroom.
