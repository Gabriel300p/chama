# Chama · revisão do padrão de diagramas

**Marco 01 · v0.4 · para avaliação de Gabriel · 15/11/2026.**

Esta revisão contém dois exemplos: a visão geral do serviço e o F01 detalhado em três páginas. A expansão dos demais fluxos depende da avaliação deste padrão. As regras de produto continuam na especificação v0.3; a revisão v0.4 é dos diagramas e da forma de apresentação.

[Abrir o marco no Notion](https://app.notion.com/p/419e735a39f68188bd05d495f783f47e), com páginas separadas para [visão do serviço](https://app.notion.com/p/419e735a39f6811ab3a7cb282c8ef4a7), [F01](https://app.notion.com/p/419e735a39f68190af10eef06cf8aa5f), [padrão e referências](https://app.notion.com/p/419e735a39f68194aadbd4c99a74da50) e [cenários](https://app.notion.com/p/419e735a39f681dfa846df72b124902f).

## Abrir e apresentar

- [Apresentação portátil](apresentacao.html): navegação entre páginas, ampliação e acesso ao editor. Funciona sem servidor; a edição online requer conexão.
- [Caderno PDF](chama-marco-01.pdf): as quatro páginas dos diagramas, em formato vetorial.
- [PDF do F01](f01-solicitar-contato.pdf): as três páginas do fluxo, para consulta separada.
- [Original completo](originais/chama-marco-01.drawio): quatro páginas editáveis no draw.io / diagrams.net.
- **Pacote para entrega** (download no Notion e no índice da entrega): originais, imagens, PDFs, apresentação e este guia. As evidências técnicas e os geradores ficam fora do pacote de cliente.
- [Padrão e referências](padrao-e-referencias.md): convenções, origem das referências e critérios da revisão.
- [Cenários de revisão](cenarios-de-revisao.md): percursos de negócio e limites da verificação.

No draw.io: abrir `https://app.diagrams.net/`, escolher **Dispositivo → Abrir diagrama existente** e selecionar o `.drawio`. As abas inferiores separam as páginas. As tarefas são elementos nativos: texto, posição e conectores podem ser alterados. Os SVGs também carregam o XML editável; PNGs e PDFs são cópias de leitura.

## Percurso da apresentação

| Ordem | Página | Pergunta que responde |
| --- | --- | --- |
| 1 | V00 · Visão do serviço | Quem solicita, retorna, acompanha e confirma? |
| 2 | F01.1 · Percurso principal | Como a loja chega a um registro confirmado? |
| 3 | F01.2 · Validação e duplicidade | O que bloqueia o envio e quem decide reenviar? |
| 4 | F01.3 · Resultado e recuperação | O que acontece com sucesso, falha, pausa ou resposta incerta? |

## O que mudou em relação à v0.3

Responsabilidades agora são raias. Decisões têm forma e saídas identificadas. Regras e observações ficam fora do percurso. O F01 foi dividido para evitar um único quadro com retornos longos. A visão geral mostra a confirmação de conversa independente de ciência do Admin; o F03 antigo não deve ser usado como interpretação dessa dependência.

O padrão editorial usa cores funcionais discretas e Arial para portabilidade. Isso não aprova a identidade da marca nem substitui o design system. Não foram criadas telas, modificados componentes do aplicativo ou alterados os arquivos da exploração paralela de logo.

## Continuidade acordada

Depois da avaliação dos dois exemplos: jornadas/blueprint, F00 e F02–F08, estados e arquitetura em páginas próprias. Matrizes permanecem tabelas consultáveis no Notion. A entrega será guiada, com consulta e comentários posteriores; não exige edição conjunta do cliente durante a reunião.

## Manutenção

Os `.drawio` são os originais da entrega. Após edição manual no editor, exportar novamente as versões de leitura e atualizar a versão no Notion. Não executar o gerador por cima de alterações manuais: ele reconstrói a primeira autoria a partir do código de geração.

`gerar_diagramas.py` e `exportar_diagramas.cjs` permitem reproduzir esta revisão inicial. O segundo usa Playwright já disponível no projeto e o editor draw.io; não instala dependências ou modifica sua configuração. `verificacao-editor.json` registra o resultado real da abertura/exportação e `verificacao-documental.json` reúne as verificações locais.

Os diagramas são especificações do comportamento esperado. Não são evidência de implementação ou teste funcional do Chama.
