# [Produto] — arquitetura e ficha técnica

## Identificação e escopo

Produto: [nome]. Responsável: [pessoa/equipe]. Ambiente: [demonstração/produção]. Estado: [implementado/em validação/proposto/histórico]. Revisão da ficha: [versão]. Conferido em: [data UTC].

Liste separadamente as revisões e os destinos dos frontends, API e infraestrutura. Uma revisão documental não identifica automaticamente todos os componentes publicados. Informe como cada vínculo foi verificado.

## O essencial

Explique a finalidade, os públicos, a entrada e o resultado esperado em um parágrafo. Delimite o que está em funcionamento e o que ainda é proposta.

## Arquitetura e responsabilidades

Apresente um mapa atual dos componentes, limites de responsabilidade, dependências e onde cada parte executa. Identifique sistemas externos e fronteiras de confiança.

## Fluxo de uma operação

Descreva uma operação completa: ação → validação → contrato → transporte → regra → estado → resposta → atualização da interface. Explique quem é a fonte de verdade.

## Contratos e dados

Liste operações, entradas, saídas, estados e erros relevantes. Explique identidade, validação, repetição, concorrência e efeito das operações de reinício, quando existirem. Inclua exemplos fictícios.

## Ciclo de vida e recuperação

Documente início/fim da sessão, persistência, cache, reconexão e falhas. Diga o que acontece se uma resposta se perder e o que uma atualização ou reinício do processo altera.

## Tecnologias e IA

Vincule as fichas de tecnologias e de IA. Não confunda ferramentas de desenvolvimento com funcionalidades disponíveis no produto.

## Parecer e evidências

| Critério | Resultado observado | Revisão/ambiente | Método e evidência | Limitação |
| --- | --- | --- | --- | --- |
| [Regra/comportamento] | [conforme/falha/não verificado] | [identidade exata] | [fonte verificável] | [o que não se conclui] |

Separe defeitos reproduzíveis, divergências documentais e limites intencionais. Checks aprovados não demonstram ausência de erros, pesquisa com usuários ou benefício operacional.

## Manutenção

Atualize a ficha quando mudar contrato, tecnologia, deploy ou comportamento. Preserve versões anteriores como históricas. Reconfira o destino publicado e registre data, revisão e evidência; informação ausente deve aparecer como “não registrado” ou “não verificado”.
