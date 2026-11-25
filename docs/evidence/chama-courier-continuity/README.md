# Continuidade do Entregador

Pedido de Gabriel em 25/11/2026: abrir o carrossel ao receber uma pendência sem exigir seleção e melhorar a volta ao app. Escolhas confirmadas: preservar o contato aberto quando outro chega e sincronizar silenciosamente ao retomar.

## Comportamento

Fechar o histórico deixa de bloquear chegadas posteriores. Sem contato aberto, a pendência mais antiga aparece automaticamente; uma seleção válida permanece mesmo se o snapshot reordenar os registros. Fechar o histórico com pendências volta à mais antiga.

A área de contatos permanece montada durante a suspensão e a revalidação. O carregamento de tela inteira fica restrito à entrada sem dados e à resolução inicial de push. Seleção, listas, detalhes, rolagem e leitura de notificações permanecem na sessão. Os componentes existentes já cancelam gestos ao ocultar a página.

Novas confirmações aguardam as leituras de contatos e configurações; navegação e leitura continuam disponíveis. Uma confirmação enviada conserva seu recibo e não é repetida automaticamente. Após cinco segundos de recuperação pendente, um aviso discreto oferece nova tentativa sem substituir o conteúdo. Sessão expirada continua bloqueando confirmações. API, protocolo, memória compartilhada e contratos de escrita permanecem iguais.

## Verificação

- 47 testes do Entregador, incluindo sete casos de seleção automática e a revalidação lenta, aprovados. Os dois casos de fechamento do histórico falharam antes do ajuste; a preservação da seleção automática também falhou antes de memorizar o contato escolhido.
- 62 testes de dados, transporte e UI aprovados. Tipos, lint, build do Entregador, builds dos demais frontends e limites arquiteturais aprovados; auditoria do repositório sem achados nos padrões examinados.
- [Doze verificações no navegador](browser-report.json): chegada após fechar histórico, preservação de seleção, DOM/rolagem/listas/detalhes, aviso após cinco segundos, offline/recuperação, `pageshow`, teclado/confirmação, leitura de avisos, dispensa pela Loja durante saída, abertura por push, chegada durante consulta ao histórico, confirmação em andamento e sessão expirada. Cenários relacionados estão agrupados no relatório.
- Chrome com sandbox, usuário sem privilégios e API exclusiva de loopback, sem envio externo de push. Sem exceções JavaScript observadas. Erros de rede offline e HTTP 410 foram provocados pelos cenários.

Os eventos de visibilidade e restauração foram simulados no navegador. Isso não comprova a volta física do discador, tela bloqueada ou BFCache real em Android/iPhone. Não houve medição de benefício com usuários reais.

Revisão React segundo `vercel:react-best-practices`: seleção derivada durante renderização com memória da escolha automática, estado preservado pela identidade do componente, efeitos de ciclo de vida com limpeza, proteção de operações em andamento e manutenção dos controles acessíveis existentes.

## Publicação

Destinos: Entregador independente e Entregador incorporado à Central, pelos projetos Vercel existentes. A composição preserva os demais apps e os arquivos anteriores com fingerprint. A API pública não precisa ser reiniciada. Recibos completos, identidade do artefato e conferência pública ficam em `output/courier-continuity`, ignorado pelo Git. A publicação usa as cotas existentes de hospedagem; não acrescenta infraestrutura nem chamadas de inferência.
