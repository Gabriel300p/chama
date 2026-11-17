# Integração da apresentação do design system · 17/11/2026

Gabriel esclareceu: “Ué pq parou? Já está atualizado no real?”. A entrega inclui integrar e publicar na Central real, não encerrar na prévia.

Base da produção e da main remota conferida: `9c3c2da59b9eed761dd9b3e8184fc21e0e1e6687`. Implementação da revisão 2 portada para a estrutura atual de `app/pages` e `shared/components`, preservando as alterações paralelas. Processo criativo permanece acessível em Marca; a ficha de engenharia da Central também permanece. Marca e Design system têm capítulos diretos; componentes antigos redirecionam para Fundamentos.

As referências e o retorno positivo de Gabriel estão no registro da revisão 2. Os relatórios daquela pasta descrevem a prévia anterior, não esta publicação. Radix Colors contribui com amostras por função; Radix Typography com a demonstração de tamanho, peso e ritmo. As capturas da referência de cor e da tipografia revisada foram inspecionadas novamente para a integração.

Typecheck, lint, 27 testes da Central e limites arquiteturais passaram. O restante da validação e a identidade publicada serão registrados após a conferência do artefato e do destino.

## Publicação conferida

Publicado em https://chama-central.vercel.app/foundations/colors, deployment `dpl_gEQwhJA6tNzppmRDkxQWsLFtQ5rb`, estado READY, ambiente production. A fonte do artefato é `68b4ce871be56a720ca4c835429facb9cb2d9e2d`, limpa no build; essa revisão também foi confirmada na main remota. `deployment.json`, `readback.json` e `browser.json` registram identidades e verificações.

Durante a integração foi detectada uma publicação concorrente, `6990edf85fc614f54b46a0f7d0314181a757f39e`, com o briefing de registro de retorno e contestação. A primeira promoção, `bd0ce0a`, ocorreu antes da conciliação desse conteúdo. A publicação final inclui ambas as frentes por merge, sem sobrescrever suas decisões. O capítulo B11 foi conferido no endereço público junto dos seis capítulos do design system, processo criativo e engenharia da Central. Os 491 assets anteriores preservados abrangem a base, o briefing e a primeira promoção, permitindo que páginas abertas terminem seus carregamentos.

Os 17 recursos e respostas conferidos no domínio público coincidem byte a byte com o artefato preparado. As entradas e recursos principais dos quatro apps incorporados foram comparados em 15 verificações, todos idênticos à produção anterior. Nenhum código de app, API ou package foi alterado por esta apresentação; o merge paralelo também é restrito à documentação da Central.

## Verificação e limites

Typecheck, lint e 27 testes passaram novamente após o merge. A revisão local cobriu seis capítulos × dois temas × duas larguras, sem erros de página, overflow, capturas de apps ou navegação horizontal dentro dos capítulos. As fontes carregaram. As demonstrações de movimento, preferência reduzida, troca de tema, grupos independentes e redirecionamentos foram exercitadas. A busca por “neutros” abriu `/foundations/colors#neutros`; o índice final contém 376 trechos, inclui B11 e não contém páginas do catálogo retirado.

O Axe de página inteira encontrou, nos 12 cenários desktop, `label-content-name-mismatch` no acionador de busca do cabeçalho, cujo código já existia e não foi alterado nesta tarefa. Nenhum outro achado foi retornado; os 12 cenários móveis não retornaram violações. Isso não é uma declaração de acessibilidade integral nem de benefício medido com usuários. O relatório completo permanece em `local-audits.json`.

No destino real, nove páginas e a tipografia móvel foram verificadas sem erro JavaScript ou overflow. As capturas `colors-desktop.png` e `typography-mobile.png` registram a apresentação publicada. A versão da referência visual revista foi mantida; o retorno “Beleza, melhorou” continua restrito a esta apresentação. Não foi contratado serviço ou acrescentada dependência permanente.
