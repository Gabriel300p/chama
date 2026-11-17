# Reconciliação de notificações e backlog · 17/11/2026

Pedido: reconciliar a Central com o funcionamento entregue, corrigir falhas reproduzidas das notificações e procurar divergências semelhantes nas 16 fichas. Base integrada: `c0e2ddd1d0722f12506831c42eafec2587eb7348`; Central observada no início: `61f783f8a3c282df06c3f5aa93587f5c5101c47a`. Trabalho isolado de alterações concorrentes.

## Achados e correções

- H02 estava marcado como publicado, mas a ilustração, legenda e comportamento ainda descreviam prova de conceito separada. O guia canônico de [notificações](../../product/notificacoes-entregador.md) agora alimenta a seção da entrega atual. H01, H02 e V02 compartilham o roteiro físico, com responsabilidades distintas.
- B11 e B05 já estavam publicados. O problema de ambas as fichas, a ilustração de B05, o rodapé do mosaico, o resumo de produto e a descrição técnica do Entregador ainda continham comportamento anterior ou implementação futura. Os registros históricos datados foram preservados.
- B03 já atende várias lojas predefinidas; a gestão dinâmica continua em B02. B07 já entrega a narrativa da Central; novos aprendizados são manutenção, enquanto pesquisa continua em V01.
- V01 apontava a um fragmento removido da página de entrega (`proximo`); passou a `limites`.
- Um teste de regressão reproduziu a expiração do vínculo de push após ativação na mesma página: a proteção de tentativa por operação não era liberada após sucesso. Dois testes falharam antes da correção e passaram depois. O sucesso agora libera uma recuperação futura; falha não produz repetição automática. O diálogo pode voltar a oferecer recuperação após uma ativação bem-sucedida. Uma regressão adicional reproduziu a recusa seguida de permissão nos ajustes: mudar a permissão agora libera uma tentativa ao retomar o app, sem pedir novamente a permissão nativa.
- A gaveta interna tratava Dispensado como “Pediu retorno”; agora exibe “Dispensado”.

## Conferência das 16 fichas

| Ficha | Situação reconciliada | Fonte conferida e pendência real |
| --- | --- | --- |
| B01 | Evolução a detalhar | Participantes fictícios em domain e rotas dos três apps; não há perfil próprio. Definir dados e permissões. |
| B02 | Ideia do histórico | `participants.ts` e diretórios Admin usam participantes predefinidos; não há cadastro ou manutenção de vínculos. |
| B03 | Cenário publicado · vínculos predefinidos | Três lojas do mesmo entregador em domain e fila compartilhada. Gestão dinâmica pertence a B02. |
| B04 | Evolução a detalhar | D25 documenta apoio; contratos e features ativos não implementam pedido de auxílio/orientação. B11 registra impedimento sem abrir canal de apoio. |
| B05 | Publicado em B11 | Domain, API, formulário de contestação da Loja e evidências B11. Compreensão do prazo e motivos em V01. |
| B06 | Evolução a detalhar | Central tem seletor; apps têm aparências próprias, sem seletor claro/escuro/Sistema comum. Tokens não comprovam escolha implementada. |
| B07 | Publicado · atualização contínua | Rotas de produto, decisões, processo, engenharia e evidências publicadas. Incorporar aprendizados confirmados; pesquisa em V01. |
| B08 | Pedido anterior registrado | Histórico da Loja possui períodos prontos; schema não oferece intervalo personalizado. Definir seleção, limites e fuso. |
| B09 | Alternativa histórica | Briefing e decisão B11 escolhem relato com contestação; aceite bilateral continua fora desta fase. |
| B10 | Em exploração | Apps oferecem mensagem inicial e discador; não há chat nem IA. Definir necessidade e papel da IA. |
| B11 | Publicado · 17/11/2026 | API/consumidores no protocolo 2 e evidências de entrega coordenada. Pesquisa de compreensão continua em V01. |
| V01 | Validação pendente | Há testes técnicos e inspeções; não há pesquisa com representantes dos três perfis. |
| V02 | Validação em contexto pendente | Retomada e responsividade têm verificações; roteiro físico compartilhado com H01/H02 ainda requer execução e evidência. |
| O01 | Preparação futura | API em memória e operação compartilhada; sem banco durável nem autenticação de produção. Handoff de publicação não é persistência. |
| H01 | Publicado · validação física pendente | Manifesto, ícones e instalação implementados. Instalação Android relatada; iPhone e retomada física ainda sem evidência completa. |
| H02 | Publicado · validação física pendente | API, ativação, worker e abertura implementados. Recebimento bloqueado Android e ciclo iPhone continuam pendentes. |

