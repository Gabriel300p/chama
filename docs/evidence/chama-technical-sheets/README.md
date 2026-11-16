# Fichas técnicas do Chama — evidências

Pedido e escolhas de Gabriel: leitura para produto e engenharia; avaliar somente a demonstração atual; três páginas conectadas; template reutilizável aplicado ao Chama; IA na construção e no produto; incluir correções de falhas comprovadas; manter a linguagem visual; publicar na Central pública. Plano aprovado antes da implementação.

## Fontes e isolamento

Implementação isolada em feat/chama-technical-sheets, a partir de e9a39f6. A Central foi atualizada por outra frente durante o trabalho: a revisão pública a150b37 foi incorporada, preservando sua navegação em quatro grupos e seus redirects. Os capítulos recentes de evolução e engenharia do Entregador também foram preservados. Nenhuma alteração pendente de Loja/Admin ou do checkout principal foi incorporada à publicação.

O [registro de proveniência](../../engineering/sources.json) identifica os releases observados e a fonte da API. O inventário usa objetos Git locais nas revisões completas, e não infere versões a partir do node_modules compartilhado. As dependências externas foram reutilizadas; os links de workspace da cópia isolada apontam para suas próprias fontes.

## Direção visual aplicada

Referências já inspecionadas no planejamento: live-fundamentos-mobile.png, para hierarquia editorial, seções e leitura em celular; live-apresentacao-construcao.png, para organizar participação de IA, decisão humana e resultado. A Central recém-publicada a150b37 forneceu shell, navegação e aberturas em camadas. Essas referências pertencem ao Chama. A escolha expressa foi manter a linguagem atual; não se inferiu preferência global ou nova direção de marca.

Os componentes novos usam tokens e classes Tailwind no JSX. O mapa de execução é HTML semântico, com responsabilidades expansíveis. O arquivo histórico só carrega quando solicitado ou quando um link existente seleciona A01–A03. Sem nova biblioteca, geração de imagem ou serviço pago.

## Parecer e checks

O [parecer técnico](../../engineering/review.md) distingue divergências documentais, comportamentos aprovados nos testes e limites intencionais. Foram executados 60 testes dos seis módulos da fonte pública e seus alvos de tipos/lint, sem cache. Não houve falha que exigisse alterar o backend. A API ativa não foi reiniciada e não houve reset da operação pública.

Na primeira rodada, os checks das páginas detectaram ajustes de semântica/foco de tabelas; foram corrigidos antes da validação final. Typecheck, lint, build e inventário de 23 tecnologias passaram. O check de fronteiras conferiu 424 arquivos da árvore integrada nesta revisão.

O runner tools/quality/technical-sheets-browser.mjs verifica as três páginas, fontes/templates/proveniência para download, versões visíveis, navegação/foco, hashes históricos, redirects e capítulos preservados. A primeira rodada passou nos dois temas e em 320/390/1440 px, com seis auditorias Axe sem violações. Capturas de desktop/celular foram inspecionadas; as tabelas mantêm rolagem horizontal própria. O relatório inicial é preservado separadamente dos resultados finais e do destino público.

## Publicação

O artefato parte da Central pública observada e recebe somente a documentação nova. Apps compatíveis e kit de marca são comparados por hash; as frentes independentes e a API permanecem com suas publicações. Destino: https://chama-portfolio.vercel.app. Recibo, revisão, comparação de arquivos e readback do destino serão registrados ao concluir a publicação.

Não há nova contratação ou serviço. Há consumo adicional do build/hosting existentes; não foi medida economia de tempo ou impacto operacional. Push físico permanece com as pendências descritas no parecer.
