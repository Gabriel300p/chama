# Central do Produto · marca

> Registro de etapa histórica. Decisões, comandos e verificações abaixo correspondem à revisão indicada; consulte a [entrega consolidada](../entrega-final/README.md) para o estado atual.

O guia da marca reúne seis capítulos: visão geral, identidade visual, expressão, aplicações, arquivos e evolução. O índice de cada capítulo fica ao lado dos exemplos no desktop e acima do conteúdo no celular. A galeria de movimento continua em `/brand/movimento`, acessível por Expressão. A landing visual é independente.

A direção escolhida por Gabriel combina a consulta por temas e recursos do IBM Design Language com exemplos amplos e orientações curtas do Dropbox Brand Guidelines. Assinatura, paleta, famílias tipográficas e aplicações aprovadas foram preservadas. A evolução apresenta quatro decisões visuais, incluindo antes/depois do refinamento; os estudos completos ficam no Git.

O kit **2.1.2** reúne digital e impressão. Originais pertencem a `@chama/assets`; o gerador escreve derivados em `output/brand-kit` e o ZIP revisado em `docs/brand/releases`. Os builds apenas extraem esse pacote em staging ignorado. As antigas rotas de logo, cores, tipografia e grafismos redirecionam às novas seções; os downloads antigos são aliases gerados da revisão atual.

Os temas de interface e seus componentes mantêm o contrato existente: `@chama/ui/brand-theme.css`, ativação explícita com `data-chama-theme="light" | "dark"`, fontes locais e portais cobertos quando o atributo fica no documento. Fundamentos mantém a consulta e exportação dos tokens efetivos. Essa reorganização não muda regras de produto, contratos de API ou a configuração dos apps operacionais.

[Guia de manutenção e pacote](../brand/README.md) · [decisões visuais e referências](../brand/EVOLUCAO.md) · [validação e publicação](../brand/VERIFICACAO.md).
