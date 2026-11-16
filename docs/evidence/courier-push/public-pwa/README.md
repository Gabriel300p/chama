# Entregador publicado como PWA — 16/11/2026

Pedido de Gabriel: publicar na Vercel e conferir o fluxo completo para teste no
PWA. Publicado em [chama-entregador.vercel.app](https://chama-entregador.vercel.app/),
com a [Loja existente](https://chama-loja.vercel.app/) na mesma operação pública.
[Recibo de publicação](publication.json): projeto `chama-entregador`, escopo
`gabriel300ps-projects`, produção READY, fonte limpa `f1d19f5`.

## Problemas tratados

A API pública antiga respondia **404** em `/api/push/configuration`. Somente o
preview privado tinha o serviço de push. O processo público agora usa o código
com Web Push e configuração VAPID própria, em arquivo 0600 fora do Git. A troca
preservou exatamente os 184 contatos, identidade/revisão da operação e ajustes
existentes. Nenhum reset foi usado. O handoff é consumido uma vez; não transforma
o mock em banco persistente. Novos reinícios continuam encerrando os vínculos de
push em memória.

O worker passa a ter `Cache-Control: no-store` e escopo permitido `/`; o manifesto
recebe `no-cache`. O build Vite foi preparado em diretório isolado e entregue à
CLI como artefato estático, sem reinstalar dependências dos consumidores vivos ou
publicar documentação/arquivos de ambiente junto dos assets.

A API continua em 4331, no Funnel público já existente. A unit
`chama-portfolio-api.service` usa agora o checkout `chama-courier-push`, por
[drop-in versionado](../../../../ops/push/chama-public-push.conf). A chave pública
é retornada pelo contrato; a privada não está nos 18 arquivos estáticos
conferidos. Os handlers do Tailscale e os outros frontends publicados foram
preservados. O preview privado de push mantém processo e chaves independentes.

## Validação executada

- API: 24 testes, incluindo três do handoff; Entregador: 14. Tipos, lint e
  fronteiras conferidos. O ajuste de tipo do UUID restaurado passou antes do deploy.
- [Empacotamento público](packaging/report.json): release e hashes comparados ao
  artefato, HTTP sem autenticação/bypass no domínio permanente, JSON do manifesto,
  ícones, service worker/controlador na raiz, QR/cópia e credencial Bearer pelo
  rewrite real. Perfil Chrome normal e descartável: nenhum erro de parsing ou
  critério de instalação no CDP. Duas análises Axe sem violações.
- [Fluxo público](flow/report.json): Loja → POST real → SSE → toast de dois segundos
  e pulso no sino → gaveta → card ainda pendente → confirmação explícita → “Meus
  contatos” atualizado → histórico/horários de Brasília → deep link sem confirmar
  novamente. Uma análise Axe, nenhum erro de página ou HTTP nos estados exercitados.
- [Prontidão dos provedores](provider-readiness.json): HTTPS/TLS da VPS alcança
  Google/Apple. 404/405 nas raízes desses serviços são respostas esperadas da
  sondagem; não são aceite ou entrega de push. O teste unitário do sender gera
  requisição VAPID criptografada com a biblioteca instalada.

Foram criados dois registros identificados por `QA-PWA-`, ambos confirmados; os
184 registros anteriores foram mantidos. As verificações não fizeram ligação,
reset global ou alteração do limite do Admin. O primeiro roteiro automatizado
procurava o filtro no formulário, em vez de navegar para “Meus contatos”; o
seletor foi corrigido. O [relatório parcial](attempts/partial-report.json) fica
como histórico, sem ser tratado como aceite. Os grupos finais acima terminaram
com sucesso. Os artefatos da primeira tentativa na raiz são históricos.

A CLI criou automaticamente um bypass de teste ao tentar ler o deployment
protegido. Esse token apareceu no diagnóstico e foi revogado pela API, sem gerar
outro. SSO e proteção de forks foram conferidos e mantidos. Nenhum token aparece
nos relatórios versionados. O acesso público final foi conferido em navegador
limpo, sem sessão Vercel e sem bypass. A consulta a logs de runtime da Vercel não
retornou erros no intervalo observado; a API na VPS iniciou sem erro. A frente é
estática, portanto ausência de logs de função não substitui os testes de navegador.

## Limite do teste e roteiro no aparelho

Não houve instalação em Android/iPhone físico nem comprovação de recebimento com
tela bloqueada. Manifesto válido, critérios do Chrome e sender configurado não
comprovam essa entrega. O PWA continua online, sem cache offline ou fila de envio.

1. No Android, abrir o Entregador no Chrome e instalar pelo menu. No iPhone,
   Compartilhar → Adicionar à Tela de Início; abrir pelo ícone instalado.
2. Tocar em “Permitir notificações” e aceitar o pedido do sistema.
3. Deixar o PWA em segundo plano ou bloquear a tela; criar um pedido fictício na Loja.
4. Conferir a notificação, tocar para abrir o card e confirmar pelo deslize.
5. Para o lembrete, deixar outro pedido pendente até o limite configurado no Admin.
   Visualizar sozinho não confirma nem impede o lembrete.

Sem novo plano pago ou servidor. Usa as cotas da Vercel Hobby e os recursos da VPS
existentes; não há promessa de entrega garantida. O deployment anterior é
registrado no recibo para eventual rollback da frente. As chaves privadas e o
snapshot de handoff ficam fora do repositório.
