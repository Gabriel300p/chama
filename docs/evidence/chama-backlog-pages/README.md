# Backlog · conceitos em páginas próprias

O feedback de Gabriel preserva o mosaico aprovado e pede mais apelo no detalhe: “abre um modal sem graça só com texto”. Também identifica a largura da seção maior que breadcrumb e footer. O plano aprovado cria 15 páginas próprias, com os cinco temas principais liderados por grandes interfaces conceituais. A direção e a referência inspecionada estão em `docs/design/README.md`; a aprovação se limita ao backlog do Chama.

Cada assunto tem uma cena específica: conversa/IA, apoio humano, confirmação bilateral, perfil, comparação de temas, vínculos, revisão de atendimento, período, pesquisa, uso móvel, operação real, múltiplas lojas, case, PWA e push. São ilustrações construídas com componentes/tokens existentes. Não criam ações operacionais nem definem o papel da IA. Captions acessíveis descrevem as cenas, marcadas como decorativas para evitar controles falsos. Os estados e incertezas de cada registro são preservados.

`backlog.ts` permanece a fonte canônica, sem alterações. O registro leve `backlog-routes.ts` fornece slug, título e ordem para as rotas e shell. Breadcrumb e menu mantêm o backlog como pai; anterior/próxima percorrem as 15 páginas. Oito campos da ficha continuam disponíveis em detalhes nativos, recolhidos depois da cena e do contexto.

Galeria e detalhe compartilham o limite de 1100px do shell. Links antigos por ID redirecionam às novas rotas; hashes de grupo permanecem na galeria. Links de retorno usam âncoras distintas dos IDs legados. A memória de apresentação da aba retém grupos, posição e cartão, sem armazenar dados de usuários. A restauração nativa do router é restrita ao backlog; o efeito de foco/rolagem do shell respeita essa restauração. O movimento sutil existente e a redução de movimento são preservados.

A implementação foi isolada do checkout em uso, partindo da Central publicada `2d70e6a54cd7a8fc5af7834e51d7102d1a74faea`. Foi incorporada também a correção publicada `2f5c11229efcbc54ec8bc89424fe9bd7f6464ea8`, que remove o marco de movimento da evolução da marca. O artefato-base foi recuperado do deployment publicado e verificado por SHA-1 contra o inventário autenticado da Vercel: 592 arquivos, 429 reaproveitados byte a byte e 163 recuperados por HTTPS público. O kit 2.1.2 e os apps atuais são preservados.

O preparador `build-public.mjs` confirma a revisão pública antes de construir, sobrepõe somente docs, preserva assets anteriores e compara hashes recursivos dos quatro apps e kit. Não reinicia API nem muda configuração de Tailscale. A publicação utiliza o mesmo projeto Vercel e as cotas existentes, sem contratação de serviço ou geração paga.

A revisão com `vercel:react-best-practices` confirmou componentes separados, página carregada por rota, derivação a partir da URL e efeitos restritos ao documento, foco e rolagem. Não há novos fetches de produto ou dependências. Verificações técnicas e inspeção visual são evidências dos cenários executados, sem alegar benefício medido ou pesquisa com usuários.

Resultados de validação e destino publicado são registrados ao concluir a entrega.

## Resultado local

Tipos, lint e build de docs passaram, assim como as fronteiras arquiteturais (408 arquivos). Permanece o aviso anterior do bundle principal acima de 500 kB; o novo detalhe é carregado por rota. Não houve alteração na fonte canônica das 15 fichas.

`layout-audits.json` preserva a execução inicial: 30 auditorias sem violações WCAG A/AA, nos dois temas e nas 15 páginas; 42 verificações de geometria, sem overflow e com diferenças de até 1px entre conteúdo, breadcrumb, paginação e footer. Galeria verificada em 320/390/768/1024/1440/1920, detalhes em desktop/celular, cinco principais também em 320. A execução completa inicialmente falhou no foco do histórico: uma âncora de retorno antiga prevalecia sobre o cartão recém-aberto.

A correção associa a memória ao identificador da entrada no histórico, distinguindo a origem da âncora antiga. `interaction.json` registra a repetição após a correção: todos os 15 acessos e retornos, grupos expandidos, rolagem/foco, voltar/avançar do navegador, reload, 15 IDs legados, hash de grupo, slug inexistente e redução de movimento passaram, sem erros de página ou respostas HTTP com erro. Não foi repetida toda a auditoria de layout após a mudança restrita à memória de foco.

Capturas do chat, apoio, perfil, temas, confirmação, uso móvel e push foram inspecionadas em desktop/celular e ambos os temas. As cenas ampliam a composição aprovada, mantêm tipografia e superfícies e se reorganizam para telas estreitas. As três capturas curadas acompanham este registro. Chrome executou com sandbox sob usuário sem privilégios. Não houve teste em aparelho físico nem pesquisa com usuários.
