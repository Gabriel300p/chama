# Apresentação do processo de construção

Rota `/apresentacao/processo`. O grupo Apresentação reúne Como construí o Chama e Preparação WeFit, cujo endereço `/preparacao-wefit` permanece igual. Ambas ficam fora da sequência editorial do caso de produto.

## Fontes examinadas

- Seis commits disponíveis nos objetos locais, resolvidos para SHA completo em `docs/presentation/story.json`. O primeiro é `ad15a2f0d55ffeabc7d2794fd6afb8da6b1e2f04`, anterior à implementação `b165af1441a2dd26c6b35d2972976c0d161cb29c`.
- Cinco arquivos daquele primeiro commit, recuperados por `git show`, preservados byte a byte em `docs/presentation/initial`. Hashes e blobs originais em `docs/presentation/sources.json`.
- PDF original do desafio, oito páginas, preservado como asset. Fonte pública já referenciada pelo projeto e hash constam no mesmo manifesto.
- Seis trechos conferidos como substrings de mensagens com role user nos registros locais do Codex. Referências de thread, linha e timestamp ficam na narrativa estruturada. Não foram exportadas sessões completas, raciocínios internos, credenciais ou correspondência privada.

A conversa original da conversão PDF/Markdown não foi localizada nas sessões examinadas. Sua intenção vem do relato atual de Gabriel, identificado na primeira etapa. Os arquivos versionados comprovam a organização anterior à implementação. Economia de tokens é objetivo declarado, sem comparação medida.

## Referência e direção

Foi inspecionada a captura da página de preparação já aprovada por Gabriel, `docs/evidence/wefit-preparacao/desktop.png`, SHA-256 `e784653edd70a9039679de684dba44b7f2549fce57b81071b70bb80bfbc2dc0f`. Contribuições observadas: tipografia editorial, largura de leitura, índice lateral e uso de espaço. A nova página usa DocPage, tokens existentes, cards para os dois materiais iniciais, linha do tempo e disclosures nativos.

Feedback explícito que motivou a evolução: “Perfeito, crie uma sessão na sidebar de apresentação, vamos evoluir nessa.” Escopo da aprovação: página de preparação e evolução da apresentação do Chama. Não foi inferida uma preferência global.

## Verificação

Typecheck, lint e os 33 testes de docs passaram. O novo cenário de navegação verifica o grupo Apresentação, a preservação da URL de preparação e a exclusão dessas páginas da leitura sequencial. As fronteiras arquiteturais passaram em 629 arquivos. O build passou e mantém o aviso já existente de chunk acima de 500 kB.

O navegador confere downloads do PDF e dos cinco Markdown por SHA-256, leitura dos documentos e disclosures por teclado, seis trechos e links dos commits, sidebar, busca, overflow e Axe A/AA em 1440/390/320 px, nos dois temas. Relatório e capturas selecionadas acompanham este registro. Artefatos completos e recibos de publicação ficam em `output/chama-apresentacao`, ignorado pelo Git.

Os materiais foram implementados para apoiar a apresentação. Não houve teste com a banca nem comprovação de benefício no processo seletivo. A publicação atualiza somente a Central, com os apps incorporados preservados por hash, sem mutações no estado da API pública.
