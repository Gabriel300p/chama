# Home da Central — apps em 3D

> Registro de etapa histórica. Decisões, comandos e verificações abaixo correspondem à revisão indicada; consulte a [entrega consolidada](../entrega-final/README.md) para o estado atual.

Gabriel escolheu três cards equivalentes, a paleta do capacete do estado vazio, reutilização dessa imagem e duas cenas novas: fachada comercial para Loja e monitor com indicadores em volume para Operação.

## Implementação

A abertura usa AppCards com três links completos, uma ilustração, título, descrição e ação por app. Mantém os destinos existentes e a abertura em nova aba. O acesso à demonstração posterior passa a apontar ao roteiro, consolidando os links diretos na abertura. A apresentação continua usando os prints reais das três interfaces.

As superfícies usam os tokens claro/escuro da Central, sem borda decorativa. As imagens usam object-fit contain e conservam suas transparências; não são recortadas. Cards em três colunas a partir de 1024px e empilhados abaixo disso. Foco visível e uma parada de teclado por card.

Os três PNGs ficam em `packages/assets/src/illustrations/apps`, acessíveis pelo export por caminho já existente de `@chama/assets`. Não há alteração de API pública, regras de produto ou arquivos dos apps de negócio. O arquivo do capacete foi lido da frente paralela e copiado byte a byte; esse checkout não foi alterado.

## Imagens e referência

Referência inspecionada: capacete teal com café do estado vazio do Entregador. Sua contribuição é concreta: materiais foscos com textura fina, formas arredondadas, luz superior suave, sálvia/creme/grafite e laranja discreto. O pedido de reutilização, a paleta e os três cards são escolhas explícitas de Gabriel para esta home.

Loja e Operação foram criadas com a ferramenta integrada de imagens, usando a referência para substituir os objetos e preservar a família visual. Não há pessoas, texto ou logo gerados nas cenas. A nova fachada e o novo monitor são implementação da direção escolhida, ainda sujeitos à avaliação visual de Gabriel. Origem, dimensões e hashes em `packages/assets/src/illustrations/apps/provenance.json`.

Os três arquivos são PNGs RGBA de 1254 × 1254, somando aproximadamente 4 MB. Os originais transparentes são preservados; não foi acrescentada uma etapa de compressão com perda. Não houve nova configuração de provedor ou serviço de geração externo à ferramenta integrada. O ZIP do kit de marca permanece na versão existente.

## Validação e publicação

Tipos e lint do projeto docs, build e limites de dependências. O roteiro `npm run test:docs:home` confere 1440, 1024, 768 e 390px nos dois temas: cards equivalentes, sequência móvel, imagens completas, links preservados, foco, ausência de overflow e acessibilidade. Também verifica o acesso ao roteiro e os três prints na apresentação. A regressão de interação da apresentação preserva suas etapas, histórico, tema e navegação móvel.

