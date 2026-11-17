# Chama — Foundation v0.1

> Registro de etapa histórica. Decisões, comandos e verificações abaixo correspondem à revisão indicada; consulte a [entrega consolidada](../entrega-final/README.md) para o estado atual.

Área de documentação no workspace oficial `WeLearn-Academy/Gabriel300p-engenheiro-de-produto`, baseada no estado local `5db1a54adc6dc0e9c4e85542f2b2ac61b567961a`, branch `feat/chama-v1`. A inspeção inicial encontrou árvore limpa e uma única worktree. Não houve reset, substituição de stack ou alteração de trabalho concorrente.

## Implementação

`apps/docs` é a quarta aplicação Nx, com React/Vite/TanStack Router existentes. Rotas: `/`, `/brand`, `/foundations`, `/components/button`, `/patterns/contact-request` e `/rules`. A entrada do produto continua iniciando os três perfis; a documentação inicia por `npm run dev:docs` (4323) ou, após build, `npm run preview:docs` (4423).

O shell usa navegação por grupos, índice de seções, menu móvel, skip link, foco após navegação e recuperação de endereço inexistente. O template `DocPage` recebe título, descrição e seções com conteúdo React; permite documentar implementações reais sem criar outra biblioteca. Conteúdo editorial em português.

Reutilização: `Button`, `Brand`, CSS, Manrope local e tokens de `@chama/ui`. O playground usa sete variantes e cinco tamanhos reais, desabilitação e resposta local anunciada. Os exemplos não criam contatos. A auditoria das variantes revelou contraste 3,01:1 no Button link sobre branco. A variante compartilhada passou a usar #893d2d, cor já usada em `.text-link`, preservando uma única implementação. Os serviços do produto não foram alterados. As amostras de cor usam variáveis compartilhadas e apresentam valores computados; espaçamento distingue a escala registrada de variáveis que não existem.

`regras.md?raw` alimenta leitura integral e download. O build Nx inclui explicitamente essa fonte e os dois assets de marca importados em seus inputs, evitando conteúdo antigo em cache. O pattern relaciona RN01–RN04/RN07/RN09 ao código e identifica RN03 como pendente nos apps atuais. Compartilhar implementação do mock não é compartilhar registros.

Arquivos adicionados: app `apps/docs` (configuração, shell, template, páginas e CSS) e `tools/quality/docs-browser.mjs`. Arquivos atualizados: manifesto/lockfile, portas, verificador de limites de importação, cor da variante link do Button compartilhado, README e seção 9 de `regras.md`. O lockfile acrescenta apenas o workspace de documentação, sem nova biblioteca externa.

## Referências e direção recuperada

