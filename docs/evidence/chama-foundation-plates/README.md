> Continuidade: a revisão foi integrada e publicada na [Central real](production/README.md). Este registro preserva a etapa anterior.

# Chama · fundamentos em pranchas visuais

**A primeira prévia abaixo foi rejeitada. A direção vigente e a entrega corrigida estão em [Revisão 2](revision-2/README.md).**

Gabriel pediu uma apresentação melhor do design system na Central: “Não gosto de mostrar TODOS os componente e alguns ainda estar desatualizados. Mas principalmente como mostramos cores, tipografia e etc”. A direção escolhida nesta conversa é específica ao Chama: “Pranchas visuais amplas”, rolagem editorial, visual aplicado e interação pontual. O público prioritário é quem avalia o projeto. A preferência não foi generalizada a outros projetos; não representa aprovação estética do resultado implementado.

A visão geral conduz a cor, tipografia, composição, ícones e interação/movimento. As pranchas ocupam toda a largura disponível do artigo, com índices horizontais. Detalhes técnicos começam recolhidos. `/components` apresenta apenas solicitar na Loja, retornar no Entregador e acompanhar no Admin. As 24 URLs anteriores redirecionam para essa seleção e saem do menu, leitura sequencial e índice de busca. Marca conserva páginas, arquivos e conteúdo.

## Fonte e isolamento

A Central publicada identifica a revisão `492ba4074274a129c12e90f578f68ca5bcd104da` no `release.json`, observada em 17/11/2026. O checkout principal contém trabalho pendente e uma Central anterior à busca. A implementação foi transferida para `/root/workspaces/chama-foundation-plates`, branch `feat/chama-foundation-plates`, baseada no mesmo objeto Git da revisão publicada. As quatro alterações iniciais no checkout principal foram restauradas byte a byte ao estado registrado antes desta tarefa; os arquivos novos foram transferidos para este checkout isolado. Nenhum trabalho anterior foi resetado, descartado ou integrado implicitamente.

Capturas existentes e hashes estão em `application-sources.json`. A Loja usa a captura de telefone/ação atualizada em 17/11. Entregador e Admin usam capturas de cenários controlados já presentes na fonte publicada. As imagens mantêm seus temas; não são telas claras inventadas dos apps. A comparação de tema usa os valores efetivos da Central, incluindo seus ajustes editoriais. O download JSON foi conferido contra o fundo escuro efetivo `#101112`; o CSS exportado é identificado como tema base da biblioteca.

## Referências inspecionadas

`references.json` vincula as capturas originais, fontes e hashes. Wise contribui com a entrada visual por fundamento; Uber Base com a amostra tipográfica ampla e especificações em aprofundamento; Atlassian com a relação entre cor e papel na interface. A seção Color roles foi também observada no navegador. O corpus Pandora foi consultado antes da pesquisa pública; a referência local de Eftakher ajudou a avaliar a proporção entre demonstração e texto, mas não define a aparência final. As referências de mercado permanecem neutras, sem atribuir preferência a Gabriel. Não houve nova biblioteca, geração de imagem ou análise paga.

As referências utilizadas foram preservadas junto à tarefa. A publicação canônica no corpus central continua pendente; esta pasta é evidência do projeto e não uma segunda fila de referências.

## Validação

- Typecheck, lint, build e limites arquiteturais passaram.
- 27 testes nativos da Central passaram; as expectativas de navegação foram atualizadas para a substituição deliberada do catálogo.
- Sete páginas foram verificadas em 1440 e 390 px, claro e escuro: sem overflow, imagens quebradas, títulos principais duplicados ou problemas apontados pelo Axe nas auditorias executadas. Em 320 px, todos os capítulos foram também conferidos quanto a overflow e texto cortado.
- Detalhes abrem por teclado; a tabela admite rolagem com foco; links têm foco visível; âncoras sobrevivem à recarga; as 24 URLs antigas redirecionam corretamente.
- O movimento só começa por ação, admite repetição e acompanha mudanças de `prefers-reduced-motion` ao vivo. É uma demonstração local sem acesso à operação.
- A busca encontra Iconografia e os novos títulos; nenhum dos componentes retirados permanece no índice. A abertura por busca foi observada no navegador.
- Revisão visual de cor, tipografia, visão geral, aplicações e movimento em desktop/mobile foi realizada com as fontes carregadas. Testes automatizados não demonstram preferência estética ou benefício de uso.

Relatórios: `browser.json`, `artifact-browser.json`, `retained.json` e capturas desta pasta. A [prévia protegida](https://chama-portfolio-zpxyygmk4-gabriel300ps-projects.vercel.app/foundations) está READY; o acesso segue a autenticação Vercel existente. `preview.json` registra a fonte `619c19e`, 17 respostas HTTPS iguais ao artefato testado e a manutenção da revisão anterior em produção. As auditorias de navegador cobrem o build local exato; a conferência remota usou o CLI autenticado, sem afirmar acesso anônimo à prévia. Nenhum domínio foi promovido.
