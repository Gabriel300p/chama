> Continuidade: a revisão foi integrada e publicada na [Central real](../production/README.md). Este registro preserva a etapa anterior.

# Revisão 2 · foco nos fundamentos do design system

Gabriel rejeitou a primeira prévia: “os exemplos da tela roubam muita a atenção”, “Está minimo agora as cores e etc. É para focar no design system” e “não precisa de sistema de uso”. Pediu separar Marca de Design; escolheu o nome **Design system** e retirar também a barra horizontal, navegando pelos capítulos pela lateral. Esse feedback é específico à Central do Chama.

Marca e Design system são grupos independentes. Seus capítulos são links diretos, sem subgrupos. A evolução do Entregador passa para Experiência de uso, mantendo sua URL. A barra horizontal e o índice interno anterior foram retirados. As páginas do design system não contêm capturas de apps. `/components` e as URLs de componentes antigos redirecionam para `/foundations`; a página de sistema em uso saiu também da busca e da leitura sequencial.

Cor apresenta seis amostras de identidade e 21 papéis funcionais com valores computados, nome e token visíveis: neutros/superfícies, ações/foco/indisponibilidade e estados/apoio. Combinações de texto/fundo e controles pequenos demonstram o próprio sistema. Os temas seguem os valores efetivos da Central; nenhuma nova escala cromática foi inventada.

Tipografia apresenta os dois alfabetos, caracteres acentuados, números e pontuação; quatro pesos por família; seis níveis de escala em tamanhos reais; entrelinha e números tabulares. Composição mostra distâncias reais, proximidade, grid, quatro raios, camadas e medidas de controle/foco. Iconografia acrescenta tamanhos e traço; movimento mostra duração, deslocamento e opacidade.

As referências Radix Colors e Radix Typography foram inspecionadas, preservadas e relacionadas às contribuições em `references.json`. Elas permanecem neutras; a seleção não é atribuída como preferência pessoal de Gabriel. A publicação canônica no corpus mantém a pendência registrada na entrega original; não foi criada outra fila nem consumida análise paga.

`browser.json` registra 24 auditorias finais sem violações, temas claro/escuro, desktop/mobile, ausência de capturas e menus internos, atualização de tokens, teclado, preferência de movimento ao vivo, redirecionamentos e busca por âncora. Os seis capítulos também foram conferidos em 320 px, sem overflow. A estrutura semântica das listas de cores foi corrigida após a primeira auditoria; uma leitura durante troca de tema foi reconciliada com a verificação do estado estável no artefato. Typecheck, lint, 27 testes, build e limites arquiteturais passaram. A avaliação estética desta revisão ainda cabe a Gabriel.

A publicação é uma prévia protegida no projeto Vercel existente. Os apps e o kit de marca preservam a base da prévia; a produção não é alterada por esta tarefa; `preview.json` vincula a fonte e o readback. Nenhuma dependência ou serviço permanente foi acrescentado.

Prévia READY: [Cores](https://chama-portfolio-op8k42k0q-gabriel300ps-projects.vercel.app/foundations/colors) e [Tipografia](https://chama-portfolio-op8k42k0q-gabriel300ps-projects.vercel.app/foundations/typography). O readback autenticado conferiu 15 respostas e assets do build; a autenticação Vercel existente foi preservada. A fonte da implementação é `2e3509a`.

### Avanço paralelo da produção

Durante a preparação da prévia, a produção avançou de `492ba4074274a129c12e90f578f68ca5bcd104da` para `9c3c2da59b9eed761dd9b3e8184fc21e0e1e6687`, com uma reorganização ampla da Central (`app/layout`, entre outros). Esta tarefa criou somente deploy de ambiente preview e não promoveu domínio. Por isso, a comparação “produção inalterada” falhou: os arquivos da prévia foram conferidos, mas a produção foi atualizada por outra frente. Não foi feito reset nem rebase sobre trabalho concorrente. A prévia visual continua isolada; antes de uma publicação final, portar os capítulos e o registro de navegação para a estrutura nova e repetir as verificações pertinentes. A aprovação visual desta revisão ainda está pendente.

### Retorno de Gabriel · 17/11/2026

Após receber a segunda revisão, Gabriel respondeu: “Beleza, melhorou”. O retorno positivo se refere à apresentação revisada do design system da Central. Mantemos essa direção para próximos ajustes; a mensagem não solicita publicação nem integração. A integração com a estrutura atual da produção permanece pendente.
