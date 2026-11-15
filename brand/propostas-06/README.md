# Chama · rodada 06 · direção C escolhida

Esta rodada preserva a comparação do plano aprovado por Gabriel em 15/11/2026. Gabriel escolheu **C — Assinatura**, com o comentário “Gostei da C.”. [Registro da escolha](selection.json). O fechamento e o kit estão em **[brand/final](../final/README.md)**; A e B não foram selecionadas.

**[Abrir a comparação no navegador](https://chama-marca-estudo-06-gabriel-20261115.gabriel-andrade200p.chatgpt.site/estudos/)** — comparação histórica, com acesso pela conta proprietária. A raiz do mesmo Site passa a apresentar o kit final. [Registro da primeira publicação](publicacao.json). A documentação interna não foi enviada ao Site.

- [Comparação navegável](index.html), com as mesmas cores, textos e aplicações para A, B e C.
- [Comparação em PDF](comparacao.pdf).
- [Visão lado a lado](previews/comparacao.png) e aplicações completas: [A](previews/a.png), [B](previews/b.png), [C](previews/c.png).
- [Manifesto e proveniência](manifest.json), [verificação técnica](verification.json).

## Briefing confirmado

- Concluir somente o kit da marca, para digital e impressão. Apps, protótipo e materiais de produto existentes não recebem alterações nesta tarefa.
- Laranja queimado como protagonista; teal para apoio. Base enviada: `#EA580C`, `#134E4A`, `#A7C4B5`, `#FEF3C7`, `#334155`, `#0F172A`. Ajustes sutis são permitidos após comparação. O slate repetido na mensagem foi deduplicado.
- Redesenhar a chama. Gabriel criticou a falta de equilíbrio e a aparência de pingo dentro do símbolo anterior: “Não tem simetria, tem como se fosse um pingo dentro da forma.” Depois esclareceu preferir **equilíbrio visual**, sem exigir simetria vertical exata.
- Fonte sem serifa expressiva. A escolha anterior de Instrument Sans foi reaberta.
- Referência fornecida: [Flame logo concept pt.3 — Vadim Carazan / Wegrow](https://dribbble.com/shots/19984420-Flame-logo-concept-pt-3). Comentário: “Se for bem parecido com esse já está bom”. O usuário confirmou que a referência orienta **símbolo e tipo de letra** e escolheu **cores chapadas**.
- Comparar três conjuntos antes de fechar o kit. “chama” em caixa baixa permanece a hipótese de composição do plano aprovado.

## Contribuição das referências

A imagem do Dribbble foi efetivamente aberta e inspecionada. Contribui com base arredondada, duas pontas, integração da camada interna ao contorno e letreiro encorpado de curvas marcantes. O degradê, o nome “Flamy” e as cores da imagem não foram adotados. Os caminhos SVG desta rodada foram desenhados no gerador; não foram extraídos ou traçados do arquivo da referência.

A prancha e o post da rodada 03 também foram inspecionados na descoberta: contribuíram com o contexto de bairro, mensagem direta e composição espaçada. A antiga paleta oliva, o símbolo e a Instrument Sans não são tratados como aprovados para a nova identidade.

Pesquisa tipográfica: [Bricolage Grotesque, de Mathieu Triay](https://ateliertriay.github.io/bricolage/) e [Gabarito, da Naipe Foundry](https://github.com/naipefoundry/gabarito). Ambas as famílias são distribuídas com licença OFL, incluída nesta pasta. A usa Bricolage 700; B usa Gabarito 800; C usa Bricolage 680 com dois “a” vetoriais de um andar desenhados para o letreiro. Esses ajustes não alteram os arquivos das fontes nem criam uma fonte nova para os apps.

As seis cores base foram preservadas na comparação. O tom `#F5A261` foi apresentado como derivação tonal somente para a camada da chama e integra o conjunto C escolhido. A camada toca o contorno externo; não existe um furo interno com forma de gota. A versão monocromática preserva a silhueta.

## Validação e continuidade

O renderizador conferiu carregamento das duas fontes e de todas as imagens, sem erros de navegador ou transbordamento horizontal em 1440, 768, 390 e 320 px. Os 21 SVGs foram analisados como XML: todos usam contornos, sem texto ou imagens externas. O PDF tem cinco páginas A4, texto selecionável e logos vetoriais; sua página de aplicação foi renderizada e inspecionada, assim como a comparação lado a lado e as aplicações das três direções em desktop e mobile.

Os [contrastes calculados em sRGB](contrastes.json) são 5,02:1 para navy sobre laranja, 16,03:1 para navy sobre creme, 8,51:1 para teal sobre creme, 9,30:1 para slate sobre creme e 5,06:1 para teal sobre sálvia. Branco sobre laranja (3,56:1) e teal sobre laranja (2,66:1) não são usados para texto pequeno. Esses resultados validam as combinações específicas; não significam auditoria dos apps.

As amostras 16/24/32/48 px são evidência de comparação, não a aprovação de um mínimo definitivo. Não se afirma que os apps receberam a fonte ou que houve melhoria demonstrada no uso do produto.

Continuidade: o checkpoint visual foi resolvido pela escolha da C. Seu fechamento mantém o tom da camada apresentado e produz o kit v1.0, com registro e verificação em `brand/final`. Não há implementação da marca nos apps nesta tarefa.

O registro está nesta continuidade do projeto. A referência e o feedback **não foram integrados ao corpus canônico de Pandora** nesta etapa; caso seja retomada essa captura, usar o URL, os comentários acima e o checksum em `manifest.json`, pelo fluxo de publicação existente. Nenhuma preferência global foi inferida.

## Reprodução

Na raiz do repositório, usando Node/Playwright já instalados:

```sh
python3 -m venv --system-site-packages brand/.work/revisao-06/.venv
brand/.work/revisao-06/.venv/bin/python -m pip install -r brand/propostas-06/tools/requirements.txt
brand/.work/revisao-06/.venv/bin/python brand/propostas-06/tools/build.py
node brand/propostas-06/tools/render.mjs
```

O manifesto mantém URLs e SHA-256 das fontes consultadas; o gerador recusa bytes divergentes. Os SVGs de logo contêm contornos e não dependem de fontes instaladas. A página carrega fontes locais e não faz chamadas externas. A imagem de referência fica somente na área de trabalho ignorada, sem redistribuição neste pacote.
