# Chama · brand kit 2.1.1

Revisão escura do case e style guide. Identidade C com o refinamento aprovado por Gabriel: símbolo vertical e arredondado, menor na assinatura e com abertura transparente na base. Letreiro e paleta preservados.

[Ver o case e baixar o kit](https://chama-marca-estudo-06-gabriel-20261115.gabriel-andrade200p.chatgpt.site)

## Conteúdo

- `logos/svg`: 15 versões em contornos — horizontal, vertical e símbolo; colorida, reversa, branca, preta e teal.
- `logos/png`: 30 imagens com fundo transparente em duas resoluções por versão.
- `logos/pdf`: 15 PDFs vetoriais RGB. `logos/impressao-cmyk`: 15 conversões vetoriais de referência.
- `icones`: favicon SVG/ICO, ícones PNG e avatares.
- `fonts`: Bricolage Grotesque e Manrope, em TTF/WOFF2, com licenças OFL.
- `tokens`: paleta, contraste, cores CSS/JSON e identificação do perfil CMYK. `ui-dark.json` e `ui-dark.css` definem os papéis de interface; `ui-dark-contrastes.json` registra os pares calculados.
- `style-guide.html` / `style-guide.css`: fundamentos e exemplos de interface escura, com botões, campos, superfícies, foco e feedback. Abra por HTTP para carregar os módulos.
- `modelos`: modelos anteriores de post e slide atualizados com o símbolo aprovado. Não são uma apresentação do case.
- `aplicacoes`: grafismos, camiseta, bolsa, vitrine, placa, cartazes e posts em SVG editável. Os fundos fotográficos e as fontes estão incorporados. Os textos permanecem editáveis; o logo permanece em contornos.
- `aplicacoes/mockups-digitais.html`: celular e tablet com arte da marca e áreas de tela preparadas. Os componentes e as bases fotográficas acompanham o arquivo.
- `CREDITOS.md`: origem, licença e limites dos materiais.

## Uso

A assinatura principal é `logos/svg/chama-horizontal-colorido.svg`. Sobre teal/navy, use o reverso ou branco; sobre laranja, use preto. Não redigite o letreiro: os dois “a” são desenhos próprios. Preserve a proporção e o recorte transparente da chama.

Proteção mínima: ¼ da altura visível do símbolo, além dos limites da assinatura. Mínimos: horizontal 120 px, vertical 100 px, símbolo monocromático 16 px e colorido 32 px. Use navy no texto sobre laranja; branco sobre laranja não tem contraste suficiente para texto pequeno.

Paleta: laranja `#EA580C`, teal `#134E4A`, creme `#FEF3C7`, sálvia `#A7C4B5`, navy `#0F172A`, slate `#334155`. O laranja-luz `#F5A261` pertence à camada do símbolo. Bricolage para títulos, Manrope para leitura.

## Inserir telas dos apps depois

Sirva a pasta por HTTP para carregar os módulos JavaScript. Em `mockups-digitais.html`, adicione ao componente:

```html
<device-mockup data-device="phone" screen-src="tela-entregador.png" screen-alt="Pedidos de contato do entregador">
  <!-- Manter a base fotográfica e o conteúdo interno já fornecidos. -->
</device-mockup>
```

O arquivo já contém os componentes completos; altere somente os atributos. Use uma imagem de tela inteira com a proporção da área reservada (celular aproximadamente 402 × 900; tablet 864 × 540). `screen-src` substitui a arte dentro do recorte sem mudar moldura, mãos ou cenário. A imagem usa `object-fit: cover`; ajuste a exportação à proporção para evitar cortes. Remover o atributo restaura a arte da marca. Nenhuma alteração foi aplicada aos apps.

## Impressão e imagens

Os PDFs CMYK usam Artifex CMYK SWOP, intenção perceptual; preto monocromático usa somente K. São referências, sem certificação PDF/X ou prova física. A gráfica deve definir perfil de saída, tamanho e sangria. Os mockups são imagens conceituais, não arquivos técnicos para fabricar camisetas, bolsas ou adesivos.

## Uso das cores no escuro

Base grafite `#121212`, superfícies `#1C1C1C` e `#242424`, texto `#F5F5F5` e secundário `#B5B5B5`. Laranja `#EA580C` nas ações principais, com texto escuro (5,26:1). Hover e pressionado usam variações documentadas para UI, sem mudar a identidade do logo. Teal `#134E4A` é apoio gráfico/contextual com texto claro; não significa sucesso automaticamente. Ações secundárias são neutras. Creme e sálvia permanecem recursos da identidade e de materiais físicos.

Bordas decorativas não substituem limites de controle: a borda funcional `#737373` tem 3,59:1 sobre a superfície. Foco externo laranja de 2px, afastado 3px. Feedback sempre usa texto e ícone, além da cor. Os controles de referência têm altura mínima 48px. Não há modo claro nem seletor de tema nesta revisão.

Os tokens são isolados pela classe `.chama-ui-dark`. Os componentes são demonstrações, sem integração nos apps ou migração da biblioteca compartilhada. Os resultados de contraste e a checagem automática não equivalem a testes de uso com pessoas.

A apresentação é uma página longa. Não foi criada uma apresentação ou um novo guia em PDF. O guia antigo permanece no histórico do projeto e não acompanha este kit.

As seis bases dos mockups foram recuperadas da revisão 2.0. A lojista, o ciclista e a textura da revisão 2.1 foram mantidos. Todas as imagens são de IA; o logo foi aplicado separadamente a partir dos vetores aprovados. A identidade não implica vínculo com pessoas ou estabelecimentos reais. Veja os créditos antes de redistribuir materiais externos.

## Fontes do kit neste monorepo

Os vetores, fontes e tokens usados pelos apps têm fonte canônica em [packages/assets](../../../packages/assets/README.md). Antes de servir esta pasta por HTTP ou usar os scripts de exportação, execute `npm run brand:exports` na raiz. As cópias de distribuição são geradas e ignoradas pelo Git; os scripts Python também executam essa preparação. Não altere manualmente fonts/tokens/source/logos-svg/icones nesta distribuição.
