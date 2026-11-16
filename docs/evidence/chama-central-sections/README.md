# Central · reorganização dos capítulos

Pedido de Gabriel: renomear Processos de Design para Processos; retirar Padrões de uso de Produto com um nome melhor que Fluxos; absorver Entrega em Produto, adaptando o necessário.

Estrutura atual: **Produto · Experiência de uso · Design · Engenharia**. Produto reúne visão, jornada, decisões, regras, versão atual, critérios/rastreabilidade e backlog. Experiência de uso é uma seção própria com os seis capítulos antes agrupados em Padrões de uso. Design mantém Marca, Fundamentos, Componentes e o submenu renomeado Processos. O nome Experiência de uso cobre tarefas, disponibilidade e estados, além das sequências de ações.

Entrega deixa de ser grupo de navegação. Sua página passa a Versão atual, em Produto; critérios e backlog também pertencem a Produto, incluindo todas as fichas de evolução. A home apresenta “O produto hoje”; categorias e links relacionados adotam os novos termos. Endereços, diagramas, fontes, evidências, limites da demonstração e fichas canônicas foram preservados. A hierarquia de breadcrumbs e a leitura anterior/próxima acompanham a nova ordem. Ícones continuam apenas em grupos/subseções; a landing continua como link discreto no rodapé.

Verificação local: tipos, lint e build de Docs passam. [Leitura](reading.json): 55 destinos, hierarquia, indicação ativa, submenus, breadcrumbs, leitura sequencial, teclado, celular, histórico, sete redirects e detalhe do backlog; 17 auditorias Axe sem violações e 22 verificações geométricas. [Acabamento](local.json): seis larguras, dois temas, ícones apenas nas seções, landing no rodapé, expansão/inércia dos menus e preferência de movimento ao vivo; 13 verificações e nove auditorias sem violações. Capturas locais de desktop escuro e celular claro foram inspecionadas. Os IDs dos controles de grupo agora substituem espaços por hífens para manter `aria-controls` válido no novo nome com espaços.

Publicação: base pública `6b56d8c77a2223c349a2ef6952e7499bdc376cce`, implantação anterior `dpl_H5R2SwEmA3EZEK2KRXjq1vETXLpU`, 942 arquivos já conferidos. O objeto de release inteiro foi reconciliado com a saída local verificada. O build atualiza apenas Docs e compara todos os arquivos dos quatro apps e do kit por SHA-256. A árvore compartilhada com alterações de outras frentes permanece intocada. Não houve nova dependência ou geração paga. A conferência factual final permanece na continuidade da entrega.

A implantação e o readback serão registrados após a promoção.
