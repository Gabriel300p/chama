# @chama/assets

Fonte canônica dos vetores, fontes/licenças e tokens aprovados do Chama. Apps importam este pacote, sem buscar arquivos em entregas documentais.

- `src/logos`: SVGs aprovados para uso no produto.
- `src/source`: vetores de origem do kit.
- `src/fonts`: arquivos locais e licenças OFL.
- `src/icons`: favicon e avatares.
- `src/tokens`: paleta e papéis de interface.

`npm run brand:exports` prepara cópias ignoradas em `docs/brand/final` para visualizar/empacotar o material de marca. Não edite essas cópias. O gerador Python prepara seus insumos a partir deste pacote e devolve os exports regenerados ao mesmo proprietário. Não há download de fonte ou dependência de outro checkout em runtime.
