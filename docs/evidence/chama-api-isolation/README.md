# Isolamento da API pública — 16/11/2026

A alteração mantém a VPS, os domínios, o store em RAM e o push real.
O processo público passa a usuário sem login, artefato somente leitura,
restrições systemd e limites próprios. O SSE público passa a 200 conexões.
Não foi contratado outro plano nem criado banco.

## Integração concorrente e primeira tentativa

Durante a preparação, a tarefa de simplificação da base publicou cinco lojas,
dois entregadores e dez exemplos. Sua conclusão foi conferida na tarefa
`01a1e670-7d58-7333-9c33-ed9d710b030e`. A fonte correspondente estava como alteração
local em `chama-courier-push` (Domain e fixtures), enquanto o HEAD ainda era e4ca3f2.

A primeira release, 448d14f, continha a base anterior de três lojas. Passou os 25
testes e a sondagem com dados sintéticos, mas recusou o handoff público com cinco
lojas. A reversão automática restabeleceu a versão anterior. Comparação exata
com o snapshot capturado confirmou os dez contatos, sessionId/revision e todas
as configurações preservadas. Não houve reset nesta tarefa.

Os dois arquivos da publicação concorrente foram copiados para este checkout
isolado, sem modificar sua origem. SHA-256 conferidos:

- Domain: `4128a13006ef8f0fdac688a3c8a8ae0a575fc87318740ebf2b539189b1f209a8`.
- Fixtures: `6ad2e003278dc31c1f7463f4c475279e0b451a8646559154d9ed1476c82942a2`.

O empacotamento agora fixa explicitamente os imports de workspace na própria
revisão. Antes da nova troca, o pacote é testado também com uma cópia exata do
estado público, além da sondagem sintética e do teste do limite de conexões.

## Evidências

- `preflight.json`: API empacotada, HTTP, idempotência, confirmação, contratos de
  push e limite/reconexão de SSE em instância isolada.
- `filesystem.json`: leitura de /root e do arquivo de segredos negada; abertura
  para escrita no artefato e em arquivo do sistema negada no sandbox efetivo.
- Recibos adicionais registram a publicação final e verificações públicas.

Chaves, inscrições, tokens e snapshots brutos permanecem fora do Git.
Aceite de provedor, permissão e recebimento físico são evidências diferentes;
não houve demonstração de recebimento em aparelho físico nesta tarefa.

## Resultado publicado

Release de execução: `811b35b425fb16e1fd35b48234d80199ecb2817f`. A manutenção
final durou 2,02 segundos. O serviço público ficou ativo como `chama-api`, com
as restrições e limites esperados, preservando a operação e os dez contatos.
Os handlers do Tailscale e os PIDs dos previews privados foram preservados.

O navegador percorreu o formulário atual da Loja, incluindo revisão antes do
envio, criação real pelo domínio publicado, SSE no Entregador/Admin e confirmação
explícita retornando às duas frentes. Foi criado um único contato `QA-ISOLATION-`,
confirmado ao final; os dez anteriores permaneceram. A primeira tentativa do
roteiro usou o rótulo anterior do botão, não criou registro e foi ajustada ao fluxo
publicado. Não houve erros JavaScript no roteiro concluído.

Também foi exercitada a recuperação automática de um vínculo expirado: navegador
com PushManager substituído para a sondagem e API isolada real, passando por
convite, resgate e inscrição. Isso não comprova entrega nativa/física.

## Revisão posterior da base

A outra tarefa publicou `3cd4283871501d60cec663f5cc582a872fdc7989`, descendente
direta da release isolada 811b35b, removendo as duas lojas adicionais por pedido
do responsável. Os exemplos voltaram a três lojas com Gabriel e seis registros.
Não foi feita nova troca ou reset por esta tarefa de isolamento. O recibo
`current-runtime.json` confere a release atual, hash do runtime, UID, restrições e
saúde pelos quatro domínios. As proteções permaneceram ativas após o reinício
posterior da base. Os quatro módulos de backend passaram 52 testes, tipos e lint.
