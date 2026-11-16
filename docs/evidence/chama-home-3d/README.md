# Home com ilustrações 3D — evidências

[Recorte e decisões](../../entrega-chama/central-home-3d.md). A referência foi o capacete com café do estado vazio do Entregador, explicitamente escolhido por Gabriel para reutilização. As duas cenas novas seguem a escolha de fachada/monitor e a mesma paleta. Arquivos, origem e hashes em `packages/assets/src/illustrations/apps/provenance.json`.

## Verificação

[Matriz integrada](integrated-checks.json): 1440, 1024, 768 e 390px nos temas claro e escuro. Nove auditorias Axe A/AA passaram, incluindo a etapa de apresentação que mantém os prints. Foram conferidos três cards equivalentes, sequência vertical abaixo de 1024px, object-fit contain, imagens carregadas, ausência de overflow, nomes/destinos dos links, nova aba, foco visível e o acesso ao roteiro.

[Regressão da apresentação](presentation-checks.json): três grupos e três auditorias passaram. Mantidos entrada pela home, percurso por teclado, foco, histórico/reload, preferência de tema, consulta móvel, catálogo, relatório técnico e links aos apps.

A atualização paralela de UI em `d64cb10` foi incorporada antes da matriz integrada. [Rodada anterior à integração](local-checks.json) permanece identificada separadamente. Tipos e lint de docs passaram com resultados Nx reutilizados para a mesma revisão; o build passou; limites em 298 arquivos sem violações. O build conserva o aviso de chunk acima de 500 kB. Não houve nova execução de toda a suíte operacional dos apps, cujos fontes funcionais não são alterados por esta frente.

Capturas inspecionadas: [claro desktop](integrated-light-1440.png), [escuro desktop](integrated-dark-1440.png), [escuro móvel](integrated-dark-390.png) e [1024px](integrated-light-1024.png). Foram conferidos escala, alinhamento, transparência e leitura. São observações visuais, não pesquisa com usuários ou aprovação das novas cenas por Gabriel.

## Assets e limites

O capacete foi copiado sem edição, mantendo SHA-256 `25cd988fc8acc174ce25ab7d0cfb725c066fd3230cf5f7d3c4485f567af7d0c6`. O arquivo original e o trabalho pendente na frente do Entregador foram preservados. As imagens novas foram produzidas pela ferramenta integrada, sem configurar um provedor adicional. Os três PNGs RGBA têm 1254 × 1254 e aproximadamente 4 MB combinados; suas transparências e originais são mantidos.

Uma dependência adicionada pela frente paralela (`cmdk`) precisou de vínculo no ambiente isolado antes dos checks integrados. As tentativas anteriores a essa correção não são usadas como comprovação de aprovação. Não foi necessário alterar sua versão ou o lockfile dessa integração.

Publicação no endereço privado existente da Central, com assets antigos preservados e substituição do index por último. A aparência e o funcionamento dos apps de negócio, a landing e o ZIP do brand kit ficam no recorte de suas próprias frentes.


## Destino privado conferido

[Home no Tailscale](https://pure-pandora.tail323ebb.ts.net:14443/). [Readback HTTPS](live-readback.json): entrada, scripts/estilos, três PNGs e fontes conferidos byte a byte com o build, mantendo a verificação TLS. O index foi substituído por último, e os assets antigos foram preservados para páginas já abertas.

[Home publicada](live-checks.json): nove auditorias e oito combinações de tema/largura, sem erros de página ou HTTP. [Regressão da apresentação no destino](live-presentation-checks.json): três grupos e três auditorias, incluindo consulta de leitura aos três apps e preferência de tema. Não houve envio, confirmação ou reset de dados operacionais.

Capturas reais: [desktop escuro](live-dark-1440.png) e [celular escuro](live-dark-390.png). A publicação permanece privada e exige Tailscale. A frente está integrada localmente em `feat/chama-v1`; não houve push remoto ou alteração das rotas do Tailscale.


## Conferência após a integração paralela final

O build servido mudou após a integração do Admin no checkout compartilhado. O [readback final](final-readback.json) compara a entrada, JS/CSS e os três PNGs com esse build atual, mantendo TLS verificado. A entrada atual foi preservada; apenas 22 assets anteriores ausentes foram restaurados para páginas abertas.

A [matriz final da home](final-checks.json) e a [regressão final da apresentação](final-presentation-checks.json) passaram novamente no destino: nove e três auditorias, respectivamente, sem erros de página/HTTP. Esse é o estado final verificado, posterior à publicação inicial registrada acima.
