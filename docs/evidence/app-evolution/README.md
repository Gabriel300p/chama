# Primeira versão e evolução visual dos apps

Pedido de Gabriel: adicionar a primeira versão à apresentação na Central e fazer a evolução visual de Admin e Loja, seguindo o capítulo já existente do Entregador. A entrega documenta as interfaces; não redesenha os apps operacionais.

## Páginas e conteúdo

- `/apresentacao/primeira-versao`: entrada na seção Apresentação da sidebar, com link privado para o build original de 12/11, três capturas históricas, roteiro de demonstração na mesma aba, limites da versão e acesso ao PDF/documentos iniciais.
- `/design/evolution/loja`: cinco marcos — fluxo inicial, composição escura, revisão antes do envio, decisão da Loja e organização do detalhe.
- `/design/evolution/admin`: cinco marcos — consulta inicial, dashboard, consulta própria de contatos, novos significados dos estados e refinamento da tabela.

As duas evoluções entram em Experiência de uso junto ao Entregador. O case principal também recebe os três acessos. Cada evolução tem dois seletores independentes para comparação, capturas ampliáveis e contexto/mudança/leitura por marco. As fontes ficam recolhidas. Não é um inventário exaustivo de tentativas; não se inferem datas de captura a partir da data de integração no Git.

## Fontes e referências inspecionadas

Direção existente recuperada em `docs/design/README.md`. Foram vistos os pixels de `docs/evidence/chama-case-completo/produto.png`: contribuição de hierarquia editorial, superfícies, paleta e ampliação dos apps. Os novos capítulos seguem essa direção, sem propor outra identidade.

Também foram inspecionadas as capturas originais de Loja, Entregador e Admin em `docs/evidence/v1`; a Loja escura em `chama-requester-fields/desktop.png`; o formulário em `chama-loja-central/form-desktop.png`; dashboard em `admin-v1/dashboard-desktop.png`; consulta em `admin-consolidation/contacts-desktop.png`; e as quatro capturas feitas nesta tarefa. Elas contribuem com a evidência visual do percurso descrito, sem reconstruções inventadas. Caminhos, dimensões e hashes estão em `manifest.json`.

Os registros originais não foram alterados. As novas capturas são de cenários explícitos `?scenario=normal` nos apps publicados, com dados fictícios e isolados da operação compartilhada. Revisões conferidas no `release.json` de cada app: Loja `25f3d0c`, Admin `841485b`. O horário exibido é o momento do cenário, não uma métrica de produto. As imagens não permitem comparar desempenho entre versões.

O build histórico foi preservado em 12/11 às 21:30 UTC e o primeiro commit funcional é `b165af1`, às 21:32 UTC. O acesso privado usa Tailscale na porta 11443. O comportamento original, incluindo memória limitada à mesma aba e avisos simulados, está em `docs/primeira-versao.md` daquela revisão. A página pública contém o link privado identificado; não torna o preview histórico público.

## Verificação

Typecheck, lint, build e 33 testes existentes de docs passaram. Fronteiras arquiteturais passaram em 646 arquivos. As fontes da versão publicada foram conferidas após o primeiro build; o build final incorpora esses metadados corrigidos.

Os três relatórios de navegador acompanham este registro: larguras 1440, 390 e 320; claro/escuro; comparação independente; âncoras e recarga; todas as capturas abertas por teclado, fechamento com Escape e retorno de foco; galerias em 320 × 740; busca na Central e acessos pelo case. Axe A/AA passou nas três páginas nos dois temas e nos diálogos examinados. Sem erros de página ou respostas HTTP com falha nos cenários examinados.

Foram vistas a abertura da primeira versão, comparação da Loja e Admin no celular, além das fontes históricas e atuais. Chrome executado com sandbox sob usuário sem privilégios. Revisão React: conteúdo estático fora da renderização, seleção derivada no render, estado apenas nos seletores independentes, `useId` nos controles e diálogos Radix existentes. As imagens são locais e carregadas sob demanda.

A publicação usa o projeto Vercel existente da Central. Apps incorporados e arquivos anteriores são preservados por hash; não há mudança nos dados da API, nova dependência ou inferência paga. O recibo final de publicação fica em `output/chama-app-evolution/deploy`, ignorado pelo Git. Acesso e compreensão pela banca e usabilidade com usuários reais não foram medidos.
