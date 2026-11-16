# API pública isolada

O serviço existente `chama-portfolio-api.service` mantém HTTP em
`127.0.0.1:4331`, os rewrites da Vercel e o handler HTTPS 10000 do Funnel.
O override `90-isolation.conf` substitui o checkout/tsx por um artefato Node 22
independente, executado por `chama-api`, usuário de sistema sem login.
Não use `MemoryDenyWriteExecute`: o runtime Node depende de JIT.

## Preparação e publicação

1. Use uma revisão limpa da API pública. Execute os testes da API, tipos, lint e
   fronteiras. `npm exec nx -- run api:build` gera somente `runtime.cjs` e
   `release.json` em `output/api`; esbuild é dependência de desenvolvimento fixa.
   O pacote inclui os módulos usados pela API, sem `.env`, Git ou node_modules
   externos. Confira revisão, `sourceDirty: false` e SHA-256 do runtime.
2. Crie `chama-api` sem login/home, com grupo próprio. Instale os dois arquivos em
   `/opt/chama-api/releases/REVISAO`, pertencentes a root, diretório 0755 e arquivos
   0644. Aponte `current` para essa release. O processo não pode alterar o código.
3. Combine as configurações efetivas existentes, na mesma ordem, em
   `/etc/chama-api/public.env`, root:root 0600, diretório 0700. Preserve as chaves
   VAPID e as origens; não as imprima nem versione. O systemd lê esse arquivo
   antes de trocar de usuário. Somente a chave pública é retornada pela API.
4. Teste uma instância temporária com o mesmo sandbox, outra porta de loopback e
   dados sintéticos. Valide saúde, contatos, SSE, configuração e contratos de push,
   e prove que `/root`, o arquivo de segredos e a escrita no artefato são negados.
   Preserve saída HTTPS/DNS para os provedores de push.
5. Guarde privadamente a configuração anterior e o mapa de handlers do Tailscale.
   Durante uma manutenção curta, encaminhe **somente o handler público 10000** a
   um responder temporário de manutenção 503. Aguarde as escritas em curso;
   capture contatos e configurações pelo loopback, conferindo sessionId/revision
   estáveis entre as leituras. Nenhum reset global é necessário.
6. Instale o snapshot em `/var/lib/chama-api/startup.json`, diretório 0700 e arquivo
   0600 pertencentes a `chama-api`; instale o override, execute daemon-reload e
   reinicie somente `chama-portfolio-api.service`. Compare contatos, identidade,
   revisão e configurações antes de reabrir o handler público original.
7. Valide pelos domínios publicados e confira que os demais handlers/processos
   permaneceram iguais. Registre revisão, hash do artefato, UID, restrições,
   resultados e limites em `docs/evidence`, sem tokens, chaves ou inscrições.

## Comportamento e limites

- Memória: 512 MiB; heap Node 256 MiB; CPU: equivalente a um núcleo; 64 tarefas;
  4.096 arquivos abertos. São limites de contenção, não capacidade garantida.
- Público: 200 conexões SSE simultâneas. Excedentes recebem 503, JSON com
  `code: unavailable` e `Retry-After: 5`; desconexões liberam a vaga. Os limites de
  500 contatos, 100 aparelhos e corpo de 16 KiB continuam vigentes.
- O snapshot é um handoff único validado e renomeado após iniciar. Não é banco,
  backup contínuo nem recuperação da idempotência. Vínculos, convites e jobs de
  push em RAM não são transferidos; o aparelho precisa reabrir/reconectar.
- Mantenha as chaves VAPID. Permissão do sistema operacional não é revogada;
  a recuperação de vínculo é verificada separadamente de recebimento físico.
- A demonstração continua pública e compartilhada, incluindo ajustes/reset.
  Origin não é autenticação. Use apenas dados fictícios. O isolamento não cria
  autorização operacional nem protege a demonstração contra toda indisponibilidade.
- Push real permanece uma extensão autorizada do portfólio: o desafio WeFit
  solicita notificações simuladas. Não descreva o envio real como requisito.

## Reversão

Se a validação inicial falhar, mantenha o handler em manutenção, remova somente
`90-isolation.conf`, restaure a configuração anterior e disponibilize o mesmo
handoff no caminho antigo antes de iniciar a versão anterior. Compare o estado
restaurado antes de reabrir o handler. Não restaure um snapshot antigo depois de
aceitar novas escritas: capture o estado corrente novamente. Não execute
`tailscale funnel reset`, não altere outros serviços e não elimine releases vivas.
