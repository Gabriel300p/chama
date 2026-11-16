# Refinamento e nova localização

[Processo de design → Evolução do Entregador](https://pure-pandora.tail323ebb.ts.net:14443/design/evolution/entregador).

Pedido de Gabriel: “Melhore o espaçamento, hierarquia, botões e refine o que puder
dos textos ao lado de cada tela.” Pediu também retirar as legendas “Revisão 05 ·
Registro histórico” e “Ampliar captura ↗” e encontrar um lugar fora de Produto.
Preferência restrita à documentação desta tela no Chama.

## Alterações

- Nova categoria Processo de design e rota `/design/evolution/entregador`.
  O endereço anterior redireciona com âncora; não há entrada em Produto.
- Capítulo largo, índice recolhido, imagens maiores e separação maior das colunas.
  No celular, primeiro o raciocínio e as ações, depois a captura centralizada.
- Textos encurtados, com Contexto em destaque, A mudança e O critério com pesos
  distintos. Panorama e notas também ficaram mais diretos.
- Legendas de revisão/ampliação retiradas de todas as figuras. A imagem continua
  clicável, com nome acessível e foco. Situações relevantes ficam no arquivo.
- Button nativo, dois papéis visuais, altura mínima de 48px, ícones de saída e
  adaptação para telas estreitas. Links das versões preservadas têm área maior.
- Sem alterações nos originais, no manifesto ou nas funções dos apps.

## Integração e verificação

O destino recebeu uma atualização concorrente do Admin durante esta rodada.
O capítulo foi integrado em `/root/workspaces/welearn-chama`, com os estilos
compartilhados atuais, para preservar as duas frentes em builds futuros. As
alterações do Admin e o CSS comum não foram sobrescritos. O checkout
`chama-central-wefit` conserva a preparação da evolução, mas a fonte integrada
desta rodada é o checkout principal.

Build com `CHAMA_OUTPUT_DIR=/root/.cache/chama-evolution-refinement-dist`, evitando
esvaziar a pasta servida. Lint, TypeScript, build e fronteiras passaram.
`integrated-qa/report-layout.json`, `report-archive.json` e
`report-navigation.json` registram os quatro grupos do navegador e dez auditorias
Axe, sem violações. As regressões da apresentação passaram com três auditorias
adicionais na preparação. O runner permite grupos independentes e configura
explicitamente o viewport móvel ao testar o menu.

Inspecionadas as capturas de abertura clara, marco do carrossel, arquivo e tema
escuro no celular. Os limites das figuras, ações de 48px, ausência das legendas,
posição no menu, redirecionamento com hash, ampliação, teclado e as 26 imagens
foram conferidos. As capturas antigas são a referência direta para este ajuste,
com a tipografia e os tokens editoriais já escolhidos; nenhuma nova imagem ou
dependência foi criada.

`live-readback.json` comprova 38 arquivos idênticos ao build. Foram acrescentados
24 assets e mantidos 217 arquivos idênticos, com index substituído por último e
backup anterior. Rotas antigas e novas foram verificadas, sem reiniciar serviços.
`live/` contém a conferência no endereço publicado. O acesso continua privado.

Testes automáticos e inspeção visual não comprovam ganho de compreensão por
usuários. O feedback de Gabriel sobre este refinamento continua sendo a avaliação
humana; não houve teste em telefone físico ou nova pesquisa.
