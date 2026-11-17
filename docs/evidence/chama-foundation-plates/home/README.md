# Visão do sistema como home · 17/11/2026

Gabriel corrigiu a função da página: “Na visão do sistema faça uma home mesmo. Você repetiu oq tem nas cores”. O feedback se refere à abertura do design system do Chama, não aos capítulos detalhados.

A home passa a apresentar a linguagem do sistema e oferecer cinco entradas visuais para os fundamentos. A abertura tem hierarquia própria, propósito e acesso ao conteúdo; um convite final conecta à Marca. Saem as paletas, valores, tokens, alfabetos e escalas repetidos. As miniaturas dos assuntos funcionam como sinalização dos links, sem capturas de apps ou demonstrações extensas.

Referência recuperada e inspecionada: Wise Direction (`../references/wise-direction.png`), com entradas visuais por assunto, título e conteúdo reduzido em cada acesso. Sua contribuição nesta revisão é a organização da home; os visuais e tokens pertencem ao Chama. A captura da Central publicada (`../production/colors-desktop.png`) foi inspecionada para preservar linguagem, espaçamento e distinção entre abertura e capítulo. As referências continuam neutras; não foi atribuída aprovação estética antecipada.

Publicado em https://chama-central.vercel.app/foundations, deployment `dpl_7pZPGraSevufLxVtV6WNQrY2ZaK1`, READY, production. O artefato usa a revisão limpa `c81c808c6ec25172e359bf44cc06e024ce8cb048`, também confirmada na main remota. A cópia da referência Wise tem SHA-256 `bfc1c48ee0317f4f575e434c260f302a1b15a036c932dc03c28914393849e47a`.

Typecheck, lint, 27 testes da Central, limites arquiteturais e build passaram. A revisão do artefato cobriu 1440, 768 e 390 px, nos dois temas, sem overflow ou erro JavaScript. Axe não retornou violações no artigo da home nesses seis cenários; o cabeçalho global está fora desse recorte. Os cinco links foram acionados por teclado e o acesso à âncora foi conferido. Não há tabelas, listas de valores ou capturas de apps na abertura. As capturas desktop claro e mobile escuro foram inspecionadas.

O deployment foi preparado e conferido antes da promoção. Os 16 recursos e respostas no endereço público coincidem byte a byte com o artefato validado. A primeira leitura imediatamente após a promoção ainda encontrou a versão anterior; a conferência do alias e da revisão identificou a propagação, e a segunda leitura com URLs novas confirmou todos os recursos. O navegador confirmou a nova abertura, os cinco acessos e a navegação para Cores no destino real. `public-readback.json`, `stage-readback.json` e `production-mobile.png` registram o resultado.

Quinze verificações das entradas e dos recursos principais dos quatro apps incorporados permaneceram idênticas. Os 567 assets anteriores foram retidos para páginas abertas. Não houve mudança de API, package ou código dos apps. Nenhuma nova dependência ou serviço permanente. O ganho de experiência não foi medido com usuários.

A implementação foi concluída em `feat/chama-system-home`, no checkout isolado `chama-system-home`, preservando a frente de fechamento que passou a usar o checkout anterior. As referências e o feedback continuam no registro desta tarefa; a publicação canônica no corpus mantém a pendência anterior, sem abrir fila adicional.
