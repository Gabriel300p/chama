# B11 · registro de retorno e contestação

Implementação autorizada por Gabriel após o [briefing](../../product/briefing-finalizacao-contato.md). Base inicial: `f42345b0f9dfc9032da89702a768e622b3bcd5c0`, em worktree própria e com dependências do lockfile. Situação: código implementado e validado localmente; publicação pendente. Este registro será atualizado com os resultados e a leitura dos destinos.

## Escopo

Domínio, Mock, Transport, Data e API compartilham três estados, sete resultados, comentários de até 500 caracteres, eventos estáveis, versão por contato e recibos de operação. A Loja reabre em até 24 horas inclusivas; Admin consulta exceções e indicadores separados. A API conserva confirmações legadas e pode suspender escritas/exportar um handoff privado com recibos.

O Entregador abre o drawer pelo gesto, registra e só então avança. A Loja acompanha, recebe aviso sem perder seu formulário e contesta no acompanhamento/detalhe. Os componentes de UI permanecem apresentação, sem dependência do domínio.

## Direção visual e revisão

Foram inspecionadas as referências locais [Entregador](../code-quality-refinement/courier-after.png) e [Loja](../code-quality-refinement/loja-after.png). A primeira contribui com tipografia, superfícies escuras, cartão e Recentes; a segunda com formulário, espaçamento e hierarquia de acompanhamento. O drawer existente de QR Code fornece o padrão Vaul, foco e área segura. A direção preserva Bricolage/Manrope e os tokens do projeto; dispensa tem indicação neutra, distinta do atendimento.

Skills aplicadas: `design-references`, `pandora-playwright`, `vercel:react-best-practices` e `vercel:deployments-cicd`. Revisão React foca formulários validados, efeitos restritos à assinatura/avisos, bloqueio durante gravação, foco e cache após recibo aceito.

## Validação e limites

Os testes de escrita e reset usam apenas a API exclusiva em loopback (`49630`) e previews `49620`–`49624`, sem configuração de push. Chrome executa sob usuário sem privilégios, com sandbox. O roteiro B11 em `tools/quality/contact-lifecycle-browser.mjs` complementa a regressão existente.

A operação continua em memória, sem autenticação de produção ou banco durável. Não houve contratação de serviço, nova automação externa ou pesquisa com usuários. Testes e inspeção visual não demonstram melhoria operacional nem certificam aparelhos físicos.

## Resultados locais

- Typecheck: 13 projetos; lint: 14; build dos seis destinos; fronteiras e auditoria do repositório aprovados. Inventário técnico regenerado e conferido.
- 240 testes Vitest aprovados, além dos testes da política de arquitetura. Incluem sete resultados, vínculo, trim/limite dos comentários, prazo inclusivo, nova janela, recibos, conflito, sessão, snapshot legado e handoff v2. [Saída](tests.log).
- [Roteiro B11](flow-results.json): sete cenários integrados aprovados, inclusive perda da resposta e duas abas contestando sem apagar o rascunho. Sem erros JavaScript.
- [Regressão existente](regression.json): dez verificações aprovadas, incluindo criação, CSV, configurações, Central, Marca e PWA.
- [Revisão responsiva](responsive-results.json) e capturas: drawer escuro no desktop/celular, contestação pelo acompanhamento em 390 px com comentário longo, Admin móvel e ausência de overflow. Axe não encontrou violações sérias/críticas nos estados auditados. Não é uma auditoria completa de todos os estados ou dispositivos.

Capturas inspecionadas: [drawer no celular](courier-drawer-mobile.png), [drawer no desktop](courier-drawer-desktop.png), [Loja reaberta](store-reopened-desktop.png), [contestação no celular](store-contestation-mobile.png), [Admin com dispensas](admin-dismissed-desktop.png) e [Admin móvel](admin-reopened-mobile.png).

## Publicação

Pendente da conclusão das verificações. A troca deve suspender escritas, validar e transferir o snapshot, publicar consumidores e API coordenadamente, preservar os destinos e pedir recarga às abas antigas. Após escritas v2, não retornar ao runtime anterior descartando eventos ou recibos.