- [Carbon Button Guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines): organização por uso, demonstração, variantes e comportamento. [Specifications](https://www.carbondesignsystem.com/building-blocks/core/components/button/specifications): tabelas relacionando propriedades, estados e tokens. Conteúdo consultado em 15/11/2026; não foram copiados texto integral, marca, tokens ou componentes Carbon.
- [Imagem oficial de anatomia](https://cdn.carbondesignsystem.com/cxp-prod-payload-cms/button_usage_2-1.png), inspecionada visualmente: separação entre rótulo, contêiner e ícone. Referência explicativa, sem impor alinhamento ou dimensões do Carbon ao Chama.
- `docs/evidence/chama-ui-review/after/loja-390.png`, inspecionada: hierarquia tipográfica, controles, superfícies claras e espaçamento do produto atual. O `DESIGN.md` recupera a direção aprovada da interface.
- `brand/ritmo-de-bairro/previews/round-03-board-b.png`, inspecionada: assinatura, símbolo e Instrument Sans do estudo B. O README da marca registra seleção para continuidade, com paleta aberta. Oliva e fotografia conceitual não são identidade aplicada ou operação real.

A imagem de referência da Loja e a prancha de marca já estavam versionadas na revisão-base. Esta entrega mantém a direção da interface e usa o estudo somente no inventário Brand. Não houve pesquisa de outros design systems nem introdução de Carbon MCP/Storybook.

## Verificação e evidências

Resultado técnico: typecheck e lint passaram nos sete projetos; 12 testes de domínio/serviço passaram; limites de importação passaram em 70 fontes; os quatro builds passaram. O portal passou em 16 verificações de navegador e 19 auditorias Axe A/AA, sem erros no console. A leitura e o download de regras correspondem integralmente ao arquivo canônico.

As verificações foram executadas contra os builds locais em preview. A galeria e os relatórios desta entrega ficam em [evidências Foundation v0.1](../evidence/chama-foundation-v01/index.html).

Comandos:

```sh
npm run typecheck
npm run lint
npm test
npm run check:boundaries
npm run build
npm run preview
npm run preview:docs
CHAMA_QA_PORT_OFFSET=100 npm run test:e2e
npm run test:docs:e2e
```

O roteiro do portal verifica rotas diretas, recarga, histórico, menu móvel, foco, teclado, download e igualdade integral com `regras.md`, todas as variantes/tamanhos do Button, movimento reduzido, tokens computados, recuperação de 404 e console. Viewports: 1440×1000 e 390×1000. Axe cobre WCAG A/AA nas seis páginas e nas sete variantes.

Execução do navegador neste host: Chrome não inicia como root com sandbox ativo. Foi usado um launcher temporário que entrega somente o perfil descartável do Playwright ao usuário `nobody`, mantém `chromiumSandbox: true` e executa o Chrome sem privilégios. Downloads usam pasta temporária acessível ao processo. Não houve alteração do Chrome compartilhado, de permissões do checkout ou das proteções do navegador. Em ambiente normal, executar os comandos sob usuário sem privilégios dispensa esse launcher.

## Limites e continuidade

Não há publicação externa, custo de serviço novo ou integração entre perfis nesta entrega. O preview é local. Os builds de produto mantêm avisos de chunks acima de 500 kB; não houve ampliação do escopo para otimização desses apps. O portal acrescenta um build e uma suíte de navegador ao workspace.

A leitura de regras é deliberadamente o Markdown integral, sem renderer adicional. Links para código apontam à branch do repositório privado e exigem acesso; a consulta/download das regras funciona localmente. Não há comparação de tokens com a futura marca nem promessa de tema escuro já implementado.

A avaliação humana da WeFit, uso em telefone físico, sincronização do mock e conclusão do MVP continuam separados deste marco. Checks e capturas não demonstram benefício de usabilidade com usuários.

Próximo marco: **Foundation v0.2 — Brand & Component Documentation**, após validação humana desta v0.1: identidade/paleta aprovadas, componentes efetivamente usados pelos três perfis, guidelines e patterns de notificações, vazio e filtros. Storybook continua opcional, condicionado a necessidade concreta.

Durante a validação, foram corrigidos os inputs de cache Nx para regras/assets, os nomes acessíveis dos seletores e o contraste da variante link; a requisição a favicon inexistente foi eliminada sem criar marca nova. A inspeção visual cobriu Product Case e Foundations em desktop e Button em mobile, além do inventário de referências.

Trabalho concorrente: `brand/propostas-06/` surgiu durante a execução e foi preservado fora desta entrega. Nenhuma alteração dessa pasta foi incluída no commit.

Smoke test do produto: dez grupos cobertos na árvore final (sete no roteiro completo; três de Admin/estados em execução isolada do mesmo roteiro). A suíte completa havia passado antes da correção de cor compartilhada. As repetições longas tiveram SIGTERM/encerramento de navegador; uma registrou timeout de contagem de linhas no Admin. O trecho Admin/estados passou isoladamente, sem alteração do produto. A causa das interrupções não foi estabelecida. [Resumo final](../evidence/chama-foundation-v01/product-smoke.json), [tentativa longa](../evidence/chama-foundation-v01/product-long-attempt.json) e [reteste isolado](../evidence/chama-foundation-v01/product-tail.json) preservam a distinção. O reteste usou uma cópia temporária do roteiro existente com seleção dos três grupos, sem modificar o teste versionado.

Os previews locais foram mantidos para revisão nas portas 4420/4421/4422 (produto) e 4423 (documentação), iniciados por `nx run-many -t preview --projects=loja,entregador,admin,docs --parallel=4`. Não há serviço instalado ou deploy externo. O launcher temporário de QA e seus arquivos auxiliares foram removidos após os testes. Evidências brutas adicionais permanecem no diretório ignorado `output/playwright`.


## Complemento — switch de tema no portal

Switch “Tema escuro” no cabeçalho, operável por teclado e com estado anunciado. Claro continua como padrão; a preferência é salva em `chama-docs-theme`, reaplicada antes da renderização e sincronizada entre abas. Se o armazenamento estiver bloqueado, a alternância continua funcionando na aba. Foundations atualiza os valores computados ao alternar.

O CSS escuro fica no app docs, com superfícies grafite, texto claro e coral preservado. Links, foco, campos e Button mantêm contraste; os assets históricos da marca são preservados em superfície própria. Referência visual: composição do portal v0.1 já inspecionada, mantendo hierarquia, espaçamento e Manrope. Não houve alteração dos estilos dos apps de produto.

Validação: typecheck, lint e build do app docs; `CHAMA_CHROME=CAMINHO_DO_CHROME node tools/quality/docs-theme.mjs`. A suíte cobre teclado, recarga, navegação, sincronização entre abas, storage bloqueado, atualização dos tokens, seis páginas em 1440/390 px e sete variantes Button. São 20 auditorias Axe sem violações A/AA, sem erros de console. Execução no endereço Tailscale com TLS verificado: https://pure-pandora.tail323ebb.ts.net:14443/ (resolução local por host-resolver-rules). Capturas desktop/mobile e relatório em `docs/evidence/chama-docs-theme/`.

O preview Tailscale usa o serviço transitório `chama-docs-preview.service`, ativo no host e independente da sessão do chat; backend em 127.0.0.1:51888, com somente o hostname Tailscale autorizado. A configuração Serve mantém HTTPS 14443. O serviço reinicia em caso de falha; por ser transitório, não configura inicialização após reboot. Verificação: `systemctl status chama-docs-preview.service`; encerramento: `systemctl stop chama-docs-preview.service`. Nenhuma infraestrutura externa ou custo adicional foi introduzido.


## Complemento — AnimatedThemeToggle e transição de cores

O controle anterior foi substituído pelo componente sol/lua fornecido por Gabriel, em `apps/docs/src/components/ui/animated-theme-toggle.tsx`. SVGs, escalas e desenho dos traços seguem a referência recebida; a integração usa `isDark`/`onToggle` controlados pela preferência existente, preservando sincronização, recarga e fallback sem storage. Nome acessível, estado de switch, tooltip e área de 44 px permanecem disponíveis. `useReducedMotion` remove a animação do ícone quando solicitado pelo navegador.

A base já suporta TypeScript/Tailwind/shadcn. O `components.json` original aponta a `src/components/ui` do piloto; o portal atual usa `apps/docs/src/components/ui` para manter sua UI dentro do app e evitar imports entre aplicações. O arquivo `button.tsx` nessa pasta reexporta `@chama/ui`: não duplica o Button. `cn` também vem da biblioteca compartilhada. Não é preciso criar uma pasta absoluta `/components/ui` ou instalar outra base shadcn. O Framer Motion, já instalado no workspace, foi declarado como dependência direta de docs; Radix Slot e CVA existentes são reutilizados por Button. Não foram necessárias imagens ou dependências adicionais para os SVGs enviados.

Troca de cores: 650 ms com curva cubic-bezier(0.23, 1, 0.32, 1), coordenada com o ícone de 700 ms. A classe temporária `docs-theme-changing` limita transições ao momento da alternância, incluindo cores de superfícies, texto, bordas e foco, e é removida após 750 ms. O carregamento inicial não anima e movimento reduzido elimina essas transições. Cliques repetidos reiniciam a janela e convergem à última escolha.

Verificação no Tailscale: `tools/quality/docs-theme.mjs` passou com 20 auditorias Axe, persistência, sincronização, teclado, storage bloqueado, normal/reduced motion e comparação de cores intermediárias e finais. A animação dos traços também foi verificada; alternância rápida estabilizou corretamente. Typecheck, lint e build do docs passaram. [Relatório](../evidence/chama-docs-animated-theme/report.json) e [captura mobile](../evidence/chama-docs-animated-theme/animated-toggle-dark-mobile.png). Inspeção visual preservou a composição do portal e reduziu o controle ao ícone enviado. O bundle do portal passou de aproximadamente 115 kB para 155 kB gzip ao usar o runtime Motion nesta entrada; não houve novo serviço ou custo externo.


## Evolução — central de produto

A migração do essencial do Notion, definida com Gabriel, está em [Central de produto](portal-notion.md). Reúne case, capítulos, quatro diagramas exploráveis, fontes e downloads no app docs. O registro distingue o escopo desta evolução das evidências históricas da Foundation original.


## Evolução — F01 completo

A reconstrução das três vistas do draw.io para leitura web, com navegação entre subprocessos, está em [F01 completo](f01-completo.md). Este recorte antecipa a estrutura de documentação enquanto os apps evoluem; não expande os outros fluxos nem declara funcionalidades do produto concluídas.

## Evolução — central ampliada

Experiência F02–F05, jornadas/blueprint, arquitetura, estados, rastreabilidade e três novos componentes reais estão registrados em [Central ampliada](central-ampliada.md), com fontes, validação e próximo marco. A estrutura acompanha a construção dos apps; os resultados desta rodada dizem respeito ao portal.
