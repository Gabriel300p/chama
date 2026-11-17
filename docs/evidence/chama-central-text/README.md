# Central · textos, navegação e responsividade

Pedido de Gabriel: ícone de início; landing como link laranja com seta; revisão de textos e responsividade; substituir “portfolio” por “central”. Confirmou também o endereço `chama-central.vercel.app`, preservando o anterior. Esta é uma continuação da mesma Central, com a direção visual aprovada.

## Alterações

- Ícone de casa somente no link de início. As páginas dos grupos continuam sem ícones. A landing mantém a posição no rodapé, com a cor semântica laranja e uma seta de link externo decorativa; nome acessível e indicação de nova aba preservados.
- Textos de versão atual, backlog, arquitetura, tecnologias, cabeçalho, título do navegador e documentação de entrada usam Central. O resumo não congela uma contagem de tecnologias; o inventário versionado continua apresentando as 24 verificadas. A abertura do produto distingue Web Push já incluído da validação física ainda pendente. A narrativa do backlog não remete mais a uma apresentação separada.
- Resumos editoriais e cards de decisões respondem ao espaço efetivo da coluna. Em 768px, o resumo deixou três colunas de cerca de 129px e usa uma coluna de 428px; os cards saem de 143px para 476px, preservando os textos, superfícies e imagens.
- A paginação compartilhada usa consultas ao contêiner, agrupamentos sem compressão indevida e quebra entre grupos. No formato compacto, botões têm pelo menos 44px; o formato amplo preserva 48px. A API de props e o estado controlado não mudaram. A publicação recompila somente a Central; binários dos apps permanecem preservados.
- O breakpoint móvel nomeado do Tailwind usa `width <= 760px`, igual ao shell editorial. O limite estrito do utilitário `max-[760px]` deixava a navegação visível e sobreposta exatamente em 760px; a correção impede a interceptação de cliques no conteúdo.

## Revisão e validação

O primeiro levantamento geométrico não esperava o carregamento de todas as demonstrações. O runner definitivo aguarda cada demonstração do catálogo; com isso identificou o estouro da paginação em 768px. A verificação de interação revelou também a sobreposição do menu em 760px. Os recibos iniciais e finais são mantidos separadamente; não se atribui sucesso às tentativas que encontraram os problemas.

Tipos, lint e testes de Docs/UI, inventário técnico e fronteiras foram executados. As verificações de browser cobrem cinco larguras em todas as 73 páginas e as interações de paginação em oito larguras/dois temas, incluindo teclado, tamanho da página, estados intermediários e vazio. A inspeção visual compara o resumo editorial e a paginação antes/depois. Testes de geometria e Axe não equivalem a validação física ou pesquisa com usuários.

- [365 verificações geométricas finais](responsive.json): sem estouro da página e sem exceções. O runner também registra as larguras dos resumos/cards e as ocorrências textuais remanescentes; estas são caminhos de arquivos e o nome real da unit, preservados como identificadores técnicos.
- [96 estados da paginação](pagination.json), oito larguras, dois temas, duas auditorias Axe sem violações; controles dentro do exemplo e com pelo menos 44px, incluindo páginas intermediárias, teclado, mudança de tamanho e vazio.
- [Checks nativos](native-checks.json): 10 testes Docs e 22 UI, tipos/lint, inventário das 24 tecnologias, fronteiras e build passam.
- Evidências da revisão: [resumo antes](before-tablet.png), [depois](after-tablet.png), [medidas antes](before-tablet.json), [depois](after-tablet.json) e [paginação corrigida](pagination-light-768.png), inspecionadas visualmente.
- Tentativas que encontraram os problemas: [geometria com demonstrações carregadas](responsive-initial.json) e [interação na fronteira de 760px](pagination-initial.json). Ambas têm `passed: false`; os recibos finais acima são execuções posteriores às correções.

## Publicação

Base preservada: revisão pública `314d9bce68b85ac3765c060e80d73dd35b8166cb`. O [builder desta etapa](build-public.mjs) verifica o objeto completo do release, parte do artefato já conferido e compara os arquivos de Loja, Entregador, Admin, Marca e kit antes/depois. Mantém assets anteriores para abas abertas. A proteção de deploys não é alterada.

O novo domínio está associado ao mesmo projeto de produção, com atribuição automática habilitada; o nome técnico do projeto e os serviços existentes não precisam ser renomeados. O endereço antigo permanece ativo. Caminhos antigos do backlog, comandos operacionais e arquivos de evidência mantêm seus identificadores para preservar links e proveniência.

## Resultado público verificado

Publicado em [chama-central.vercel.app](https://chama-central.vercel.app), com [chama-portfolio.vercel.app](https://chama-portfolio.vercel.app) ativo e servindo o mesmo artefato. Fonte `66c737cb3c42bfe79fda2a9e2951fb61ce076ae0`, árvore limpa no build; implantação `dpl_F3cuYKpVbjvj9LaTCpcv4v4siH8Q`, READY e [promovida à produção](promotion.json). O commit posterior registra os recibos, sem recompilar o runtime.

- [Artefato de produção](artifact.json): três verificações de interação/leitura e uma auditoria Axe antes da promoção.
- [Upload conferido](candidate-readback.json): todos os 1423 arquivos estáticos coincidem com seus UIDs de conteúdo no provedor. [Apps e kit preservados](retained-apps.json): Loja 16, Entregador 35, Admin 47, Marca 180 e kit 151 arquivos, idênticos à base.
- [Leitura pública anônima](public-readback.json): 109 respostas HTTPS idênticas aos bytes esperados, incluindo alterações da Central e entradas dos consumidores.
- [Dois domínios](public-domains.json): home com hash idêntico ao build, release com a revisão fonte correta e 16 respostas de rotas/headers. Os assets seguem com cache imutável; HTML, release e manifesto do kit revalidam.
- [Browser no novo endereço](public-browser.json): seis verificações agrupadas, oito auditorias Axe sem violações e nenhum erro. Abrange ícone de início, páginas sem ícones, seta/cor da landing, menu fechado, 20 demos, temas, downloads e preferência de movimento. [Paginação pública](public-pagination.json): 96 estados em oito larguras e dois temas; duas auditorias sem violações.
- Capturas públicas inspecionadas: [home e navegação no tema escuro](public-home-dark-1440.png) e [capítulo no celular](public-central-light-390.png).
- [Política do projeto](project-policy.json): proteção preservada, sem bypass criado; os dois domínios pertencem ao mesmo projeto e recebem promoção automática. Não houve dependência ou recurso contratado adicional.

A revisão factual final dos apps continua na [continuidade da entrega](../../entrega-chama/central-consolidacao.md).
