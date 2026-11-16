# Home da Central — apps em 3D

Gabriel escolheu três cards equivalentes, a paleta do capacete do estado vazio, reutilização dessa imagem e duas cenas novas: fachada comercial para Loja e monitor com indicadores em volume para Operação.

## Implementação

A abertura usa AppCards com três links completos, uma ilustração, título, descrição e ação por app. Mantém os destinos existentes e a abertura em nova aba. O acesso à demonstração posterior passa a apontar ao roteiro, consolidando os links diretos na abertura. A apresentação continua usando os prints reais das três interfaces.

As superfícies usam os tokens claro/escuro da Central, sem borda decorativa. As imagens usam object-fit contain e conservam suas transparências; não são recortadas. Cards em três colunas a partir de 1024px e empilhados abaixo disso. Foco visível e uma parada de teclado por card.

Os três PNGs ficam em `packages/assets/src/illustrations/apps`, acessíveis pelo export por caminho já existente de `@chama/assets`. Não há alteração de API pública, regras de produto ou arquivos dos apps de negócio. O arquivo do capacete foi lido da frente paralela e copiado byte a byte; esse checkout não foi alterado.

## Imagens e referência

Referência inspecionada: capacete teal com café do estado vazio do Entregador. Sua contribuição é concreta: materiais foscos com textura fina, formas arredondadas, luz superior suave, sálvia/creme/grafite e laranja discreto. O pedido de reutilização, a paleta e os três cards são escolhas explícitas de Gabriel para esta home.

Loja e Operação foram criadas com a ferramenta integrada de imagens, usando a referência para substituir os objetos e preservar a família visual. Não há pessoas, texto ou logo gerados nas cenas. A nova fachada e o novo monitor são implementação da direção escolhida, ainda sujeitos à avaliação visual de Gabriel. Origem, dimensões e hashes em `packages/assets/src/illustrations/apps/provenance.json`.

Os três arquivos são PNGs RGBA de 1254 × 1254, somando aproximadamente 4 MB. Os originais transparentes são preservados; não foi acrescentada uma etapa de compressão com perda. Não houve nova configuração de provedor ou serviço de geração externo à ferramenta integrada. O ZIP do kit de marca permanece na versão existente.

## Validação e publicação

Tipos e lint do projeto docs, build e limites de dependências. O roteiro `npm run test:docs:home` confere 1440, 1024, 768 e 390px nos dois temas: cards equivalentes, sequência móvel, imagens completas, links preservados, foco, ausência de overflow e acessibilidade. Também verifica o acesso ao roteiro e os três prints na apresentação. A regressão de interação da apresentação preserva suas etapas, histórico, tema e navegação móvel.

Destino: a [home privada existente](https://pure-pandora.tail323ebb.ts.net:14443/). [Evidências](../evidence/chama-home-3d/README.md).
