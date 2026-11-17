# Filtro de entregador — 17/11/2026

Gabriel relatou três opções com o mesmo nome em Contatos do Admin. Reproduzido
no endereço público: três opções “Gabriel”. `Participants` representa vínculos
por loja; as três entradas têm o mesmo `courierId`. O filtro agora deduplica por
esse identificador, mantendo entregadores distintos mesmo se forem homônimos.

Tipos, lint, build do Admin e fronteiras passaram. No cenário local explícito
`normal`, o navegador confirmou uma opção Gabriel, seleção `courier=rafael`,
remoção `courier=all` e três opções independentes no filtro de loja. Não houve
alteração de dados, API ou vínculo entre lojas e entregador, nem dependência ou
serviço novo. A captura local documenta o resultado.

A base é a publicação atual 4e13786 com sua documentação 176e170, preservando a
recuperação de atualizações. O preview local comum recebeu 403 no handshake,
pois sua origem não está autorizada na API pública; foi usado o cenário local
já suportado, sem alterar essa proteção. A conferência final ocorre no endereço
público com sua API normal.

Publicado em https://chama-admin.vercel.app/contatos, READY/produção, fonte limpa
6ab2e7e. Release, HTML e chunk de Contatos conferem por SHA-256. No endereço
público, 1440 e 390 px passaram: uma opção Gabriel, seleção, limpeza e as três
lojas preservadas; nenhum erro de página. Sem escritas ou reinício da API.
