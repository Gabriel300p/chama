# @chama/assets

Fonte canônica dos arquivos aprovados do Chama. Apps importam este pacote; documentos e builds distribuem cópias.

- `src/logos`, `source`, `fonts`, `icons`, `tokens`: identidade, origem vetorial, fontes locais/licenças e papéis de cor.
- `src/brand`: fotos WebP, grafismos e modelos editáveis, quatro marcos de evolução, proveniência e metadados da revisão.
- `src/illustrations/apps`: três composições estáticas atuais e seis camadas de movimento, com origem e hashes.

`npm run brand:exports` extrai o kit revisado em `output/brand-distribution/`. `tools/brand/build.py` gera derivados em `output/brand-kit/` e o ZIP em `docs/brand/releases/`, verificando os hashes das fontes antes e depois. Não escreve nos assets de origem. Builds dos apps apenas extraem esse ZIP para suas pastas ignoradas `.brand-assets/`.

[Guia de manutenção, versão atual e histórico](../../docs/brand/README.md).
