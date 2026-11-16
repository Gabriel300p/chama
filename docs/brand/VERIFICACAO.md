# Verificação · marca 2.1.2

A identidade aprovada foi preservada por hashes de origem antes e depois da geração. O kit contém 15 SVGs, 30 PNGs transparentes em duas resoluções, 30 PDFs vetoriais RGB/CMYK e quatro PDFs de modelos. PDFs sem imagens rasterizadas; arquivos PNG com dimensões e canal alfa verificados. ZIP sem erros de CRC e reproduzido duas vezes com o mesmo SHA-256: `7c109aea86e1d2fae0791ae052800fddea256758127f06950450d2012ad2dfb9`.

Typecheck, lint e build de `docs` e `marca` passaram; as fronteiras não detectaram imports proibidos. A folha editorial preservada da landing tem dois avisos legados de especificidade. O bundle principal da Central mantém o aviso anterior de tamanho. A conversão CMYK é referência, sem prova física ou certificação PDF/X.

O navegador verificou os seis capítulos e a galeria em 320/390/1440 px, nos dois temas: 42 auditorias WCAG A/AA sem violações, 51 verificações de layout, navegação por teclado, redirecionamentos e aliases de download, sem erros de execução. A landing preservou a geometria da versão publicada em cinco larguras (diferença máxima: 0 px), com imagens/fontes decodificadas, controles, links, guia portátil e ZIP validados. A regressão de movimento passou, incluindo reprodução, pausa, loop, sessão, rolagem/reversão e redução de movimento.

Capturas foram inspecionadas; os checks não equivalem a pesquisa de usabilidade ou benefício medido. Resultados curados em `docs/evidence/chama-brand-final/`. A Central e a landing foram publicadas e verificadas nos endereços permanentes e privados: 27 respostas autenticadas do candidato, 179 arquivos públicos por HTTPS anônimo e 18 arquivos privados com TLS verificado. Nos destinos finais, mais 28 auditorias por Central passaram sem violações; a landing e a regressão de movimento também passaram no endereço público. Os 34 arquivos dos outros três apps e a configuração da API foram preservados.

A atualização concorrente do backlog `694ab57` foi incorporada. Fonte publicada `2d70e6a`, integrada em `c77e9b3`; metadados em [publication.json](../evidence/chama-brand-final/publication.json). O scan de runtime de 19:37 a 19:42 UTC retornou zero registros de erro em cada deployment; isso descreve apenas o intervalo consultado. Não foram adicionados serviços nem dependências de runtime. A recuperação dos materiais anteriores está documentada no [README](README.md).

Ajuste posterior: o marco “04 / A mesma marca, em movimento.” foi retirado da evolução, com índice e textos ajustados para três marcos. Publicado e conferido em desktop/celular nos destinos público e privado; a galeria continua em Expressão. Fonte `2f5c112`, integração `551d43a`; detalhes no registro de publicação.

## Enquadramento · kit 2.1.3

A margem esquerda do horizontal era 82,8 unidades, contra 28,0 à direita. O enquadramento agora reserva 55,4 de cada lado. Vertical e símbolo também foram centralizados. Os atributos dos paths permaneceram idênticos em 34 arquivos vetoriais; foram alinhadas 18 assinaturas incorporadas em aplicações e modelos. Os recortes das animações acompanham o novo enquadramento. Os 15 SVGs e 30 PNGs têm margens equilibradas; os derivados PDF preservam o alinhamento. [Comparação visual e verificação](../evidence/chama-brand-final/logo-alignment.json).

Kit 2.1.3 publicado na Central e na landing; Loja e Admin independentes reconstruídos a partir das respectivas revisões publicadas, alterando apenas os vetores de marca. Verificados 16 cenários públicos/privados, seis downloads atuais/compatíveis e a regressão de movimento no domínio final. Checks HTTP e `/api/health` passaram; os quatro deployments não tiveram registros de erro no intervalo consultado. Trabalho pendente de outras frentes preservado.
