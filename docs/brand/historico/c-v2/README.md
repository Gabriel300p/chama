# Chama — case de identidade visual

Página longa em português, com contexto e processo visual, oito cenas e download do kit 2.0. A direção aprovada combina bairro e estúdio, IA e fotos gratuitas, grafismos moderados e dispositivos com arte da marca até a chegada das telas dos apps.

## Escolhas confirmadas

Gabriel aprovou o refinamento C revisão 02: “Beleza está bom.” No fechamento do escopo escolheu apenas página longa, oito aplicações, ZIP atualizado, grafismos moderados e processo explicado visualmente sem excesso de texto. Não inclui implementar a marca nos apps.

O símbolo aprovado é a origem de `../final/source/`; o anterior está em `../historico/c-v1/`. O estudo comparativo em `../refino-c/` é histórico.

## Referências efetivamente inspecionadas

- Vakeso: ritmo, abertura fotográfica, grandes espaços e aplicações digitais/físicas. Inspecionadas imagens do case do próprio autor em https://www.vividmotion.co/projects/vakeso, além da página Dribbble fornecida.
- Homly: colagem editorial, sinalização e materialidade. Inspecionado o quadro principal do Dribbble.
- Flaren: papel, sombras e organização das peças. Inspecionados os mockups e a papelaria indexados no CDN público do Behance.
- Tempo: foto contextual e composição tipográfica. Inspecionada a imagem de corredor na floresta, publicada no CDN público do projeto.
- Uncommon: fotografia com aplicação em vestuário, enquadramentos próximos. Inspecionada a composição de relógio e jaqueta.
- Minto: consistência cromática e aplicações discretas. Inspecionados o quadro marca/ícone e a camiseta com comparação de escalas.

Links originais em `../../human/brand-references.md`. As páginas Behance retornaram 403; foram usadas apenas imagens públicas indexadas dos projetos. As referências não foram copiadas para a entrega e não alteram as escolhas já aprovadas de símbolo, cor ou fonte.

## Produção

`tools/build.py` otimiza as imagens e gera aplicações SVG editáveis com as fontes e bases incorporadas. As composições são nativas; os arquivos exatos do logo são inseridos em contornos. `components/device-mockup.js` aceita `screen-src` e `screen-alt` por dispositivo, preservando o posicionamento e restaurando a arte quando a imagem é removida.

As imagens foram produzidas pelo `image_gen.imagegen` integrado. Prompts completos em `assets/image-prompts.json`; arquivos finais em `assets/photos/`. Origem de todos os recursos em `assets/sources.json` e no crédito do kit.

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

A página local está em `/case/`. `tools/export-site.py` copia o case para a raiz do Site, troca os caminhos de arquivos por `/kit/` e preserva as rotas históricas. O acesso privado existente deve ser mantido.
