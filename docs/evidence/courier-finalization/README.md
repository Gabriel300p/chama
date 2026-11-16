# Fechamento técnico do Entregador

Fonte implementada: `1abc97b65331254f499d09e668d5184d2a826d52`.
Publicado: https://chama-entregador.vercel.app/ — deployment
`dpl_DoKXAJyDqa3BM4zV7etrchLwXyXS`, artefato limpo e hashes conferidos em
[publication/readback.json](publication/readback.json). Nenhum processo de API foi
reiniciado; os dados e os vínculos ativos foram preservados.

## Mudanças

Recuperação derivada, tolerância de cinco segundos, leituras transitórias com duas
tentativas adicionais, polling de recuperação de quinze segundos só em erro e
pausa offline. Uma ilustração própria substitui o estado vazio sem atualização
confiável. Texto não espera a imagem; falha da imagem conserva explicação e ação.
Conversas, foco e histórico permanecem disponíveis durante interrupções.

Workspace foi dividido em composição, cabeçalho, índice puro, seleção/confirmação
e movimento local. Transporte recebe cancelamento, libera deadline/listener e
não transforma abort em falha. Burst síncrono de SSE é consolidado; troca de
operação limpa dados antigos e revalida alvo. Confirmação incerta reconsulta sem
reenviar. CSS perdeu 74 regras sem referência nos fontes; as receitas finais de
notificação, confirmação e contato ficaram junto das funcionalidades.

A direção visual foi a ilustração existente de capacete/café, inspecionada junto
com as telas anteriores e finais. A cena nova mantém os materiais foscos e a
paleta, representando reconexão. PNG canônico, hashes e proveniência estão em
`packages/assets/src/illustrations/apps/reconnecting-v1.*`; o WebP tem 30.416
bytes. Não foi afirmada nova aprovação visual de Gabriel ou avaliação com usuários.

## Verificação

- 72 testes unitários: Entregador 25, Domain 9, Data 6, Transport 8 e UI 24.
  Tipos/lint passaram nos cinco projetos; tipos dos consumidores Loja e Admin
  também passaram. Fronteiras: 408 fontes, sem imports proibidos.
- [Fluxo integrado local](interactions/report.json): dez cenários, inscrição e
  provedor controlados, API/worker reais. Não é recebimento físico de push.
- [Histórico](history/report.json) e [regressão final](history-final/report.json):
  mil conversas, DOM limitado, navegação, gesto, foco e retorno ao estado vazio.
- [Recuperação local](recovery/local/report.json): cinco cenários, incluindo
  resposta de confirmação perdida com uma única mutação. Vinte ciclos de foco
  mantiveram o DOM observado em 371 elementos. Axe sem violações nos três estados.
- [Recuperação pública](recovery/public/report.json): quatro cenários, sem
  mutação da operação pública. [Instalação pública](install/public/report.json):
  cinco cenários com eventos/modos controlados. [Loading](loading/local/report.json):
  quatro cenários de skeleton, falha/retry, movimento reduzido e alinhamento.
- Alguns runners de navegador/benchmark retornaram 143 ao encerrar, após salvar
  observações completas e errors vazio. Esses encerramentos não são apresentados
  como exit 0. Os relatórios e as verificações de destino delimitam o que foi
  observado; os checks de unidade/tipos/lint terminaram com sucesso.

## Performance

[Comparação](performance/comparison.json): três amostras por volume, CPU simulada
4×, contexto novo, 390×844, API local e heap após GC. Medianas de abertura
20/200/2.000: antes 1.823/1.691/3.009 ms, depois 1.733/1.711/2.044 ms. Os menores
variaram pouco e sem ganho uniforme. Heap subiu ligeiramente pelos índices. DOM
continuou limitado; duas leituras por abertura permaneceram.

[Gestos antes](performance/gesture-baseline/report.json) e
[depois](performance/gesture-refactored/report.json): três execuções com 2.000
conversas; tarefas do renderer mediana 1.179/965 ms. Intervalos RAF variaram,
sem melhora uniforme de frames; protocolo de automação e host compartilhado
impedem afirmar ganho de FPS no aparelho. Complexidade e oportunidades de cache
estão explicadas com tradeoffs na fonte canônica da avaliação.

## Documentação e validação física

A fonte da avaliação é `docs/architecture/entregador-finalizacao.md`, renderizada
integralmente na Central, inclusive os exemplos reais antes/depois. A integração
da Central foi isolada em `chama-courier-finalization-docs`, preservando o checkout
principal com WIP; sua origem e publicação têm recibos próprios.

[Android e iPhone](physical-device-checks.md): Android instalado e permissão
confirmados por Gabriel. Aviso bloqueado/abertura/confirmação aguardam relato do
teste ANDROID-01. iPhone indisponível e pendente. A entrega técnica não é apresentada
como encerramento dessa validação física obrigatória.

## Central publicada e integração

Avaliação completa: https://pure-pandora.tail323ebb.ts.net:14443/engineering/entregador
Evolução: https://pure-pandora.tail323ebb.ts.net:14443/design/evolution/entregador

Documentação integrada no checkout principal em `7dab67a4`; a atualização
concorrente `a13446ff` foi preservada. Os trechos pendentes do Admin no README
foram mantidos fora do commit por aplicação parcial no índice. A compilação
final usou o WIP compartilhado existente, sem commitá-lo; o recibo informa
sourceDirty e o fingerprint das fontes, em vez de afirmar uma origem limpa.

[Publicação da Central](central-publication.json): assets copiados antes do
index, substituição atômica, arquivos antigos preservados, serviço sem reinício
e hash conferido por HTTPS no destino. [QA no destino](central/published/report.json):
13 verificações, temas claro/escuro, 320/390/1440, seis blocos literais de código,
download JSON, sétimo marco e regressão de marca/backlog/componentes; duas análises
Axe sem violações e errors vazio. Dois testes do parser de documentos passaram.
A primeira tentativa de download pelo cliente Node não usava a resolução de
host do Chrome; a verificação final usa fetch na própria origem do navegador.
