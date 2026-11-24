# Preparação para a entrevista WeFit

Página `/preparacao-wefit`, acessível em Produto e na pesquisa da Central, fora da sequência de leitura do case. Reúne interpretação do briefing e da vaga, proposta de ensaio para uma hora, demo, P01–P04, perguntas de defesa, histórias reais, perguntas à empresa e checklist de 24–26/11/2026.

## Pesquisa e limites

O PDF original orienta apresentação como para cliente, uso do protótipo pelos entrevistadores por até 15 minutos e discussão das regras e pendências. A vaga pública descreve a combinação de produto, UX, tecnologia, IA e comunicação. O método STAR do MIT orienta a estrutura dos exemplos. As fontes estão vinculadas na própria página, com distinção entre instrução original, convite informado por Gabriel e proposta de treino.

A agenda específica da última etapa permanece desconhecida. A página não atribui cargos ou perguntas aos participantes. Não publica dados de acesso à reunião nem correspondência privada. Cronologia, uso de IA e métricas são tratados com os limites documentados no Chama. A experiência profissional de colaboração precisa ser preenchida por Gabriel, sem história inventada.

## Direção visual e implementação

Referência inspecionada em pixels, específica da Central Chama: `docs/evidence/chama-home-navigation/light-1440.png`, SHA-256 `cce420457f6ab242d4ff572b986e009adaa1e8a6a4d8c01b78fa686fefa52c41`. Contribuições observadas: tipografia editorial, áreas neutras, navegação lateral e separação por espaço. Reutiliza a direção existente de `docs/design/README.md`, DocPage, índice responsivo e tokens dos dois temas. Não houve nova preferência visual atribuída a Gabriel.

As perguntas usam details/summary por teclado. Checklist e notas usam armazenamento local versionado, validado por Zod, sem backend ou inferência de IA. A tela explica que as notas não sincronizam entre dispositivos. Falha ao salvar preserva o texto na tela e orienta copiá-lo. O renderer de texto agora reconhece links internos iniciados por uma barra, além dos links HTTPS e de artefatos já suportados.

## Verificação

Typecheck, lint, build e os 32 testes existentes de docs passaram. As fronteiras arquiteturais passaram. O build mantém o aviso já existente de chunk acima de 500 kB.

A verificação de navegador usa o build local, Chrome com sandbox e usuário sem privilégios. Confere persistência após reload, recuperação de dados inválidos, falha explícita de armazenamento, accordion por teclado, busca e navegação por links do conteúdo. Matrizes em 1440, 390 e 320 px, nos dois temas, verificam overflow e Axe WCAG A/AA. Capturas selecionadas e relatório acompanham este registro.

Artefatos completos de QA e de publicação ficam em `output/wefit-preparacao`, ignorado pelo Git. A publicação atualiza somente a Central, preservando por hash os apps incorporados. Não altera a API nem os registros da operação pública.

Checks e inspeção visual não demonstram benefício no processo seletivo ou pesquisa com usuários. Não foi adicionado serviço pago, dependência ou chamada de inferência ao produto.
