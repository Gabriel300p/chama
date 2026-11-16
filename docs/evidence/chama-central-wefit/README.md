# Central WeFit — evidências de 16/11/2026

A Central reúne abertura visual, trilha de seis etapas, processo com IA e catálogo de 24 componentes/composições. O roteiro sugere 12 minutos dentro dos 10–15 escolhidos por Gabriel; não é uma duração comprovada em ensaio. [Recorte e operação](../../entrega-chama/central-wefit.md).

## Verificação local

[Resumo estruturado](checks.json): 52 rotas de consulta, sete entradas da apresentação (a entrada inicial e seis etapas), dois temas e larguras de 1440/390 px. As 403 auditorias Axe A/AA registradas incluem estados interativos e repetição dos componentes após a integração; não representam 403 páginas diferentes.

- `chapters-*.json`: matriz completa de 208 combinações página/tema/largura, na revisão `45dc4f5`.
- `presentation-layout.json`: 36 combinações da abertura, trilha e processo, incluindo rotas também cobertas na matriz de consulta.
- `integrated-components-*.json`: os 24 componentes novamente conferidos nos dois temas e larguras após incorporar a ponte de cores semânticas de `4c66cf4`.
- [Interações da biblioteca](component-interactions.json): diálogos e retorno de foco, paginação, campos, exemplos isolados, tokens, exportações e hash do kit. Os 48 pares numéricos de contraste estão no mesmo relatório.
- [Composições atuais](current-library.json): tabela ordenada e renderer móvel, paginação, busca, seleção, chips/reset, menu de colunas, CSV com BOM/aspas/proteção de fórmulas e quatro tipos de toast. Inclui portais nos dois temas, ação, fechamento e preservação do foco.
- [Trilha e consulta](presentation-interactions.json): entrada pela home, teclado, etapas, histórico, reload direto, preferência de tema, índice móvel, foco/fechamento do menu, leitura das regras por teclado e catálogo de 24 entradas.
- `diagrams-*.json` e [F01 completo](portal-f01.json): os 17 desenhos preservam nós, conexões, geometrias e textos de origem. Foram exercitados seleção, zoom, pan, enquadramento, teclado, ampliação, Escape e alternativas textuais.
- [Regressão de navegação](portal-navigation.json) e [downloads](portal-downloads.json): vínculos entre assuntos, critérios E01–E16, decisões canônicas, tabelas móveis e originais PDF/ZIP conferidos por hash.

Tipos e lint de docs/UI, 19 testes da UI em cinco arquivos, build de docs e fronteiras em 277 arquivos passaram. O build mantém o aviso de chunk acima de 500 kB. Não foram executadas novamente todas as operações dos apps: seus fontes funcionais e dados não são modificados nesta frente.

## Ajustes encontrados na revisão

O quadro de regras recebeu área rolável acessível por teclado. A etapa ativa acompanha o atributo efetivo do roteador. Os relatórios pequenos são arquivos emitidos pelo build, evitando abertura bloqueada de URLs data.

ColumnVisibility recebe `modal?: boolean`, com padrão true. A Central usa false para consulta não modal e acessibilidade do exemplo; os consumidores existentes conservam seu padrão. A atualização paralela de tabelas, filtros, CSV, toasts e cores semânticas foi preservada.

A animação de tema foi inspecionada nos dois sentidos. O teste F01 agora coleta frames dentro do navegador, pois uma leitura isolada após espera na automação podia observar o estado final. [Frames registrados](theme-transition.json) demonstram estados intermediários e finais sem mudar a animação do produto.

Algumas tentativas preliminares foram interrompidas por encerramento de navegador e não são usadas como prova de aprovação. As rodadas registradas acima terminaram e passaram, usando Chrome sem privilégios com sandbox ativo. As dependências internas do checkout foram isoladas para que o build consumisse os próprios arquivos da revisão, preservando as dependências externas existentes.

## Referências e limites

[Referências e feedback](references.json) identificam arquivos, hashes e contribuições inspecionadas. Foram reutilizados a direção editorial da marca, capturas existentes da Central e telas reais dos apps; não houve nova geração de imagens ou serviço pago.

Teste automatizado, inspeção visual e pesquisa com usuários são evidências distintas. Não se declara impacto operacional medido nem apresentação já realizada à WeFit. O acesso externo à banca continua para uma etapa posterior à revisão privada.


## Destino publicado

[Apresentação privada](https://pure-pandora.tail323ebb.ts.net:14443/apresentacao) · [Central completa](https://pure-pandora.tail323ebb.ts.net:14443/).

[Readback HTTPS](live-readback.json): HTML, assets de entrada, chunks da apresentação/processo e fontes conferidos byte a byte com o build. As rotas profundas retornam a entrada correta, com TLS verificado. Os assets anteriores foram preservados e o index substituído por último; não houve mudança nas rotas do Tailscale nem reinício dos serviços de produto.

[Inspeção no navegador publicado](live-browser.json): dez vistas com fontes carregadas, imagens decodificadas, uma região principal/título e sem overflow ou erros de página/HTTP. Capturas reais do destino: [abertura desktop](live-home-desktop.png), [abertura móvel](live-home-mobile.png), [problema](live-apresentacao-problema.png), [decisões](live-apresentacao-decisoes.png), [solução](live-apresentacao-solucao.png), [marca](live-apresentacao-marca.png), [construção](live-apresentacao-construcao.png), [evidências](live-apresentacao-evidencias.png), [fundamentos móvel](live-fundamentos-mobile.png) e [tabela móvel](live-tabela-mobile.png).

[Interações no Tailscale](live-interactions.json): percurso completo da apresentação por teclado, reload/histórico, preferência de tema, índice móvel, regras roláveis, relatório técnico e acesso de leitura aos três apps. Nenhum envio, confirmação ou reinício operacional foi realizado para verificar os links.

[Biblioteca no Tailscale](live-library.json): duas rodadas de interação e 14 auditorias de estados nos temas claro/escuro, incluindo o menu em portal, CSV e os quatro tipos de toast. Todas passaram. O acesso segue privado, sem serviços pagos novos.
