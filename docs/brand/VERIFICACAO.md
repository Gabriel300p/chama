# Verificação · marca 2.1.2

A identidade aprovada foi preservada por hashes de origem antes e depois da geração. O kit contém 15 SVGs, 30 PNGs transparentes em duas resoluções, 30 PDFs vetoriais RGB/CMYK e quatro PDFs de modelos. PDFs sem imagens rasterizadas; arquivos PNG com dimensões e canal alfa verificados. ZIP sem erros de CRC e reproduzido duas vezes com o mesmo SHA-256: `7c109aea86e1d2fae0791ae052800fddea256758127f06950450d2012ad2dfb9`.

Typecheck, lint e build de `docs` e `marca` passaram; as fronteiras não detectaram imports proibidos. A folha editorial preservada da landing tem dois avisos legados de especificidade. O bundle principal da Central mantém o aviso anterior de tamanho. A conversão CMYK é referência, sem prova física ou certificação PDF/X.

O navegador verificou os seis capítulos e a galeria em 320/390/1440 px, nos dois temas: 42 auditorias WCAG A/AA sem violações, 51 verificações de layout, navegação por teclado, redirecionamentos e aliases de download, sem erros de execução. A landing preservou a geometria da versão publicada em cinco larguras (diferença máxima: 0 px), com imagens/fontes decodificadas, controles, links, guia portátil e ZIP validados. A regressão de movimento passou, incluindo reprodução, pausa, loop, sessão, rolagem/reversão e redução de movimento.

Capturas foram inspecionadas; os checks não equivalem a pesquisa de usabilidade ou benefício medido. Resultados curados em `docs/evidence/chama-brand-final/`. A publicação e a conferência dos destinos ainda estão pendentes. A recuperação dos materiais anteriores está documentada no [README](README.md).
