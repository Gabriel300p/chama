# Chama · landing page da marca

App React 19 + TypeScript + Vite no workspace Nx. Porta de desenvolvimento 4324; preview 4424. Reproduz o case escuro aprovado, com ciclista na hero, lojista na seção seguinte, oito cenas e kit 2.1.2.

```sh
# Na raiz, com Node 22.12+ e npm:
npm ci
npm run dev:marca
npm run build:marca
npm run preview:marca
```

O build padrão do monorepo inclui `marca`. Os servidores padrão dos três apps de operação continuam independentes; a landing tem comando próprio.

## Organização e arquivos

- `src/sections/`: hero, contexto, personalidade, marca, paleta, tipografia, grafismos, aplicações, guia interativo e kit.
- `src/components/`: cabeçalho, rodapé e `DeviceMockup`. Estado das demonstrações com React; sem iframe, HTML injetado ou custom element legado.
- `src/styles.css`: importa composição aprovada em `src/styles/editorial.css`, regras do guia e tokens canônicos de `@chama/assets`. O Vite empacota as duas fontes locais com hash.
- `tools/brand-assets.ts`: prepara fotos WebP, composições SVG e kit a partir do pacote canônico e do ZIP revisado em `docs/brand/releases/`. `.brand-assets/` e `dist/` são gerados e ignorados. Não há cópia rastreada das imagens nem geração por IA durante o build.
- `dist/`: saída estática independente, com assets, fontes e downloads. Pode ser hospedada sem acesso ao checkout ou a serviços de dados. Caminhos respeitam `base` do Vite.

Para colocar telas reais nos dispositivos, passe `screen={{ src, alt }}` ao `DeviceMockup`. O recorte pertence à cena; retirar a prop restaura a arte original. Os apps de produto não são carregados como dependências da landing.

## Verificação

```sh
npm exec nx -- run marca:typecheck
npm exec nx -- run marca:lint
npm exec nx -- run marca:test
npm run check:boundaries
# Com o preview aberto:
npm run test:marca:e2e
```

O teste de navegador verifica imagens/fontes reais, cinco larguras (320–1440 px), oito cenas, acessibilidade em desktop/mobile, ações do guia, teclado, links locais, guia HTML do kit e download com hash idêntico ao ZIP canônico. Evidências geradas em `output/playwright/chama-marca-react/`.

Para comparar a composição com uma versão anterior, sirva uma extração da referência Git de recuperação indicada em `docs/brand/README.md` e informe `CHAMA_BRAND_REFERENCE`. Para testar outro build/prefixo, use `CHAMA_MARCA_ORIGIN` e, opcionalmente, `CHAMA_MARCA_OUTPUT`. Chrome roda com sandbox; `CHAMA_CHROME` e `CHAMA_DOWNLOADS_DIR` seguem o contrato dos outros testes do monorepo. Neste host root foi usado um launcher temporário sem privilégios, sem alterar o Chrome compartilhado.

## Publicação

A landing vigente é https://chama-marca-jade.vercel.app. O build estático pode ser publicado no projeto existente; preserve os aliases de download gerados. O exportador de Sites permanece disponível apenas para o destino legado explicitamente configurado em `tools/export-site.mjs`.

## Central do Produto

A adaptação de marca, design system, fundamentos, style guide e catálogo foi concluída em `apps/docs`, com dois temas e ativação opcional da biblioteca. [Contrato, manutenção e evidências](../../docs/entrega-chama/central-marca.md). A organização atual e os arquivos oficiais estão em [Marca](../../docs/brand/README.md).
