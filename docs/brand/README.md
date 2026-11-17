# Marca Chama

**Correção de paleta · 17/11/2026:** Gabriel definiu o teal como `#164D49` (RGB 22, 77, 73). Essa orientação substitui o `#134E4A` anterior nos tokens atuais e nas apresentações da paleta.

A identidade vigente é **C — Assinatura**: chama arredondada, menor junto ao letreiro e aberta na base; dois “a” próprios; laranja e teal; Bricolage Grotesque e Manrope. A revisão **2.1.3** equilibra as margens dos arquivos e atualiza os derivados, preservando o desenho aprovado e o espaçamento entre chama e letreiro.

- [Guia na Central](https://chama-central.vercel.app/brand) · seis capítulos: visão geral, identidade visual, expressão, aplicações, arquivos e evolução.
- [Landing da marca](https://chama-marca-jade.vercel.app) · apresentação visual independente, com ciclista na abertura.
- [Kit digital e impressão](releases/chama-brand-kit-v2-1-3.zip) · [SHA-256](releases/chama-brand-kit-v2-1-3.zip.sha256).
- [Três decisões visuais](EVOLUCAO.md) · [verificação e publicação](VERIFICACAO.md).

## O que manter e onde editar

| Responsabilidade | Local |
| --- | --- |
| Logos, fontes, ícones e tokens aprovados | `packages/assets/src/{logos,source,fonts,icons,tokens}` |
| Fotos, grafismos, modelos, origem e marcos visuais | `packages/assets/src/brand/` |
| Guia de consulta | `apps/docs/src/BrandChapters/` |
| Apresentação visual | `apps/marca/src/` |
| Geração e distribuição | `tools/brand/` |
| Pacote revisado | `docs/brand/releases/` |

Apps importam assets canônicos. Builds comuns extraem o ZIP revisado em `.brand-assets/`, ignorado. `npm run brand:exports` prepara uma distribuição em `output/brand-distribution`; nenhum gerador escreve de volta nos originais.

Para regenerar o kit, instale `tools/brand/requirements.txt` em uma venv ignorada, disponibilize Playwright e Chrome com sandbox e execute `python tools/brand/build.py` (`CHAMA_CHROME` seleciona o executável). O perfil CMYK padrão é `/usr/share/color/icc/ghostscript/default_cmyk.icc`; `CHAMA_CMYK_PROFILE` permite selecionar outro perfil. A saída intermediária fica em `output/brand-kit/`. Compare hashes e revise o ZIP antes de versioná-lo. Atualize a versão em `packages/assets/src/brand/release.json` e aprove novos hashes de origem explicitamente se a identidade mudar.

## Histórico preservado

Estudos, exportações repetidas, PNGs intermediários e antigos geradores saíram da árvore ativa. Estão preservados no Git pela referência `archive/chama-brand-before-final-cleanup-20261116`. Os três marcos apresentados na evolução ficam no pacote de assets; novas evidências são curadas em `docs/evidence/chama-brand-final/`.

```sh
git ls-tree -r archive/chama-brand-before-final-cleanup-20261116 -- docs/brand
git show archive/chama-brand-before-final-cleanup-20261116:docs/brand/case/README.md
# Extração fora da árvore ativa:
mkdir -p /tmp/chama-brand-history
git archive archive/chama-brand-before-final-cleanup-20261116 docs/brand | tar -x -C /tmp/chama-brand-history
```

As URLs antigas de consulta redirecionam ao novo capítulo e seção. O ZIP antigo é um alias gerado para o pacote atual; os bytes históricos continuam recuperáveis no Git.
