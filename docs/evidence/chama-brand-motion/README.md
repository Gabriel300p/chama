# Chama · movimento da marca e ilustrações

Entrega solicitada por Gabriel: galeria na própria Central, junto ao kit; quatro usos do logo; direção sutil e acolhedora; versões web; intro não bloqueante no primeiro acesso; peças das ilustrações acompanhando a rolagem e revertendo ao subir. O plano foi aprovado antes da implementação.

## Implementação

`/brand/movimento` é carregada sob demanda, com intro (3s), loading (1,6s em loop), encerramento (2s) e social (3s, quadrada/vertical). Controles independentes de reproduzir, pausar e reiniciar. Fora da tela ou com documento oculto, o relógio pausa. A assinatura usa diretamente os SVGs aprovados, com recortes independentes de símbolo e letreiro; a variante social vertical usa o SVG vertical canônico. A intro do cabeçalho registra a execução na sessão da aba, com recuperação em memória se o armazenamento estiver indisponível.

A home mantém cards, conteúdo e links. Cada cena usa duas camadas transparentes com deslocamento e rotação diferentes, vinculadas à posição do próprio elemento. O centro recompõe a cena. Framer Motion já estava instalado; nenhuma biblioteca ou serviço foi adicionado. Como o hook instalado de movimento reduzido captura somente o valor inicial, uma assinatura `matchMedia` própria atualiza a preferência também com a página montada. Redução de movimento ou falha de camada renderiza o PNG original; a reprodução manual da galeria permanece disponível.

Camadas produzidas pelo `image_gen` integrado, após inspeção dos três originais. Pedidos individuais, origem e hashes em `packages/assets/src/illustrations/apps/motion/`. Foram reconstruídas pequenas áreas antes encobertas; não são modelos 3D e não são cópias pixel a pixel dos originais. Os seis WebPs somam 150.010 bytes. Logo, kit e PNGs originais preservados. Não houve assinatura de serviço ou uso de API paga adicional; geração integrada e infraestrutura existente continuam sujeitas às suas cotas.

## Referências e verificação

Referências visuais inspecionadas: home escura da entrega `chama-central-motion` para composição; `brand/case/previews/brand.png` para assinatura, cores e proteção; sacola/terminal v2, capacete/café v1 e prancheta/cartão v2 para material, luz e registro das camadas. As imagens estáticas orientam a composição; o movimento foi conferido em execução e por capturas de fases, sem atribuir timing às referências estáticas.

- `motion-report.json`: controles, duração/loop, pausa fora da tela, intro por sessão, rolagem e reversão, amplitudes independentes, celular, preferência alterada em execução, reprodução manual com redução, armazenamento indisponível e recuperação de falha de assets. Sem erros de execução nos cenários.
- `light-report.json` e `dark-report.json`: home e galeria em 320/390/768/1024/1440px, sem overflow horizontal, imagens quebradas ou violações Axe WCAG A/AA nos 20 cenários.
- Capturas `motion-*`: início, meio e repouso; capturas `light-*`/`dark-*`: composições desktop e celular. Inspeção visual concluída; não equivale a pesquisa de usabilidade nem a nova aprovação estética.
- Lint, typecheck, build da Central e fronteiras passaram. O aviso de bundle principal acima de 500 KB já existia e permanece.

A integração e a verificação dos destinos estão registradas em [publication.json](publication.json). Somente a Central é atualizada; os artefatos publicados dos demais apps e a configuração de API permanecem preservados.

## Concorrência durante a publicação

A Central recebeu o backlog de produto em `6463257` durante a preparação. A entrega incorporou esse capítulo e preservou os links públicos independentes e o contexto atual da demonstração, usando os objetos Git disponíveis. O pacote final parte do artefato dessa revisão e mantém os 202 arquivos dos outros apps idênticos. O primeiro candidato não foi promovido; foi substituído pelo pacote reconciliado. A leitura autenticada usa arquivo de saída do curl, pois a saída textual do CLI pode acrescentar uma quebra de linha aos bytes recebidos.

## Publicado e verificado

[Galeria pública](https://chama-portfolio.vercel.app/brand/movimento) e [home](https://chama-portfolio.vercel.app/). Produção `dpl_12jTYRuJ9845zcCuy2eXoYWbtMt2`, fonte `d990125`, integrada em `afd4f2e`. O candidato inicial não foi promovido. A versão final mantém o backlog publicado durante esta tarefa e os destinos independentes dos apps.

`staged-readback.json`: 19 arquivos do candidato autenticado; `public-readback.json`: 221 arquivos idênticos ao artefato por HTTPS anônimo, incluindo os 202 arquivos retidos dos outros apps; `private-readback.json`: 14 arquivos, com TLS verificado e resolução para o IP Tailscale já usado pela entrega anterior. HTML privado foi substituído por último, com rollback do índice e retenção dos assets anteriores. Nenhum processo de API nem handler do Tailscale foi alterado.

`public-motion-report.json` e `private-motion-report.json` repetem os testes de comportamento nos destinos finais. `public-visual-report.json` acrescenta oito auditorias desktop/celular nos dois temas, sem violações. Capturas publicadas estão em `public/`; capturas de fases privadas em `private/`. A primeira captura longa do celular antecipou a pintura de uma imagem fora da tela; a revisão aguardou a decodificação e conferiu o card de Operação em viewport antes de guardar a captura final. O roteiro de QA passou a aguardar a decodificação das imagens.

Consulta dos logs de runtime do deployment entre 18:09 e 18:39 UTC retornou zero registros de erro; isso não é garantia sobre toda execução futura. Não houve contratação nem nova dependência: permanecem o uso das cotas de geração integradas e da infraestrutura existente. Nenhuma pesquisa de usabilidade ou benefício medido foi realizada.
