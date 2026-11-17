# Arquitetura do Chama

A mesma base versionada constrói Loja, Entregador, Admin, Central, Marca e API. As publicações têm artefatos próprios, identificados por `release.json`; as regras estão em [regras.md](../../regras.md).

## Responsabilidades

| Módulo | Responsabilidade | Dependências internas |
| --- | --- | --- |
| Apps web | Rotas, providers e composição de cada experiência | Packages conforme sua responsabilidade |
| API | Operações HTTP, SSE e envio opcional de push | Domain, mock e contratos de transport |
| UI | Primitivas, formulários e composições de apresentação | Assets e config |
| Data | React Query, consultas e invalidação | Domain |
| Domain | Contratos, validação e cálculos | Nenhum runtime React ou transporte |
| Transport | HTTP/SSE, erros, relógio e schemas de comunicação | Domain |
| Mock | Store e fixtures em memória | Domain |
| Demo | Cenários explícitos de revisão local | Domain, data e mock |
| Assets | Vetores, fontes, tokens e imagens com proveniência | Nenhum runtime |
| Config | Portas e configurações compartilhadas | Nenhum runtime |

`app` organiza bootstrap, rotas, providers e layout. `features` possui o comportamento de uma funcionalidade e uma entrada pública explícita. `shared` reúne reutilização local. Não há imports entre apps ou acesso aos módulos privados de outra feature. Componentes usam arquivos nomeados; `index.ts` define APIs públicas sem implementação.

## Dados e consistência

Cada app possui seu próprio QueryClient. O serviço HTTP implementa o contrato do domínio; componentes recebem dados e callbacks. A API é a fonte de verdade. SSE sinaliza mudanças e o cliente reconsulta snapshots ao conectar, reconectar e retomar o primeiro plano. Revisões por recurso evitam que uma resposta anterior substitua o estado mais recente. O relógio do serviço ajuda a manter os períodos e os tempos coerentes entre dispositivos.

Uma identidade de operação permite recuperar uma criação cuja resposta se perdeu, sem duplicar o contato. Confirmação de conversa é explícita e idempotente. Pausa e tempo de atenção pertencem à operação e são revalidados no servidor. O rascunho dos formulários pertence à interface; preferências de tabela não representam persistência dos contatos.

## Apresentação e reutilização

Cada frontend possui sua entrada Tailwind e fontes explícitas. Layout, responsividade e estados ficam no JSX. CVA descreve variantes reutilizáveis; tokens e estilos base têm responsabilidade própria. CSS manual permanece em exceções como fontes, máscaras, keyframes, SVG e integração de gestos/listas. A configuração de `cn` acompanha os tokens semânticos e preserva leading ao combinar `text-size-*`.

A [UI compartilhada](../../packages/ui/README.md) recebe consulta, estado e callbacks dos consumidores. Os [componentes adaptados da B-Boss](../../packages/ui/REUSE.md) são código portado com origem documentada, sem dependência operacional do projeto de referência. Assets e licenças continuam canônicos no package de assets.

## Publicação e limites

A [arquitetura HTTP e dos apps](public-demo.md) descreve os contratos. O [guia de publicação](public-portfolio.md) explica os artefatos estáticos e a API dedicada. A operação demonstrativa é compartilhada entre pessoas e dispositivos, sem autenticação de produção ou banco durável. Reinícios podem perder o estado em memória; um handoff explícito de atualização não equivale a persistência.

A API instalada não depende de uma worktree de desenvolvimento. Configuração de envio e demais valores privados ficam fora do Git. Previews antigos e pilotos são aposentados no fechamento; a validação utiliza instâncias próprias.

## Evolução e verificação

O [refinamento de arquitetura](code-quality-refinement.md) registra a revisão de 17/11/2026 e suas comparações. A [entrega final](../entrega-final/README.md) registra os checks da versão consolidada. Documentos anteriores permanecem como marcos datados, com evidências válidas para as revisões que examinaram.