## Validação e limites

Os testes de envio usam `PushDelivery` controlado e API em loopback, sem VAPID e sem inscritos públicos. Navegação pública usa perfil novo e leitura; não cria contatos, convites ou inscrições. A verificação local cobre texto, busca, links e navegação das fichas, estados de notificações e recuperação da ativação.

Skills aplicadas: `workspace-context`, `pandora-playwright`, `vercel:react-best-practices`, `vercel:deployments-cicd` e `vercel:vercel-cli`. Revisão React: efeitos restritos à sincronização externa, proteção de requisição simultânea, permissão nativa na ação da pessoa, dados via React Query, sem mudança de layout ou contrato público.

A implementação preserva demonstração em memória, protocolo e regras B11. Não há novo provedor ou infraestrutura contratada. Builds e publicação consomem recursos/cotas existentes. Nenhum teste automatizado certifica recebimento em aparelho físico ou benefício operacional. A publicação é conferida separadamente dos resultados locais abaixo.

## Resultados locais

- 247 testes Vitest e cinco testes da política de arquitetura aprovados nos alvos aplicáveis: [saída](tests.log). Incluem sete regressões iniciais da ativação, entrega controlada e privacidade do push, Service Worker, abertura de avisos e estado compartilhado.
- Tipos e lint de Central, Entregador e API aprovados; revisão final de tipos/lint inclui o novo roteiro de QA. Build dos cinco frontends, fronteiras, auditoria de repositório e inventário de 24 tecnologias aprovados.
- [Regressão integrada](regression.json): dez cenários aprovados. [B11](lifecycle.json): sete cenários aprovados. O download exigiu diretório de artefatos gravável pelo usuário do Chrome; o roteiro B11 passou na execução isolada, após uma primeira falha de sincronização do gesto.
- [Notificações e conteúdo](notifications.json): 43 conferências aprovadas, sem erros de página. As 16 fichas, entrega, engenharia e mosaico foram conferidos em 390/1440 px; busca, navegação por fragmento e links funcionaram. Axe não encontrou violações sérias/críticas na nova seção, nos dois tamanhos; não é auditoria completa do site.
- O navegador verificou ativação, renovação após 410, falha sem repetição automática, nova tentativa explícita e recusa seguida de permissão nos ajustes, usando capacidades de push e respostas HTTP controladas. Os vínculos de teste são separados por token e a expiração ocorre após a conclusão da inscrição. O teste da gaveta criou e dispensou um contato fictício na API isolada; abrir o aviso conservou Dispensado. Não houve envio a um provedor externo.
- As capturas da seção no [desktop](notifications-desktop.png) e [celular](notifications-mobile.png) foram inspecionadas. A tabela usa a rolagem horizontal nativa da Central no celular, sem overflow da página.

Roteiro reproduzível: `tools/quality/notifications-browser.mjs`, com `CHAMA_QA_CDP`, `CHAMA_QA_API_ORIGIN` de loopback e `CHAMA_QA_PREVIEW_PORT`. Usar os builds locais em `apps/*/dist`; o Chrome deve rodar com sandbox e usuário sem privilégios. A API e o navegador devem permanecer ativos durante a execução.

A [revisão final](permission-checks.log) aprovou tipos, lint e 39 testes do Entregador e 27 da Central. Acrescentou uma oitava regressão da ativação: recusa inicial, permissão concedida nos ajustes e retomada por foco. Ela falhou antes da correção e passou depois; não foi tratada como reenvio garantido nem certificação física.

A fonte integrada incorpora a publicação paralela de marca/Admin `fe68f020da6944544d0b7194fe3c783f80dab343`. A montagem da Central conserva os arquivos dos apps não alterados a partir dessa publicação; os destinos independentes são apenas conferidos, sem nova publicação por esta tarefa.
