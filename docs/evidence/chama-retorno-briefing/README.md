# B11 · documentação, dimensionamento e publicação

Gabriel pediu primeiro documentar a necessidade e dimensionar a fase, adicionando-a ao backlog da Central. O documento canônico é [briefing-finalizacao-contato.md](../../product/briefing-finalizacao-contato.md); a ficha publicada está em [Registro de retorno e contestação](https://chama-central.vercel.app/product/backlog/registro-retorno-contestacao).

O briefing define os sete resultados, os estados Pendente/Atendido/Dispensado, a experiência após registrar, a contestação pela Loja em até 24 horas e o acompanhamento pelo Admin. Documentação de porte P; implementação futura de porte G, sem prazo ou orçamento estimado. B05 é detalhado dentro de B11 e B09 permanece como alternativa histórica. Não foram implementadas essas funcionalidades nos apps.

## Fonte e reconciliação

A primeira versão partiu da Central publicada `492ba4074274a129c12e90f578f68ca5bcd104da`, usando o checkout limpo `51d22665c2c14734b3e70dbe95e2db8cc25aa945`. O commit documental inicial foi `b415f3d082983bfacff2b6600c92e3a4c272920b`.

A checagem anterior à promoção detectou outra publicação, `9c3c2da59b9eed761dd9b3e8184fc21e0e1e6687`. O candidato inicial `dpl_4jqBNxQd2MqboxR8UMtyeccnhm2N` não foi promovido. A revisão publicada foi incorporada à branch da tarefa, preservando a nova arquitetura, a curadoria dos documentos e as regras na raiz. As alterações da tarefa, comparadas à nova base, ficaram restritas à Central e à documentação.

O artefato final usa `6990edf85fc614f54b46a0f7d0314181a757f39e`, merge que contém as duas histórias. Regras vigentes continuam separadas da próxima fase especificada. O Markdown é importado na ficha B11 e oferecido para download, evitando uma cópia independente do briefing na interface.

## Referência e revisão

A composição existente do backlog foi preservada. A [captura histórica de confirmação no celular](https://github.com/WeLearn-Academy/Gabriel300p-engenheiro-de-produto/blob/51d22665c2c14734b3e70dbe95e2db8cc25aa945/docs/evidence/chama-backlog-pages/confirmation-mobile.png) foi inspecionada: contribui com hierarquia, breadcrumb, superfícies e posição do estado. A miniinterface do destaque passa a representar registro pelo entregador e possibilidade de contestação pela Loja. B11 apresenta o briefing diretamente, sem simular controles operacionais.

Capturas finais de B11 e do mosaico foram inspecionadas. A tabela no celular usa a região de rolagem horizontal já oferecida pelo componente de documentação. Não houve pesquisa de uma nova direção visual nem geração de imagens. A revisão React verificou composição estática, importação do documento e carregamento por rota, sem novos efeitos, chamadas de dados ou dependências de produto.

## Verificação

- Tipos e lint da Central passaram; os sete arquivos de testes existentes totalizaram 27 testes aprovados.
- Fronteiras passaram sobre 589 arquivos, incluindo responsabilidades de packages, APIs de features e nomes de componentes.
- O build final passou em 17,95 segundos. Permanece o aviso de chunk acima de 500 kB; não foi feito trabalho de otimização nesta fase.
- A verificação do artefato final passou em nove grupos, com seis auditorias Axe sem violações, em claro/escuro e 320/390/1440 px. Abrange conteúdo, sete resultados, download idêntico ao repo, retorno ao mosaico, B05/B09, busca, âncoras e regras.
- A conferência pública passou em cinco grupos, com duas auditorias Axe sem violações, em 390/1440 px. Nenhum erro de página ou resposta HTTP com erro foi registrado na execução final.
- A primeira execução pública falhou na asserção de foco da busca. Um diagnóstico direto confirmou foco e posicionamento na âncora; a repetição completa passou sem alteração de código. O primeiro relatório foi preservado, sem alegar ausência de intermitência.
- A instalação de dependências inicialmente reutilizada deixou de estar disponível durante a conferência. A cópia da tarefa recebeu instalação própria pelo lockfile com `npm ci`, sem alterar dependências ou arquivos de lock.

Os relatórios desta pasta correspondem aos cenários executados. Não representam pesquisa com usuários, uso em aparelho físico ou benefício operacional medido.

## Publicação e destino

Deployment `dpl_9KYGn8TWUqfxCVrzDR68mGwfnrFh`, projeto existente `chama-portfolio`, equipe `gabriel300ps-projects`, produção READY. A preparação nativa usou vínculo explícito com o projeto existente; não criou projeto nem alterou proteção de acesso, rotas ou a API.

Foram conferidos 689 arquivos da publicação-base contra o inventário autenticado da Vercel e 777 arquivos estáticos do candidato final. A rota B11 e seu download foram lidos no candidato protegido com a autenticação existente antes da promoção.

Após promover, os dois domínios públicos retornaram a revisão `6990edf85fc614f54b46a0f7d0314181a757f39e`. Cinco rotas por domínio e o download foram conferidos sem autenticação; HTML, entradas JS/CSS e índice de busca corresponderam ao artefato. O índice inclui o briefing e mantém 76 páginas.

Os arquivos de Loja (8), Entregador (21), Admin (14), Marca (179) e kit (151) permaneceram idênticos à publicação-base. Não houve escrita de contatos, configurações ou notificações, nem reinício de serviços.

As consultas de logs retornaram zero registros de erro nos intervalos consultados. Uma consulta de requests em uma hora excedeu a retenção Hobby e foi refeita para cinco minutos; isso não constitui monitoramento contínuo.

Não houve contratação de serviço ou mudança de plano. Os dois candidatos, builds e verificações consumiram recursos e cotas existentes da VPS e da Vercel. A implementação do fluxo B11 continua pendente no backlog.
