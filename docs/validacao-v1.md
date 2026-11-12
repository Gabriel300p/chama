# Validação da primeira versão

Execução em 12/11/2026 sobre a implementação da branch `feat/chama-v1`. As verificações de navegador usaram o endereço HTTPS do Tailscale, Chrome com sandbox ativo e dados fictícios digitados durante a execução.

## Resultado

| Verificação | Resultado |
| --- | --- |
| `npm test` | 10 testes de domínio aprovados: criação/aviso compartilhados, referência livre incluindo zero, atendimento manual/idempotente, registro inexistente, configuração histórica, pausa/retomada, filtros, validação e reinício durante operação. |
| `npm run typecheck` | Aprovado, incluindo a referência do catálogo de preview. |
| `npm run check:app` | Formatação, imports e regras recomendadas de lint nos novos componentes e arquivos funcionais alterados. |
| `npm run build` | Build de produção gerado com sucesso. |
| `tests/e2e.mjs` | 10 verificações de percurso aprovadas pelo HTTPS, sem erros de JavaScript. |
| Axe | Oito auditorias sem violações detectadas nas regras WCAG 2 A/AA e 2.1 A/AA selecionadas. Não equivale a certificação ou avaliação completa com tecnologia assistiva. |
| Responsividade | Sem transbordamento horizontal em larguras 1440, 1024, 768, 390 e 360px; desktop e celular revisados visualmente. |

O percurso cobre validação com dados preservados, duplo clique sem duplicação, criação, privacidade dos telefones, aviso do entregador, foco no diálogo e Escape, cancelamento e confirmação manual, atualização no Admin, busca/filtro vazio, configuração, pausa/retomada, novo contexto, reinício com confirmação e ausência de persistência após recarga.

As oito auditorias cobrem Solicitante desktop, Entregador desktop, Admin desktop, detalhes administrativos, configurações desktop e as três visões principais no celular. A primeira execução revelou contraste insuficiente em textos secundários; as cores foram ajustadas e a execução final passou. A revisão de tablet também corrigiu o posicionamento do texto acessível dentro da tabela. Os testes aguardam o fechamento dos diálogos e estabilização do layout antes de medir transbordamento.

## Evidências

- [Relatório de navegador](evidence/v1/report.json).
- [Solicitante em desktop](evidence/v1/01-solicitante-desktop.png).
- [Confirmação do envio](evidence/v1/02-envio-confirmado.png).
- [Entregador em desktop](evidence/v1/03-entregador-desktop.png).
- [Admin em desktop](evidence/v1/04-admin-desktop.png).
- [Configurações](evidence/v1/05-configuracoes-desktop.png).
- [Admin no celular](evidence/v1/06-admin-mobile.png).
- [Solicitante no celular](evidence/v1/07-solicitante-mobile.png).
- [Entregador no celular](evidence/v1/08-entregador-mobile.png).

## Rastreabilidade

| Aceite | Evidência |
| --- | --- |
| CA01–CA05 | Troca de perfil na mesma aba, envio com referência inexistente, mesmo registro em três visões, telefone interno ausente do Solicitante/Entregador e presente nos detalhes do Admin. |
| CA06–CA08 | Lista com dois contatos, confirmação manual e filtros por status/busca; remover filtros preserva os registros. |
| CA09 | Nome da loja e dados do entregador alterados: novo contato captura novos valores e o anterior permanece original; pausa bloqueia envio e retomada o libera. |
| CA10–CA11 | Vazio inicial/reinício do Entregador; aviso simulado, sem envio externo; reload inicia sessão vazia. |

Não foram realizados testes de contato externo, sincronização entre abas/dispositivos ou autenticação: esses comportamentos não fazem parte desta implementação. Copiar telefone é uma conveniência local com tratamento de erro; não representa uma ligação realizada.
