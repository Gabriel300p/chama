# Chama · landing page da marca

App React 19 + TypeScript + Vite no workspace Nx. Porta de desenvolvimento 4324; preview 4424. Reproduz o case escuro aprovado, com ciclista na hero, lojista na seção seguinte, oito cenas e kit 2.1.1.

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
- `src/styles.css`: importa composição aprovada de `brand/case`, regras do guia e tokens canônicos de `brand/final`. O Vite empacota as duas fontes locais com hash.
- `tools/brand-assets.ts`: prepara fotos WebP, composições SVG e kit a partir de `brand/`. `.brand-assets/` e `dist/` são gerados e ignorados. Não há cópia rastreada das imagens nem geração por IA durante o build.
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

Para comparar a composição com o case original, sirva `brand/` em outro endereço e informe `CHAMA_BRAND_REFERENCE=http://localhost:8768/case/`. Para testar outro build/prefixo, use `CHAMA_MARCA_ORIGIN` e, opcionalmente, `CHAMA_MARCA_OUTPUT`. Chrome roda com sandbox; `CHAMA_CHROME` e `CHAMA_DOWNLOADS_DIR` seguem o contrato dos outros testes do monorepo. Neste host root foi usado um launcher temporário sem privilégios, sem alterar o Chrome compartilhado.

## Publicação

O link existente da marca publica o build React deste app. Após validar e construir, `node apps/marca/tools/export-site.mjs CAMINHO_ABSOLUTO_DO_CHECKOUT_SITES` copia `dist/` ao Site selecionado, preservando estudos históricos e downloads versionados. O helper nativo de Sites sincroniza, empacota e publica esse estado. O exportador antigo de `brand/case` preserva o HTML de referência, mas não publica a implementação React.

## Próxima etapa · Central do Produto

**Pendente de conversa e definição de escopo com Gabriel.** Depois desta migração, adaptar marca, design system, fundamentos, style guide e exemplos na Central do Produto (`apps/docs`). Reconciliar as páginas atuais, componentes compartilhados e tokens com a identidade aprovada e explicar os papéis das cores na interface. Definir nessa conversa o que é documentação, demonstração e aplicação efetiva aos apps.

Essa adaptação não foi iniciada nesta entrega. `brand/final` continua sendo a fonte aprovada da marca e a Central mantém o conteúdo atual até o próximo alinhamento.
