# Evolução do Entregador · Central do Produto

[Abrir a página publicada](https://pure-pandora.tail323ebb.ts.net:14443/product/evolution/entregador)
· [Resumo na apresentação](https://pure-pandora.tail323ebb.ts.net:14443/apresentacao/construcao).

## Direção e conteúdo

Pedido literal de Gabriel:

> Em central do produto eu queria colocar a evolução dessa tela. Tivemos diversas variações e seria interessante mostrar de forma organizada, leve e com proposito onde já está toda a documentação

Escolhas: Central web; Marcos + arquivo; Resumo + página na apresentação.
Escopo: documentação do Entregador no Chama. Não se estende a gostos globais,
outras aplicações ou à central antiga no Notion.

Seis marcos: primeiras interfaces, hierarquia do contato, retomada do carrossel,
confirmação e movimento, acompanhamento e último refinamento. Cada um conecta
captura, problema percebido, mudança e critério. A citação “Deixe a gaveta de
notificações.” é de Gabriel, na retomada da composição anterior. Aprovação de
uma direção não é tratada como aprovação integral de toda implementação.

O arquivo reúne as 15 capturas da galeria preservada e 11 refinamentos posteriores.
`manifest.json` é a fonte documental: ordem, origem, SHA-256, situação e links.
Datas desconhecidas não foram inferidas. A revisão 14 mantém “Não aprovada”; a 15
é captura, sem link falso para a raiz atual; a 26 é a última iteração em revisão.
As versões com execução histórica têm links para arquivos preservados, não
reconstituições inventadas. Originais não foram alterados. As 26 imagens somam
2.622.873 bytes; são locais à distribuição documental, sem imports entre apps
ou dependência de outro checkout em runtime.

O preview visual de 15443 continua independente do app integrado de 21443.
Ambos são identificados na abertura. Publicar esta página não migra o serviço,
o layout operacional nem os dados dos apps.

## Implementação e referências

Rota carregada sob demanda, com chunk próprio. O arquivo começa recolhido e
monta suas imagens somente ao abrir; o navegador carrega capturas sob demanda.
Ampliação usa nova aba e o arquivo original. Não há autoplay, iframes, filtro ou
API nova. Sidebar, home, processo e entrega atual conectam o capítulo; a etapa
A construção recebe um resumo sem alterar as seis etapas da apresentação.

Reutilizadas a direção editorial e as referências já escolhidas da Central.
Inspecionadas: `docs/evidence/chama-central-wefit/live-home-desktop.png` para
hierarquia, navegação e espaço; capturas B/carrossel para o raciocínio histórico;
abertura, marco, arquivo e apresentação desta entrega nos dois temas. Cores e
fontes continuam nos tokens da Central. CSS novo fica limitado ao capítulo.
Nenhuma imagem gerada, dependência nova ou serviço pago foi usado.

Base final: `41c0abe`, com alterações desta tarefa no checkout
`/root/workspaces/chama-central-wefit`. A preparação inicial em `60f2dfa` foi
reconciliada com a versão mais recente antes da publicação, preservando os
refinamentos de tipografia, links da landing, app cards e biblioteca. `cmdk`,
já declarado pela UI atual, foi reutilizado da instalação existente. As mudanças
do capítulo não alteram os fontes dos apps ou pacotes compartilhados.

## Verificações concluídas

- Lint/TypeScript do app docs, build e fronteiras passaram na base final.
  O build conserva o aviso existente de chunk principal acima de 500kB.
- `qa/report.json`: quatro grupos — integridade/entrada sob demanda, seis
  combinações de layout/tema, arquivo e ampliação por teclado, entradas e trilha.
  Dez auditorias Axe sem violações. Hash das 26 imagens e bytes dos HTMLs
  históricos conferidos. Arquivo fechado não monta imagens históricas.
- `qa/presentation/interaction-report.json`: três grupos de regressão da
  apresentação, foco/histórico/recarga/tema, destinos dos apps, índice e menu
  móvel, catálogo e evidências. Mais três auditorias sem violações.
- `live/report.json`: os quatro grupos da nova página repetidos no HTTPS final,
  com mais dez auditorias sem violações e sem erros JS/HTTP capturados.
- `live-readback.json`: 38 arquivos servidos idênticos ao build, incluindo a
  entrada, chunks, 26 capturas e fontes. Rotas profundas devolvem a entrada certa.
  Cinquenta assets novos foram preparados; 191 arquivos idênticos não precisaram
  ser reescritos. Assets anteriores foram mantidos, index trocado por último,
  backup do index anterior registrado, sem reiniciar os serviços.

Chrome sandboxed sob identidade não root, usando runner do projeto. Capturas
finais da abertura clara/escura, marco do carrossel, arquivo e resumo da
apresentação foram vistas. Uma regra de link do capítulo reduzia o contraste do
botão; o ajuste ficou restrito ao novo bloco e passou nas auditorias seguintes.
O teste de ampliação aguarda a URL da imagem, evitando medir o about:blank
transitório da nova aba.

## Manutenção e limites

Para acrescentar uma revisão: preservar a imagem em `images`, registrar origem
e hash no manifesto, acrescentar seu import em `courier-evolution.ts` e rever o
texto dos marcos apenas quando a decisão mudar. A pasta documental participa
dos inputs do build Nx. Não transformar uma captura antiga em “atual” pelo link.

Runner: `tools/quality/docs-evolution.mjs`, com `CHAMA_DOCS_ORIGIN`,
`CHAMA_CHROME`, `CHAMA_DOCS_RESOLVE` e `CHAMA_EVOLUTION_OUTPUT`. Ele cria e fecha
seu próprio contexto/browser; o launcher existente mantém o sandbox ativo.
As verificações dos HTMLs históricos são somente leitura.

Demonstrado: preservação e acesso aos registros, funcionamento da navegação,
temas, teclado, imagens e publicação. Não demonstrado: compreensão por uma banca,
tempo real da apresentação, ganho de usabilidade ou teste em telefone físico.
A publicação desta tarefa continua no preview privado; não atualiza Notion ou
o portfólio público.
