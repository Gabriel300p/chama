# Solicitante · primeira versão escura

> Registro de etapa histórica. Decisões, comandos e verificações abaixo correspondem à revisão indicada; consulte a [entrega consolidada](../entrega-final/README.md) para o estado atual.

16/11/2026. Implementação no app atual da loja, conforme plano aprovado nesta conversa. Base observada: `a9bcfc2972389503f8b89ca2ac0489c63e38e812`, árvore inicialmente limpa. Sem publicação, alteração de infraestrutura ou integração de backend.

## Resultado

Top bar com assinatura vetorial refinada, formulário maior à esquerda e até três pendências à direita. O histórico e os diálogos acompanham o tema. Sem pendências, o painel recupera a explicação da primeira versão; o primeiro envio substitui essa explicação pela lista.

Identidade, referências efetivamente inspecionadas, contribuição de cada imagem, cores, tipografia e limites estão em [DESIGN.md](../design/README.md). O tema é importado apenas pela entrada da loja e usa uma classe no documento para alcançar os portais Radix. Entregador, admin, domínio e serviço de demonstração não foram alterados.

## Evidências

- [Desktop](../evidence/chama-requester-dark/desktop.png), [mobile](../evidence/chama-requester-dark/mobile.png).
- [Passo a passo desktop](../evidence/chama-requester-dark/empty-desktop.png) e [mobile](../evidence/chama-requester-dark/empty-mobile.png).
- [Histórico](../evidence/chama-requester-dark/history.png), [diálogo](../evidence/chama-requester-dark/dialog.png) e [foco](../evidence/chama-requester-dark/focus.png).
- [Leitura do build no preview](../evidence/chama-requester-dark/preview-report.json): fontes Manrope/Bricolage carregadas, SVG renderizado, ausência de overflow nas telas principais e seis auditorias Axe sem violações A/AA. Capturas revisadas visualmente.
- [Primeira execução da suíte de navegador](../evidence/chama-requester-dark/suite-report.json): layout das três aplicações e todos os fluxos do solicitante passaram. Cobertura: primeiro envio, referência zero, edição e validação do contato, detalhes, retorno de foco, rascunho ao navegar, histórico/paginação, duplicidade, carregamento, texto de 500 caracteres e preservação de dados na falha.

## Verificação e reprodução

Passaram `npm exec nx -- run loja:build`, `loja:typecheck`, `loja:lint`, `quality:boundaries`, a checagem Biome do roteiro de navegador e `git diff --check`. O roteiro existente `tools/quality/browser.mjs` ganhou dois cenários de regressão do solicitante: vazio → primeiro contato e carregamento/mensagem longa/falha.

O build foi conferido no preview existente `http://localhost:4420/`, incluindo entrada direta em `/contatos`. Estado vazio: `/?scenario=empty`. A versão de desenvolvimento usa `http://localhost:4320/` com `npm exec nx -- run loja:dev`.

A suíte geral não terminou verde: na primeira execução, a espera pelo aviso simulado do entregador expirou; na segunda, o Chrome encerrou durante a inspeção de outra aplicação. O aviso do entregador apareceu no ensaio isolado. Isso não estabelece causa nem representa regressão demonstrada na loja; a instabilidade da suíte ampliada permanece pendente. Os resultados parciais não foram convertidos em aprovação da suíte completa.

Chrome executado com sandbox ativo, perfil descartável e usuário sem privilégios, sem usar o perfil persistente do navegador compartilhado. Nenhuma proteção foi desativada. Os arquivos temporários de QA foram removidos após as verificações.

## Limites e custo

Os dados continuam locais e independentes por aplicação, reiniciando ao recarregar. Sem autenticação, notificações reais, sincronização entre perfis ou testes com usuários. Os resultados automáticos e as capturas não comprovam benefício de usabilidade.

