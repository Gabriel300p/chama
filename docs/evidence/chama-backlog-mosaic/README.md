# Backlog v2 · mosaico editorial

## Direção escolhida

Gabriel rejeitou a primeira visualização textual do backlog, escolheu apresentar a visão futura com conceitos de interface e confirmou manter a galeria dentro da Central, fichas em modal central e demais itens em grupos secundários. Como usa terminal SSH, comparou as propostas por uma URL HTTPS separada. Feedback explícito: “Gostei do mosaico”. Escolha posterior: “Conceitos visuais com movimento sutil: pequenos efeitos de destaque, sem simular um fluxo completo”. Escopo: backlog do Chama; não é preferência global.

Referência escolhida: [selected-reference.png](selected-reference.png), SHA-256 `0d4af9e0bf9b9d67caeaac5607afe755240b20c4775cc5354f8500c9f39325d0`. É o estudo Mosaico editorial da comparação, fonte `c5d9d344268a02152cc1bb8eeda8d55dbc3db349`, deployment `dpl_AF8s3oc3PWr1NBiB2kQ6tUm45ADP`. Imagem inspecionada; contribui com assimetria, miniinterfaces e texto curto, superfícies sem contornos e hierarquia entre abertura/galeria/detalhes. A imagem não comprova movimento.

Referências de mercado do brainstorm: Motion+ para conceito demonstrado antes da explicação; SafeStep para tela com explicação curta; Kizupi para blocos de benefícios. O feedback e a direção atual estão também em `docs/design/README.md`. Nenhum novo visual pago, biblioteca ou serviço foi adicionado.

## Implementação

Base isolada `d9901258d54ac4efaf79283c16420dad87cac325`, revisão pública atual ao iniciar, preservando a galeria de movimento da marca e seus assets. A página reutiliza o shell da Central e os tokens claro/escuro. Chat ocupa duas colunas no desktop; os cinco conceitos se reorganizam em duas e uma coluna conforme o espaço. O destaque editorial não é prioridade de construção.

`backlog-highlights.ts` contém apenas a apresentação dos cinco conceitos; `backlog.ts` continua como fonte única das 15 fichas completas. Miniinterfaces são decorativas e não expõem controles falsos acessíveis. Hover/foco deslocam levemente a composição; não há ciclo automático nem simulação de mensagens ou confirmação. As classes de movimento são condicionadas a `prefers-reduced-motion: no-preference`; a preferência alterada com a página aberta é respeitada pelo CSS.

A ficha usa o Modal/Radix existente. A âncora do item abre o mesmo detalhe, incluindo URLs antigas; Escape/Fechar restauram foco e a posição de leitura. Hash de grupo permanece uma navegação para o grupo. Os grupos secundários usam expansão nativa, com outras oportunidades inicialmente abertas. IDs e conteúdo de domínio preservados. Sem efeitos React ou estado duplicado para sincronizar a seleção: ela deriva da URL.

Revisão com `vercel:react-best-practices`: componentes separados, dados estáticos fora do render, módulo de página já carregado por rota, sem fetch ou novos efeitos e sem alteração de contratos operacionais. A exceção de superfícies fixas na miniatura Claro/Escuro é intencional para representar ambos simultaneamente.

## Verificação e publicação

Resultados serão registrados após conclusão das checagens e leitura do domínio. Build e publicação seguem o processo existente. O [preparador do artefato](build-public.mjs) confere a revisão-base pública, gera somente docs com links públicos, mantém assets anteriores e compara recursivamente os hashes de todos os arquivos dos apps. Não reinicia a API ou altera frentes independentes. Nenhum checkout concorrente foi editado.

Infraestrutura existente, sem contratação; build e hospedagem continuam sujeitos às cotas da VPS/Vercel. Verificações técnicas e inspeção visual não demonstram benefício de usabilidade ou pesquisa com usuários.

### Resultado local

Tipos, lint e build de docs passaram; fronteiras passaram em 381 arquivos. O aviso anterior de bundle principal acima de 500 kB permanece. [Auditorias de layout](layout-audits.json): 16 auditorias sem violações nos dois temas, larguras 320/390/768/1024/1440 e modais em 320/390/1440. Essa execução encontrou depois um salto de rolagem no fechamento de ficha; o problema foi corrigido com navegação que preserva rolagem.

[Interação após os ajustes](interaction.json): 15 fichas acessíveis, oito campos preservados em cada uma, âncoras de itens e grupos, origem, histórico do navegador, Escape, foco e rolagem restaurados. Auditoria adicional com todos os grupos expandidos sem violações. Hover/foco sutis verificados em execução; alterar redução de movimento na página aberta desativa deslocamento, rotação e transição. A primeira implementação permitia deslocamento por especificidade do hover; as classes foram condicionadas à preferência de movimento para corrigir isso.

Capturas desktop escura, celular claro e ficha modal foram inspecionadas. A implementação conserva a composição escolhida, com texto e controles em tamanhos legíveis, e reorganiza o mosaico em telas menores. As verificações usaram Chrome com sandbox sob usuário sem privilégios. Não houve pesquisa com usuários.
