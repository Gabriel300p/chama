# Chama — case de identidade visual

Página longa em português, com contexto e processo visual, oito cenas e download do kit 2.1.1. A direção aprovada combina bairro e estúdio, somente fotografias de IA, grafismos moderados e dispositivos com arte da marca até a chegada das telas dos apps.

## Escolhas confirmadas

Gabriel aprovou o refinamento C revisão 02: “Beleza está bom.” No fechamento do escopo escolheu apenas página longa, oito aplicações, ZIP atualizado, grafismos moderados e processo explicado visualmente sem excesso de texto. Não inclui implementar a marca nos apps.

O símbolo aprovado é a origem de `../final/source/`; o anterior está em `../historico/c-v1/`. O estudo comparativo em `../refino-c/` é histórico.

## Direção 2.1 confirmada

Gabriel escolheu case e style guide escuros, sem alterar os apps; manter laranja e teal e rever os papéis; base grafite neutro; fotografia diurna de rua com ação; hero com foto enquadrada e texto em área própria; entregador protagonizando a abertura; refazer todo o conjunto fotográfico; fundamentos e exemplos de UI no guia. Símbolo, letreiro e famílias tipográficas preservados. O título ficou mais leve e a cor passou a ser pontual.

Referência principal: [Tempo / Run Event Brand](https://www.behance.net/gallery/249464269/Tempo-Run-Event-Brand). Foi efetivamente inspecionado o quadro público de corredor na floresta com blocos tipográficos e fotografia enquadrada. A página completa retorna 403. As contribuições são fotografia de ação, enquadramento editorial e respiro; não foram inferidos movimento de interface ou outros módulos do projeto.

As contribuições anteriores de Vakeso, Homly, Flaren, Minto e Uncommon foram documentadas na revisão 2.0, preservada em `../historico/c-v2/README.md` e no histórico Git. A revisão 2.1 usa somente imagens de IA. As bases ficam em `assets/photos/`, com prompts e hashes registrados. As fontes externas da versão anterior estão restritas ao histórico.

## Guia escuro

A seção `#guia-escuro` explica os papéis e mostra ações, entrada, superfície, feedback e estados. O documento avulso e os tokens estão no kit. O laranja sinaliza ação principal; o teal serve de apoio contextual; os controles secundários são neutros; sucesso/atenção/erro/informação têm cores semânticas próprias, texto e ícone. Os tokens CSS ficam sob `.chama-ui-dark`, sem aplicação automática aos apps.

## Produção

`tools/build.py` otimiza as imagens e gera aplicações SVG editáveis com as fontes e bases incorporadas. As composições são nativas; os arquivos exatos do logo são inseridos em contornos. `components/device-mockup.js` aceita `screen-src` e `screen-alt` por dispositivo, preservando o posicionamento e restaurando a arte quando a imagem é removida.

As imagens foram produzidas pelo `image_gen.imagegen` integrado. Prompts completos em `assets/image-prompts-v21.json` e `assets/image-prompts-v20.json`; arquivos finais em `assets/photos/`. Origem de todos os recursos em `assets/sources.json` e no crédito do kit.

Reprodução (Python com `../final/tools/requirements.txt`, Playwright e Chrome disponíveis):

```sh
python brand/final/tools/build.py
python brand/case/tools/build.py
node brand/final/tools/render.mjs
python -m http.server 8768 --bind 127.0.0.1 --directory brand
# Em outro terminal:
node brand/case/tools/verify.mjs
python brand/final/tools/package.py
```

A página local está em `/case/`. `tools/export-site.py` copia o case para a raiz do Site, troca os caminhos de arquivos por `/kit/` e preserva as rotas históricas. O acesso privado existente é mantido. A versão 2.0 fica em `/historico/v2/`, incluindo o ZIP anterior.

## Revisão 2.1.1 — seleção e posição das fotos

Gabriel confirmou a lojista na hero e o ciclista na seção seguinte, recuperando os mockups anteriores e excluindo a cena de conversa no balcão. Foram restauradas as bases de camiseta, bolsa, placa, vitrine, celular e tablet da revisão 2.0. As telas dos dispositivos permanecem escuras e substituíveis. O guia, a paleta, o símbolo e a tipografia permanecem os da revisão 2.1. A hero usa o retrato com enquadramento próprio; a seção seguinte preserva a bicicleta inteira. Nenhuma imagem nova foi gerada. A revisão anterior está em `/historico/v2-1/`.

## Retorno à hero original com o ciclista

Gabriel pediu: “Volte para a versão inical, com o hero com o bike”. A hero e a seção editorial seguinte retomam a composição da revisão 2.1: ciclista na abertura e lojista na seção de personalidade. Os mockups recuperados e o guia escuro permanecem vigentes. A mudança de centralização foi substituída por esse retorno.

## App React no monorepo · 16/11/2026

A implementação atual do case está em React/TypeScript em [`apps/marca`](../../../apps/marca/README.md), com seções nativas, demonstrações em estado React e `DeviceMockup` reutilizável. Preserva a hero com a bike e a lojista em seguida. Os estilos, tokens, fontes, fotografias e arquivos do kit continuam canônicos em `brand/`; o app os empacota no build, sem duplicação rastreada de imagens. A adaptação da marca e do design system na Central do Produto fica para uma conversa posterior; não faz parte desta migração.

Para editar o conteúdo da landing publicada, use `apps/marca/src/`; este HTML estático permanece como referência de migração. A publicação atual usa `apps/marca/dist` e `apps/marca/tools/export-site.mjs`. Os geradores dos arquivos da marca continuam neste diretório e em `brand/final`; o kit e os estilos aprovados seguem compartilhados com o app.
