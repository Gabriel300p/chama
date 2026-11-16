# Refinamento da C · revisão 02 · contorno arredondado

**Escopo atual:** comparar a C v1 com uma variação menor, com o contorno mais inteiro e arredondado da primeira C e abertura na base. O kit v1 e os apps permanecem intactos. Esta rodada ainda não substitui a identidade distribuída.

## Feedback mais recente · 16/11/2026

Gabriel: “Beleza, está melhor, mas tire esse movimento. Deixae ela completa e mais redondo igual a primeira, mas com a parte de baixo vazada igual você fez. Está ficando bom.”

A revisão 02 recupera a ponta vertical, as curvas superiores e as laterais arredondadas da C original. A parte inferior continua aberta. A camada laranja-luz também retoma o desenho da C original, recortada pela nova silhueta para manter a transparência da base. O tamanho menor, o letreiro e a paleta permanecem os mesmos da revisão anterior.

A ponta inclinada e o efeito de giro da revisão 01 foram substituídos por este direcionamento. A contribuição vigente da referência Hotjar limita-se ao respiro inferior. A revisão 01 e sua primeira publicação são recuperáveis pelo commit `08f31d1` e pelo histórico nativo do Site. As imagens desta pasta mostram a revisão atual.

## Feedback e direção confirmados

Gabriel: “Ele está muito pesado e sólido, precisamos dar mais levesa. Principalmente quando está em negativo. Está muito grande. Ele está parecndo muito com uma coxinha kkkk Queria ver uma variação de como você pode melhorar.”

Na revisão 01, o usuário preferiu uma silhueta preenchida mais fina, orientada por [Hotjar Flame](https://dribbble.com/shots/4596931-Hotjar-Flame), e confirmou **“Sim, contorno e respiro”** para a abertura na base. O feedback acima passa a prevalecer sobre a inclinação e o movimento. Mantêm-se letreiro e paleta da C. O plano aprovado pede uma variação, comparação acessível por link e escolha visual antes de atualizar o kit.

## Referências e construção

As aplicações da C e sua versão negativa foram inspecionadas. A silhueta anterior tem 199,08 unidades de altura na assinatura; o letreiro tem 141,74 unidades visíveis. A recoloração das duas massas anteriores para branco eliminava a separação de cor.

A imagem da chama do Hotjar foi efetivamente aberta a partir de um resultado do próprio Dribbble. Contribui com ponta inclinada, curvas assimétricas e respiro conectado à base. O acesso direto ao shot retornou corpo vazio; não foi comprovado de forma independente o vínculo entre aquele arquivo de mídia e o shot específico. URL observado e limite constam em `manifest.json`. Nenhuma animação ou qualidade de interação foi inferida de um quadro estático. Não se redistribui a imagem.

O novo contorno é um caminho vetorial desenhado para o estudo, sem extração ou traçado dos pixels do Hotjar. A abertura pertence ao próprio contorno; não é uma forma pintada com a cor do fundo. A camada laranja-luz é recortada pela silhueta, para não fechar a abertura. Versões de uma cor contêm somente a silhueta.

Na assinatura, a altura da chama passa a **110% da altura visível do letreiro**: 155,91 unidades, uma redução de **21,69%** frente à C v1. Isso implementa a proporção definida no plano; os “cerca de 25%” eram uma estimativa anterior à medição dos limites visíveis. O intervalo até a primeira letra equivale a ¼ da altura do letreiro. O desenho e o tamanho das letras são idênticos aos da C v1.

Os símbolos isolados usam a mesma caixa de 256 unidades para avaliar o contorno; a redução percentual refere-se ao símbolo junto ao nome. Paleta, fontes e monogramas do letreiro não foram alterados.

## Entrega e verificação

- `index.html`: cor sobre creme; branco sobre teal e navy; contornos isolados; amostras 16/24/32/48 px e assinatura a 120 px.
- `assets/`: versões atuais copiadas sem alteração e vetores da variação colorida, reversa, branca, preta e teal.
- `manifest.json`: medidas calculadas, identidade do original, referência e estado pendente de escolha.
- `verification-browser.json` e `verification-geometry.json`: resultados de navegador, acessibilidade, transparência, abertura e integridade do letreiro.
- `publicacao.json`: vínculo com a publicação privada no Site já utilizado pelo projeto.

As telas desktop e mobile, a assinatura colorida e a comparação negativa foram abertas para inspeção. As amostras pequenas também são conferidas para distinguir um recorte transparente de uma área simplesmente pintada de branco. Essas verificações não constituem preferência do usuário ou teste com pessoas.

## Continuidade

A próxima decisão é escolher entre manter a C v1 ou adotar/refinar esta variação. Só após essa escolha serão atualizados todos os arquivos e regras do kit. Não há escolha automática nem instalação da marca nos apps.

Feedback restrito ao símbolo do projeto Chama. O registro canônico de Pandora não foi atualizado nesta rodada; eventual captura deve reutilizar este feedback e a referência pelo fluxo existente, sem inferir uma preferência global.

## Reprodução

Na raiz do repositório, com a área de trabalho Python já utilizada pela marca e Playwright instalado:

```sh
brand/.work/revisao-06/.venv/bin/python brand/refino-c/tools/build.py
node brand/refino-c/tools/verify.mjs
brand/.work/revisao-06/.venv/bin/python brand/refino-c/tools/verify_geometry.py
```
