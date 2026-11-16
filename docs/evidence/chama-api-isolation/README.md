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
