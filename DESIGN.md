# Chama · direção aprovada para a revisão

Substitui a direção do piloto e a primeira composição escura Nx. Plano aprovado pelo usuário: interface clara, acolhedora, Manrope, texto grafite, ação coral; voz descontraída e movimento fluido.

## Tokens
Fundo #F7F8FA; superfície #FFFFFF; texto #20252B; secundário #596273; ação #F16B50 com texto #20252B; borda #E4E7EC; verde reservado à confirmação e vermelho a erros. Corpo 16px, secundário 14px, títulos 22–28px. Manrope local. Escala de espaço 4/8/12/16/24/32/48. Contenção por alinhamento e espaço, evitando caixas aninhadas.

## Primeira tela por público
Loja: cabeçalho com navegação simples, título Pedir retorno, formulário em superfície branca e lista secundária de até três pendências. Referência e mensagem visíveis; telefone resumido com Alterar.
Entregador: nome e contexto curtos, referência e mensagem como leitura principal, ligar e confirmar. A assinatura de movimento é a lista inferior contínua que acompanha o gesto e permanece visível.
Admin: navegação lateral clara, título/seleção de período, faixa de indicadores, gráfico de volume e distribuição por loja, atividade recente. Tabela em página própria.

## Movimento
Resposta de toque 120ms; mudanças de estado 180–220ms ease-out; painel Vaul 320ms com sua física, sem Framer Motion controlando o mesmo transform. Sem animações em cascata para toda página. Movimento reduzido remove deslocamentos.

## Critérios
Texto e placeholders ≥4.5:1; áreas de toque ≥44px; teclado e foco preservados; ações não cobertas pelo painel em 360×740 no cenário padrão. Mensagens longas continuam completas e roláveis.

## Origem
B-Boss: composição de componentes, shell, primitives e padrões de redução de movimento. Origens das skills em .agents/skills/sources.json. A interface Nx mantém uma identidade provisória; a direção de marca escolhida para continuar é B — Ritmo de bairro, com cor em aberto, documentada em brand/ritmo-de-bairro/README.md.