Destino: a [home privada existente](https://pure-pandora.tail323ebb.ts.net:14443/). [Evidências](../brand/README.md#histórico-preservado).

## Revisão — sacola, prancheta e acesso à marca

Gabriel confirmou “Sim, usar sacola e prancheta”: Loja passa a usar sacola e terminal de balcão; Operação usa prancheta, cartões de status e pequeno gráfico. Mantêm-se o capacete com café, os cards equivalentes e a referência visual inspecionada. Os PNGs v2 são transparentes, de 1254 × 1254, gerados com a ferramenta integrada; v1 permanece como histórico. Prompts e hashes acompanham os arquivos em `packages/assets/src/illustrations/apps`.

O título da visão geral passa a ser “O bairro chama.”, o mesmo h1 da hero da landing. A Central ganha acesso “Landing da marca” no menu, também presente no capítulo de identidade, com abertura identificada em nova aba. O helper de destinos diferencia desenvolvimento local, Tailscale e o portfólio público.

A landing React existente é incluída no build público sob `/marca/`, com suas fotografias, vetores, fontes e downloads resolvidos pelo prefixo. O capítulo `/brand` continua sendo o guia da Central. O preview da landing em 18443 preserva o endereço e conteúdo aprovados.

Validação e publicação desta revisão: [registro específico](../brand/README.md#histórico-preservado).

### Correção da chamada e destaque da landing

Gabriel especificou a composição completa: “O bairro” / “chama.” / “A conversa começa.”. A visão geral agora preserva as duas linhas do h1 e a frase de apoio abaixo, conforme a hero da landing novamente inspecionada. O acesso à marca ganha botão contornado na própria abertura, visível também com o menu móvel fechado, e destaque de superfície/borda no menu. Destinos e abertura em nova aba permanecem os mesmos. Evidências desta correção ficam em `docs/evidence/chama-home-brand-links/hero-emphasis`.

### Título em uma linha e fidelidade tipográfica

Gabriel pediu depois “O bairro chama.” em uma linha e os pesos da landing. O h1 usa peso 500, eixo óptico fixo em 24, entreletras −0,06em e entrelinha 0,99; a frase de apoio usa 450, −0,035em e 1,25. A fonte WOFF2 é a mesma nos dois apps (SHA-256 `045f0af93bd1cdec69565dcb52011c0ed4a1fd691951889dc362fed6addf30cb`), apesar dos aliases CSS diferentes. O tamanho se adapta para manter a linha inteira no celular. O destaque do link continua. O navegador compara os valores computados com a landing e verifica ausência de quebra e overflow até 320px. Evidências: `docs/evidence/chama-home-brand-links/typography`.

### Navegação, ações dos apps e hierarquia

Gabriel pediu a landing como última opção da seção Marca, sem borda ou fundo; retirada de “Apresentar o case” da visão geral; documentação ao lado do botão da marca; ações específicas com glow e revisão da hierarquia. O menu Marca agora termina no link externo simples. A apresentação continua acessível pelo menu, enquanto a abertura reúne apenas marca/documentação em uma linha de ações.

Os cards identificam Loja/Entregador como apps para celular e Operação como painel de gestão. As ações são “Abrir app da loja”, “Abrir app do entregador” e “Abrir painel de operação”, com superfície sutil, borda translúcida, halo laranja discreto e reforço no hover/foco. São links para os destinos existentes no navegador; não indicam instalação nativa. Cada card mantém uma parada de teclado, foco visível e preferência de movimento reduzido.

A hero mantém os pesos/eixo óptico já conferidos com a landing. Introdução e marcadores ficam secundários; títulos dos apps passam a 500 e títulos das seções usam escala menor com eixo óptico fixo. A numeração decorativa dos cards dá lugar à identificação do tipo de experiência. Referência visual reinspecionada: captura anterior da home em `docs/evidence/chama-home-brand-links/typography/dark-1440.png`, para preservar as ilustrações, a paleta e a identidade editorial. Evidências desta rodada em `docs/evidence/chama-home-navigation`. A decisão desta home fica neste registro enquanto o arquivo geral de direção visual recebe alterações de outra frente.

### Tailwind no JSX e movimento suave

Gabriel definiu o padrão para o monorepo: classes no JSX, `cn` para condições, CVA apenas para variantes reais, tokens/escala primeiro e CSS somente para necessidades específicas. A orientação anterior de receitas em `styles.ts` foi substituída no `AGENTS.md`. A migração imediata cobre esta entrega; outras frentes não foram reescritas.

A home agora usa Tailwind nos elementos, sem os objetos `styles` da tentativa anterior. Tema/tipografia/glow ficam em tokens próprios da Central; os dois stylesheets locais de layout foram removidos. Os pedidos de conteúdo e ações foram preservados: “Abrir painel da loja”, sem rótulos de plataforma nem borda nos acessos; introdução com marca/documentação abaixo à direita e espaçamento maior; nota do sidebar removida. Motion sutil usa Framer Motion, pathname resolvido e preferência de movimento reduzido, preservando foco/histórico e o shell.

[Evidências e exceções legadas pontuais](../brand/README.md#histórico-preservado), com cinco larguras, dois temas, comparação tipográfica com a landing, auditorias e gravações de movimento normal/reduzido. Não houve nova aprovação estética após o render.

A revisão foi integrada ao checkout principal e publicada na [Central pública](https://chama-central.vercel.app/) e no [Tailscale](https://pure-pandora.tail323ebb.ts.net:14443/). Os arquivos dos outros quatro apps, as rotas da API e a PWA foram preservados. Readbacks, testes nos dois destinos e gravações no endereço público estão no registro de evidência desta rodada.
