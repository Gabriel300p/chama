# Landing React da marca · 16/11/2026

App `apps/marca`, com build próprio Nx/Vite. Preserva a composição escura aprovada e a hero com a bike. A Central do Produto não foi alterada; sua adaptação de marca, design system e style guide está registrada em `apps/marca/README.md` como próxima etapa a alinhar com Gabriel.

## Evidência

- `browser.json`: preview de produção, imagens decodificadas, ambas as fontes realmente carregadas, cinco larguras de 320 a 1440 px, oito cenas e dois dispositivos. A geometria das seções e slots coincide com o HTML aprovado em todas as larguras (maior diferença observada: 0 px). Isso verifica fidelidade de composição, não usabilidade por si só.
- `hero-desktop.png` e `hero-mobile.png`: capturas inspecionadas. Bike na abertura e texto/foto preservados.
- `axe-desktop.json` e `axe-mobile.json`: zero violações nas regras A/AA verificadas. Teclado e foco visível verificados separadamente no navegador.
- `browser-prefix.json`: build completo e os mesmos fluxos servidos sob `/marca/`, com downloads e fontes locais.
- `browser-dev.json`: servidor de desenvolvimento do novo app, incluindo as interações do guia e os arquivos reais.
- Dois testes de `DeviceMockup`: a prop `screen` substitui, atualiza e restaura a arte em ambos os dispositivos, preservando cena e slot.
- Typecheck, Biome, build e verificação dos limites de importação passaram. O lockfile acrescenta somente o workspace; não foi adicionada biblioteca externa.
- `publicacao.json`: recibo da publicação nativa no Site existente. `live.json`: arquivos JS/CSS, fontes, fotos e ZIP publicados com bytes idênticos aos do build validado; rotas históricas preservadas. Sites insere seu runtime inline no HTML, então esse documento foi verificado por título, raiz e entrypoints, e não por igualdade integral de bytes.

O ZIP segue na versão 2.1.1 com SHA-256 `384435b79bc3218e8ecb6d594bf0336ae16aadf9a0e999abcb3ab949d65364a8`. A publicação mantém a política de acesso anterior.

Para reprodução, consulte `apps/marca/README.md`. O navegador neste host root usou launcher temporário sob `nobody`, com sandbox habilitado e apenas perfil/downloads descartáveis. Nenhuma permissão do checkout ou sessão compartilhada do Chrome foi alterada.
