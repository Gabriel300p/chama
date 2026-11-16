# Central: Tailwind no JSX e movimento

Gabriel definiu: classes diretamente no JSX; `cn` para condições; CVA somente para componentes com variantes reais; tokens e escala do Tailwind primeiro; CSS manual apenas para necessidades específicas. A regra vale para o monorepo e a correção desta entrega cobre a Central. O `AGENTS.md` substitui a orientação anterior de receitas em `styles.ts` e contém exemplos. Outras áreas migram quando forem trabalhadas.

## Implementado

Objetos de estilos removidos desta tentativa. Home, cards e antigos consumidores dos links editoriais usam utilitários no próprio elemento. `theme.css` é a entrada Tailwind da Central e define apenas tokens de tipografia, breakpoints e efeito do glow; não contém seletores de tela nem `@apply`. Os utilitários substituem os dois stylesheets locais de layout. O CSS legado das outras páginas permanece fora desta migração.

Exceção pontual: `font-medium!` nos títulos da home/cards e `text-case-title!` no h1 preservam os pesos e tamanhos aprovados diante de regras antigas sem camada em `@chama/ui`. O motivo está junto ao elemento. Não se alterou a cascata dos outros apps para remover essa exceção local. Propriedades ópticas da fonte são valores específicos da identidade aprovada.

Cards sem borda na ação, sem rótulo de plataforma e com textos mais próximos da marca. Marca/documentação ficam abaixo da introdução à direita no desktop e à esquerda no celular, com espaçamento de 28px entre ações. A nota do menu foi removida. Destinos, imagens e abertura externa continuam iguais.

Framer Motion aplica entrada por pathname resolvido (220ms, deslocamento de 6px), hover discreto e pressão dos cards (160ms). Busca/hash não remontam a página; o menu e cabeçalho persistem; exemplos isolados não recebem transição. Movimento reduzido elimina deslocamento/escala. O foco da apresentação acompanha a montagem efetiva de cada título.

## Evidência

- [Home](home-report.json): cinco larguras (1440, 1024, 768, 390 e 320), dois temas, 11 auditorias Axe sem violações, nenhum erro de navegador. Também compara pesos, eixo óptico, entrelinha e tracking com a landing real.
- [Movimento](motion-report.json): amostras por frame de opacity/transform, hover e pressão; shell estável; query/hash; histórico, reload, foco e seis etapas da apresentação.
- Gravações da execução: [normal](motion-normal.webm) e [reduzido](motion-reduced.webm). São evidência de funcionamento; não representam nova aprovação visual do usuário.
- [Apresentação](presentation-report.json): regressão de interação, 3 auditorias sem violações.
- Inspeção visual: [desktop](dark-1440.png) e [celular](dark-390.png), comparados com a home anterior em `chama-home-brand-links/typography/dark-1440.png`. Foram preservadas a família 3D, a identidade escura e a hierarquia editorial; esta rodada aplica as mudanças de ações e conteúdo pedidas por Gabriel.

Lint, typecheck, build da Central e verificação das fronteiras passaram. O aviso já existente de bundle acima de 500kB permanece; não foi feita otimização fora do escopo. Não houve geração de imagens, serviço novo ou custo adicional de ferramenta/provedor contratado nesta tarefa.
