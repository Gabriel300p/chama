# Central · leitura em camadas

Direção confirmada por Gabriel em `docs/entrega-chama/central-consolidacao.md`: home como síntese, capítulo de Visão separado, quatro grupos com submenus completos, apresentação absorvida e revisão factual final após os ajustes dos apps. Esta publicação é a primeira etapa.

A referência inspecionada é `docs/evidence/chama-home-navigation/dark-1440.png`, SHA-256 `f0070a1744c88e74f22c0070c279b9a400a820d359579ad9733e907afb2e7452`, da Central existente: cards 3D, shell editorial, papéis de cor e tipografia. Ela não prova comportamento de movimento. A imagem foi reutilizada, sem nova geração, pesquisa externa ou serviço pago. A direção e o feedback estão em `docs/design/README.md`; não há inferência de preferência global. Nenhuma nova captura foi declarada integrada ao corpus central de referências.

A implementação preserva os componentes dos cards e movimentos existentes; a home e as sínteses usam Tailwind e tokens. A referência de leitura rápida do backlog contribui com a relação entre síntese e aprofundamento; seu layout e fichas foram mantidos. O problema reaproveita a foto ilustrativa da antiga apresentação, com origem de IA explícita. Capturas antigas dos apps não foram promovidas a representações da revisão final ainda em andamento.

Navegação: a lista de páginas mantém URLs/metadados e deriva quatro grupos; Marca, Fundamentos, Componentes e Padrões têm submenus completos nativos. A hierarquia ativa abre ao mudar de rota. Breadcrumb reflete grupo e seção. Anterior/próxima seguem a ordem de leitura, e os detalhes do backlog preservam sua sequência. Os sete endereços legados usam redirects de substituição; URLs desconhecidas continuam com Página não encontrada.

`content/product-apps.ts` concentra destinos compartilhados dos apps e landing. A apresentação deixou de ser carregada como experiência separada. Os comandos antigos de verificação de home/apresentação apontam para a nova suíte de leitura; o runner anterior de diagramas/downloads (`docs-central.mjs`, usado pelo portal) foi preservado. A verificação de motion foi adaptada para os redirects da apresentação.

A revisão React conferiu componentes separados, dados estáticos, estado apenas da expansão e efeitos já existentes do shell. Sem novos fetches de produto, contratos operacionais ou dependências. A memória de retorno do backlog continua restrita à apresentação da aba. Os relatórios técnicos não comprovam aprendizado de usuários ou impacto operacional.

A base publicada observada é `67f044670f88165406ffa03c57658c0c208b43af`; o artefato foi recuperado por inventário autenticado da Vercel e comparação SHA-1: 667 arquivos, 373 reaproveitados e 294 recuperados por HTTPS. O kit 2.1.3 e os quatro apps serão mantidos byte a byte. A implementação foi isolada do checkout principal e das revisões locais ainda em andamento.

Resultados finais de validação e publicação serão acrescentados ao concluir a primeira etapa. A segunda etapa permanece explicitamente pendente no registro de entrega.


## Validação local

Tipos, lint e build de docs passaram. Fronteiras passaram em 408 arquivos. O aviso de chunk principal acima de 500 kB permanece; o build mostra aproximadamente 803 kB/247 kB gzip, sem medição de desempenho atribuída.

`layout-and-routes.json` registra 16 auditorias WCAG A/AA sem violações e 22 verificações de geometria: home em 320/390/768/1024/1440/1920 e os sete capítulos principais nos dois temas. Sem overflow; conteúdo e rodapé alinham com diferença de até 1px. Foram percorridos os 51 destinos do menu, com hierarquia ativa, breadcrumb e anterior/próxima conferidos.

`interaction.json` confirma a rodada final de teclado, menu móvel, Escape, foco, histórico, reload, sete redirects, roteiro absorvido, URL inexistente e pai ativo do backlog. Uma 17ª auditoria verifica o roteiro expandido. A primeira execução do teste tentava focar um span dentro do summary; o seletor foi corrigido para focar o controle nativo. A verificação também encontrou Escape sem fechamento no botão Menu e um redirect parcial para URL inexistente: ambos foram corrigidos na implementação. O preview precisou ser reiniciado após término da sessão de processo; isso não foi classificado como falha do produto.

O runner de motion passou em movimento normal e reduzido: hover/press dos cards, transição por rota, shell estável, query/hash, histórico, foco, redirects e exemplos isolados. A regressão do backlog passou para as 15 páginas, oito campos, grupos, foco/rolagem, histórico, hashes legados e redução de movimento. Nenhuma ação de negócio foi realizada contra a API em uso.

Foram inspecionadas capturas da home clara desktop e escura móvel, Visão do produto móvel, Jornada desktop e Decisões desktop. A síntese aparece antes do detalhe; as cenas 3D existentes, hierarquia e duas aparências foram preservadas. Os resumos e navegação foram exercitados no navegador. Não houve pesquisa com usuários ou teste em aparelho físico. Chrome usou sandbox sob usuário sem privilégios.


## Publicação e conferência do destino

Primeira etapa publicada em https://chama-portfolio.vercel.app/, fonte limpa `a150b3702d0d8cae07c6013b06257c53ef575997`, deployment READY `dpl_8KPw3Lvcsg5cGo61gskRePyWrsCY`. O `release.json` público confirma fonte, revisão anterior e kit 2.1.3.

O artefato exato de produção passou pela verificação de interação antes da promoção. O inventário autenticado da Vercel confirmou os hashes de todos os 690 arquivos estáticos enviados. Foi promovido o mesmo candidato, sem reconstrução e sem criar bypass de proteção. A comparação recursiva preservou os 229 arquivos dos quatro apps e os 151 do kit; os assets anteriores da Central também foram mantidos para páginas abertas.

Depois da promoção, um navegador novo, sem autenticação, verificou a interação da nova Central e os redirects (`public-interaction.json`). Sem erros de página ou HTTP nos cenários. A leitura anônima comparou 39 arquivos por HTTPS com o artefato local: novos arquivos da Central, entradas/scripts/estilos dos apps e manifesto/checksum do kit (`public-readback.json`). A checagem visual capturou home, marca, construção, arquitetura e entrega em desktop escuro e celular claro, sem overflow. Foram inspecionadas as capturas públicas da home escura, guia da marca e menu completo de componentes; as capturas locais já cobriam celular e ambos os temas.

O recorte nativo de navegação do portal também passou no domínio público: links entre diagramas, hashes, critérios, decisões, fonte canônica, ampliação e fechamento de diagrama, menu móvel e acesso a Input, com duas auditorias Axe sem violações. Seu acesso ao catálogo foi adaptado ao novo grupo Design e ao summary do submenu Componentes; os demais checks nativos foram preservados.

Tipos, lint, build, fronteiras, verificações de navegação e inspeção visual comprovam os cenários executados, não benefício de uso medido. A revisão factual completa e as novas capturas dos apps seguem pendentes, conforme a segunda etapa acordada. A matriz está no registro de entrega. Nenhuma nova contratação, geração paga ou dependência; recursos e hospedagem usam cotas existentes.

A fonte permanece na branch isolada `feat/chama-central-consolidation`; o checkout principal e suas alterações pendentes não foram modificados. Próximas publicações devem incorporar a revisão fonte acima. Este fechamento acrescenta evidências e adapta o teste do portal, sem mudar o runtime já publicado.
