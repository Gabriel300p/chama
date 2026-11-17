# Loja · telefone, foco, toast e botão · 17/11/2026

Pedido de Gabriel: usar o formato de toast do Admin, manter a máscara ao trocar o telefone, corrigir o foco cortado no card, reduzir o padding horizontal do botão principal e usar texto/ícone creme com contraste suficiente.

Referência: composição padrão do `ToastItem` compartilhado com o Admin; captura da Loja anterior inspecionada no navegador. Preservadas a direção escura e a composição existentes. A solicitação substitui a variante teal da confirmação anterior, sem constituir aprovação visual do resultado desta rodada.

O telefone formata durante digitação/colagem, aceita 10 ou 11 dígitos e preserva a posição do cursor ao substituir um dígito. Backspace/Delete atravessam os separadores. A restauração do cursor ocorre antes do próximo evento, evitando que um frame atrasado desfaça uma seleção nova. O formulário continua enviando dígitos pelo contrato existente.

O contêiner animado reserva 6px laterais para o contorno externo de 5px. O botão passa de 16px para 12px de padding horizontal, usa creme #fef3c7 sobre #b34309 (5,06:1) e hover #ba4509 (4,78:1). São tokens locais da ação, sem alterar os outros papéis do laranja.

Verificações: tipos, lint, testes nativos da Loja, fronteiras e build. Navegador Chromium com sandbox sob usuário sem privilégios em 1440/390/320px: digitação, fixo/celular, colagem, exclusão nos separadores, edição no meio e posição do cursor, revisão/edição/envio isolado, foco sem corte, ausência de overflow e toast padrão com fechamento. Capturas finais inspecionadas. Nenhuma sessão de usabilidade ou teste em aparelho físico foi realizada.

A publicação usa a revisão pública `ec4eaab0c9a6297483e98ebb7747a6741b1759e4` mais apenas os arquivos desta correção. Alterações pendentes de outros trabalhos no checkout principal foram preservadas. A configuração de rotas foi comparada com o arquivo do deployment anterior e permaneceu idêntica. Os envios de QA usam `scenario=empty`, sem escrever na operação compartilhada. Não foi acrescentada dependência ou serviço; foram usados os recursos de build/deploy existentes.