Nenhum pacote ou serviço pago foi acrescentado. A fonte de títulos incluída tem 205,15 kB; o build da loja produz CSS de 64,08 kB e JavaScript de 666,62 kB (208,13 kB gzip). O Vite emite aviso de chunk acima de 500 kB; otimização do bundle ficou fora desta revisão.

## Preview privado solicitado depois da implementação

Gabriel pediu o link no Tailscale. Disponível em https://pure-pandora.tail323ebb.ts.net:17443/; estado vazio em `/?scenario=empty`. Serviço transitório `chama-solicitante-preview.service`, backend Vite Preview em `127.0.0.1:51917`, hostname Tailscale autorizado explicitamente. Reinicia em caso de falha; não foi configurado para iniciar depois de reboot.

Tailscale Serve adicionado somente na porta HTTPS 17443, preservando as rotas existentes e sem Funnel. Verificação no destino com TLS validado: HTML, JavaScript, CSS e favicon idênticos ao build local; `/contatos` e `/?scenario=empty` acessíveis. O serviço estava ativo após a verificação. Nenhum custo de provedor foi adicionado.

Encerramento deste preview: `tailscale serve --https=17443 off` e `systemctl stop chama-solicitante-preview.service`.

## Refinamento · menos bordas

Feedback de Gabriel, restrito ao solicitante do Chama: “Tire esse tanto de borda. Deixe mais clean”. Removidos contornos dos painéis, linhas entre solicitações e dados do contato, molduras decorativas de ícones, histórico e diálogo. Formulário com superfície sem contorno/sombra; acompanhamento aberto sobre o fundo. Permanecem limites funcionais de campos/ações, indicação da navegação ativa e foco de teclado.

Build e lint passaram. O mesmo link Tailscale foi conferido no navegador em 1440px e 390px, com TLS válido, sem overflow ou erros de página. Seis auditorias Axe A/AA sem violações; abertura/fechamento do diálogo, retorno de foco e primeiro envio a partir do estado vazio passaram. Nenhuma alteração de JavaScript de produto ou novo teste permanente foi necessária para esta revisão de CSS.

Capturas posteriores, separadas das anteriores: [desktop](../evidence/chama-requester-clean/desktop.png), [mobile](../evidence/chama-requester-clean/mobile.png), [vazio desktop](../evidence/chama-requester-clean/empty-desktop.png), [vazio mobile](../evidence/chama-requester-clean/empty-mobile.png), [histórico](../evidence/chama-requester-clean/history.png) e [diálogo](../evidence/chama-requester-clean/dialog.png). [Relatório no destino](../evidence/chama-requester-clean/report.json). Revisão visual efetuada nas capturas desktop, mobile e vazio desktop. Esta observação não comprova benefício com usuários reais. O feedback foi preservado no projeto, sem publicação no corpus geral de referências do Pandora.

## Refinamento · formulário direto e campos sem borda

Gabriel pediu remover “Um novo chama / O contexto certo faz a conversa fluir.”, dar fundo a “Aguardando retorno” e apontou: “Os inputs estão com bordas ainda.” Cabeçalho e ícone removidos; o formulário mantém nome acessível. Painel de acompanhamento em #1C1C1C; campos em #292929, sem borda em repouso, inclusive os dados editáveis de retorno e filtros do histórico. Foco e feedback de erro continuam visíveis.

Build, tipagem, lint e `git diff --check` passaram. Verificação no mesmo link Tailscale com TLS validado: quatro auditorias Axe sem violações, campos visíveis com bordas calculadas de 0px, fundo do painel conferido, textos removidos, sem overflow/erros de página. Edição do contato, foco por teclado e envio a partir do vazio passaram. Capturas revisadas: [desktop](../evidence/chama-requester-fields/desktop.png) e [mobile](../evidence/chama-requester-fields/mobile.png); também salvos [vazio](../evidence/chama-requester-fields/empty.png), [histórico](../evidence/chama-requester-fields/history.png) e [relatório](../evidence/chama-requester-fields/report.json). Esse feedback se aplica somente ao solicitante do Chama e está preservado no projeto.
