# Serviço compartilhado do Chama

Loja, Entregador e Admin consomem a mesma API em memória. O domínio define os contratos; Transport implementa HTTP/SSE; Data administra consultas e invalidação. A interface não troca o serviço por mock quando a rede falha.

## Desenvolvimento

`npm run dev` inicia a API e os três apps de produto. A API escuta em `127.0.0.1:4330`; os proxies dos apps encaminham `/api`. `CHAMA_API_PORT` e `CHAMA_API_TARGET` permitem uma instância isolada. Configurar uma origem de teste não deve encaminhar ações de reset a serviços em uso.

Sem as variáveis externas de Web Push, o aviso interno é simulado e nenhuma notificação externa é enviada. O conjunto `CHAMA_VAPID_PUBLIC_KEY`, `CHAMA_VAPID_PRIVATE_KEY` e `CHAMA_VAPID_SUBJECT` habilita a evolução opcional; não copie seus valores para o código. `CHAMA_ALLOWED_ORIGINS` configura origens explícitas para escrita. Participantes fictícios não são identidades autenticadas.

## Comportamento

A leitura devolve um snapshot. Criar exige referência, mensagem e telefone válidos e usa uma identidade de tentativa. Uma referência já pendente exige confirmação explícita; a repetição da mesma tentativa aceita recupera o resultado. Registrar retorno exige resultado e versão esperada; a mesma operação aceita recupera o recibo. Atendido e Dispensado são finais separados. Somente a Loja reabre em até 24 horas inclusivas, preservando identidade e histórico. Tentativas e reaberturas não reiniciam a espera.

SSE sinaliza alterações; o cliente reconsulta ao reconectar e retomar o app. A API revalida disponibilidade e configuração. Falhas preservam rascunhos e não significam sucesso; não existe fila offline nem reenvio automático. Limpar/restaurar exemplos exige confirmação e afeta toda a operação conectada.

O [contrato completo](public-demo.md) inclui schemas, endpoints, limites e respostas. O [guia de publicação](public-portfolio.md) descreve os artefatos e a operação dedicada. [Regras vigentes](../../regras.md).
