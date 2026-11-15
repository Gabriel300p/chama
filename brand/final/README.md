# Chama · brand kit v1.0 · direção C

Identidade produzida a partir da proposta **C — Assinatura**, escolhida por Gabriel com “Gostei da C.” nesta conversa. A chama, o letreiro em caixa baixa, os dois “a” personalizados e as cores chapadas preservam o conjunto apresentado. O tom laranja-luz da camada interna integra o conjunto selecionado.

**[Ver e baixar o kit no navegador](https://chama-marca-estudo-06-gabriel-20261115.gabriel-andrade200p.chatgpt.site)** · [Guia em PDF](guia-marca.pdf) · [Kit completo em ZIP](chama-brand-kit-v1.zip)

## Arquivos

| Pasta / arquivo | Conteúdo e uso |
| --- | --- |
| `logos/svg/` | 15 vetores: horizontal, vertical e símbolo; colorido, reverso, preto, branco e teal. Contornos, sem dependência de fonte. |
| `logos/pdf/` | As mesmas 15 versões em PDF vetorial RGB, para digital e escala livre. |
| `logos/impressao-cmyk/` | 15 PDFs vetoriais com conversão CMYK de referência, com perfil identificado em `tokens/impressao.json`. Preto monocromático usa somente K. |
| `logos/png/` | 30 PNGs com transparência: horizontal 800/1600 px; vertical 420/840 px; símbolo 256/512 px. O nome informa a largura; a altura preserva a proporção. |
| `icones/` | Favicon SVG, ICO com 16/32/48 px, PNGs por tamanho, símbolo micro, avatares SVG/PNG 512 px e ícone PNG 180 px para dispositivos. |
| `modelos/` | Post 1080 × 1350 e slide 1920 × 1080. SVGs editáveis e em contornos, PNGs e PDFs RGB/CMYK de referência. |
| `fonts/` | Bricolage Grotesque e Manrope variáveis em TTF e WOFF2, acompanhadas das licenças OFL. |
| `tokens/` | Cores HEX/RGB/CMYK de referência, tokens JSON/CSS, contrastes e perfil de impressão. Não foram aplicados aos apps. |
| `guia-marca.pdf` / `index.html` | Regras de uso, paleta, tipografia, proteção, mínimos, fundos, aplicações e downloads. |
| `source/` | Cópia dos vetores C selecionados, antes do fechamento. Mantida para rastrear a origem. |
| `manifest.json` | Versão, evidência da escolha, fontes do logo, lista de ativos e hashes dos originais. |
| `verification-browser.json`, `verification-assets.json`, `SHA256SUMS.txt` | Evidências técnicas e integridade dos arquivos distribuídos. |

## Uso do logo

O arquivo principal é `logos/svg/chama-horizontal-colorido.svg`. Use o reverso em fundos teal e navy. Em fundo laranja, use preto. Branco é uma versão de uma cor para fundo escuro; por isso pode parecer vazio quando aberto sobre branco.

Não redigite o logo. Os dois “a” são formas vetoriais desenhadas para o letreiro; eles não modificam a fonte Bricolage distribuída. Mantenha proporções, cores e espaçamento. Não acrescente sombra, degradê, contorno ou um furo em forma de gota.

Área de proteção: pelo menos ¼ da altura visível da chama, adicional aos limites do arquivo. Mínimos nominais de largura: símbolo uma cor 16 px / 4 mm; símbolo colorido 32 px / 8 mm; horizontal 120 px / 30 mm; vertical 100 px / 25 mm. O favicon usa silhueta de uma cor para manter leitura pequena.

## Cor e tipografia

Laranja `#EA580C`; teal `#134E4A`; sálvia `#A7C4B5`; creme `#FEF3C7`; slate `#334155`; navy `#0F172A`. Laranja-luz `#F5A261` é reservado à camada da chama.

Use Bricolage Grotesque para títulos e destaques, e Manrope para corpo, rótulos e números. Os modelos editáveis têm fontes incorporadas para visualização no navegador; instale os TTFs para editar em ferramentas vetoriais. Use as versões em contornos ou PDFs para preservar a aparência sem fontes instaladas.

Os textos dos modelos editáveis e em contornos usam o mesmo desenho da família tipográfica e não os “a” personalizados do logo. As duas famílias têm licença OFL incluída; não foi contratada fonte comercial.

## Impressão

Os SVGs e PDFs RGB preservam as cores sRGB originais. Os PDFs CMYK são conversões de referência pelo perfil local **Artifex CMYK SWOP**, intenção perceptual, com identificação e SHA-256 do perfil em `tokens/impressao.json`. O perfil não é redistribuído. Esses arquivos não são certificados PDF/X nem constituem uma prova de cor; a gráfica deve definir seu perfil de saída e condições de produção.

O preto monocromático é 0/0/0/100 K. As versões coloridas usam a conversão do perfil, inclusive navy e teal. Post e slide são composições digitais sem sangria; os vetores podem ser adaptados à medida e sangria do material impresso.

## Validação e limite da entrega

O kit é verificado quanto a vetores, PDFs, formatos e dimensões raster, transparência, fontes, links de download, cores e contraste. O guia é inspecionado em desktop, celular e PDF; os símbolos são vistos em 16/24/32/48 px e as assinaturas nos tamanhos mínimos documentados. Os relatórios registram os resultados efetivamente observados.

Resultado observado: 15 SVGs, 30 PDFs de logo vetoriais e 30 PNGs transparentes; ICO com três tamanhos; modelos editáveis e em contornos com renderizações equivalentes. Guia com oito páginas, fontes e imagens carregadas, sem erros de navegador, sem transbordamento entre 320 e 1440 px e sem violações na checagem automática WCAG A/AA. As aplicações, a escala real, as versões do logo e páginas do PDF foram efetivamente abertas para inspeção visual. Essa checagem não equivale a um teste de uso com pessoas.

Esta entrega conclui a identidade e o kit. A marca não foi instalada nos apps, no protótipo ou nos documentos antigos de produto. Não houve teste com usuários ou prova física de impressão. A hospedagem reutiliza o Site privado da comparação, com o mesmo acesso proprietário; as três propostas permanecem no histórico `/estudos/`.

## Reprodução

Na raiz do repositório, com Node/Playwright já instalados:

```sh
brand/.work/revisao-06/.venv/bin/python -m pip install -r brand/final/tools/requirements.txt
brand/.work/revisao-06/.venv/bin/python brand/final/tools/build.py
node brand/final/tools/render.mjs
brand/.work/revisao-06/.venv/bin/python brand/final/tools/package.py
```

O gerador usa os originais selecionados em `source/` e as fontes incluídas. A conversão CMYK requer o perfil identificado acima no caminho de instalação registrado no código. O empacotador valida os resultados e cria o ZIP e a lista de hashes. As ferramentas e dependências são locais à produção do kit; não acrescentam dependências aos apps.
