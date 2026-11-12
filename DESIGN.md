# Direção visual — Chama

Produto operacional acolhedor: superfícies claras, navegação verde escura, texto verde profundo e laranja para a ação principal. Indicadores representam exclusivamente registros reais da sessão. Sem gráficos decorativos ou dependências de imagens/fontes externas.

## Referências inspecionadas

- **Nexus**, [referência](https://dribbble.com/shots/23038744-Nexus-Saas-Marketing-Dashboard): navegação lateral subordinada ao conteúdo, superfícies brancas sobre fundo suave, hierarquia de título → resumo → lista. Imagem `nexus-saas-marketing.png` inspecionada; síntese de Pandora em `wiki/design/nexus-app-shell-dashboard.md`, commit `b02e3cc732ea43f06848dff5f2bada0c87dd2d3b`, blob `c80951f76346495be17a909dbf0b53a573f14a86`.
- **B-Boss**, `apps/admin/DESIGN.md`, commit `c88dee28c0b56e6f3fb91a08c1dbac6319ac37f6`: disciplina de componentes, contenção de superfícies, cor concentrada em ações e estados. Capturas locais `management-success-fixed.png` e `client-pass.png` inspecionadas: confirmação explícita com verbo claro e ação primária inequívoca. Aproveitamos esses princípios; marca e recursos privados do B-Boss não foram copiados.

A direção foi escolhida nesta implementação sob o pedido de autonomia do candidato. As referências não representam aprovação prévia por Gabriel. A inspeção estática não comprova interação, validada separadamente no navegador.

## Tokens

| Papel | Valor |
| --- | --- |
| Fundo | `#f7f8f5` |
| Superfície | `#ffffff` |
| Navegação | `#163c34` |
| Texto | `#203c35` |
| Ação principal | `#bc442b`, texto branco |
| Orientação | `#eaf0e2` |
| Borda | `#e3e7df` |
| Fonte | Inter Variable local; Georgia em itálico nos títulos de página |

Sidebar de 232px em desktop; cabeçalho com troca explícita de perfil. Conteúdo em largura controlada. Formulário e orientação em duas colunas; uma coluna em tablet/celular. Admin usa tabela em desktop e linhas de contato no celular. Entregador usa cartões porque cada item é um chamado com ação própria.

`Button` e `Dialog` do template são reutilizados. Estados vazios explicam o próximo passo; sucesso aparece após o serviço criar o registro. Atendimento e reinício usam diálogo com cancelamento. Foco visível, labels, navegação por teclado, movimento reduzido e campos de 16px no celular integram a revisão.
