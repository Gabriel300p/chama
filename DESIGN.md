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
B-Boss: composição de componentes, shell, primitives e padrões de redução de movimento. Origens das skills em .agents/skills/sources.json. Os tokens e a tipografia acima descrevem a interface Nx atual, que mantém sua identidade provisória. A marca final escolhida é C — Assinatura, documentada em brand/final/README.md. Esta revisão entrega somente o kit; sua implementação nos apps será uma etapa separada.

## Marca final · direção C

Gabriel escolheu a proposta C da rodada 06 com “Gostei da C.”. A assinatura é “chama” em caixa baixa, com chama orgânica vertical e dois “a” desenhados para o letreiro. Usar os vetores de brand/final/logos/svg, sem reconstruir o logo digitando a fonte.

Paleta: laranja #EA580C principal, teal #134E4A de apoio, sálvia #A7C4B5, creme #FEF3C7, slate #334155 e navy #0F172A. Laranja-luz #F5A261 somente na camada da chama. Cores chapadas, sem degradê. Para futura aplicação: Bricolage Grotesque 650–680 / opsz 24 nos títulos e Manrope nos textos de leitura; os “a” do logo não alteram a fonte distribuída.

Proteção externa: ¼ da altura visível da chama. Mínimos de largura: símbolo uma cor 16 px, símbolo colorido 32 px, horizontal 120 px, vertical 100 px. Guia, versões, contraste, impressão e referências estão em brand/final. A escolha não determina migração automática dos apps nem substitui as cores semânticas de estados.
