# Atraso, confirmação e detalhe dos contatos

Pedido de Gabriel em 25/11/2026: “De um pouco mais de destaque para quando estiver atrasado no entregador também”; “Na loja, deixe o botão de deslizar para finalizar igual o do entregador. Ele não está ficando verde com a animação.”; “no admin, deixe a modal de detalhe igual fixmos na loja. Adaptando oq precisa para o admin”. Escopo restrito a estes elementos do Chama.

## Referências e resultado

- A [modal da Loja](../app-evolution/images/loja-detalhe-atual.png), inspecionada em pixels, contribuiu com cabeçalho compacto, ordem da mensagem/histórico, painel lateral e redução de bordas. O [Admin anterior](admin-before.png) mostrou a repetição de datas e a altura ocupada pelo cabeçalho.
- O [sucesso do Entregador](courier-confirm-reference.png) foi observado durante uma execução real do gesto em API isolada. A inspeção incluiu preenchimento, cor do puxador, cancelamento parcial e sucesso; a imagem fixa não foi usada para inferir o movimento.
- O [atraso do Entregador](courier-late.png) recebe rótulo e ícone no cartão e na fila, superfície laranja discreta e contorno do cartão. O limiar continua sendo o tempo de atenção configurado, sem novo SLA ou ordenação automática.
- A Loja usa os tokens de marca efetivamente importados no tema. O [gesto](store-drag.png) tem preenchimento e puxador verdes; o [sucesso](store-success.png) permanece por 900 ms, ou 80 ms com movimento reduzido, antes de concluir a apresentação. O recibo do servidor continua sendo a condição para mostrar sucesso. Falhas e respostas perdidas preservam descrição e idempotência.
- O Admin adapta a ficha da Loja em [desktop](admin-desktop.png) e [celular](admin-mobile.png). Mantém links das entidades, telefones de retorno e interno, tempo até retorno, prazo e sinais operacionais. Encerramento automático aparece como “Loja não confirmou”; a tabela mantém seus rótulos compactos. Eventos antigos sem histórico explícito conservam suas datas na linha do tempo, sem duplicar eventos existentes.

Fontes e hashes das capturas estão em [images.json](images.json). A direção permanece em `docs/design/README.md`. Não foi atribuída aprovação dos resultados a Gabriel nem preferência global para outros projetos.

## Verificação

164 testes dos apps Entregador/Loja/Admin, UI e docs passaram, incluindo três regressões do detalhe para registros antigos, preservação de comentários/ordem e prazo da Loja. Tipos, lint e builds dos consumidores passaram; fronteiras arquiteturais e auditoria do repositório também passaram.

O [relatório de navegador](browser-report.json) registra oito cenários agrupados: atraso em 320/360/390 px, comparação do gesto com o Entregador, cancelamento, sucesso persistente, falha e resposta perdida sem repetir a escrita, teclado/movimento reduzido, detalhe em 320/390/768/1440 px, cópia, links, foco e texto longo com rolagem interna. A amostra de texto do modal teve contraste mínimo calculado de 6,98:1. Não é uma auditoria completa de acessibilidade. Sem exceções JavaScript observadas. Falhas HTTP foram provocadas no teste de recuperação.

Chrome executado com sandbox e usuário sem privilégios. Escritas ocorreram somente na API de loopback, com dados fictícios e sem envio externo de push. Os builds e testes não comprovam benefício com usuários reais nem validação física em Android/iPhone. Revisão React: estado do componente preservado durante o sucesso, limpeza do timer, seleção derivada e controles Radix existentes.

## Publicação

Projetos Vercel existentes de Loja, Entregador, Admin e Central. Artefatos preparados a partir de fonte limpa, conferidos antes da promoção. A composição conserva assets anteriores e a Marca incorporada. Sem alteração ou reinício da API pública. Logs e recibos finais ficam em `output/contact-details-feedback`, ignorado pelo Git. Há consumo das cotas existentes de hospedagem; não foram acrescentados infraestrutura ou serviços pagos.
