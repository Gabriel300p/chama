# Revisão independente · submissão v0.3

Segue uma revisão focada apenas em consistência de negócio, rastreabilidade e lacunas materiais desta submissão v0.3.

## Achados

### 1) **Médio — divergência de versão em diagrama**
- **Arquivo/diagrama:** `DIAGRAMA: f03-apoio`
- **Motivo:** O conjunto documental se apresenta como **Entrega 02 · v0.3**, mas o rodapé do diagrama mostra **“v0.2 · especificação da experiência”**. Isso enfraquece a rastreabilidade da revisão vigente, especialmente porque apoio/ciência é um ponto sensível que já mudou entre versões.
- **Recomendação:** Atualizar o rodapé do diagrama para v0.3 ou marcar explicitamente que a imagem é um export antigo ainda válido na revisão atual, com vínculo claro para a decisão/versão correspondente.

### 2) **Médio — regra de validação de mensagem aparece só no contrato de componente**
- **Arquivo/diagrama:** `09-design-system.md` / catálogo de componente `Textarea`
- **Motivo:** O contrato do `Textarea` introduz **“Mensagem 5–500 caracteres”**, mas esse limite não aparece no documento de produto, nos fluxos, nem na matriz de aceite. Como isso afeta validação do formulário e possibilidade de envio, trata-se de regra funcional relevante sem rastreabilidade suficiente.
- **Recomendação:** Levar esse limite para um artefato funcional de nível superior (produto/fluxo/matriz) ou remover o número fechado do contrato até que a regra seja decidida e rastreada.

### 3) **Médio — critério de duplicidade por referência não está totalmente fechado**
- **Arquivo/diagrama:** `06-fluxos.md` F01 / `DIAGRAMA: f01-solicitar`
- **Motivo:** A regra atual diz: **“Se existir a mesma referência pendente na mesma loja, oferecer consultar ou enviar novamente”**. Porém não fica explicitado se a comparação considera apenas referência exata, normalização básica (espaços, caixa), ou referência “0”/vazia equivalente. Como a referência é livre (RN01), essa ambiguidade impacta diretamente o alerta de repetição e a consistência do mock.
- **Recomendação:** Especificar no fluxo/contrato a regra mínima de comparação da referência para repetição consciente, mesmo que seja simples (ex.: comparação literal após trim), para evitar comportamentos divergentes entre produto e implementação.

### 4) **Baixo — nomenclatura de tela/fluxo de entrada não está estável**
- **Arquivo/diagrama:** `11-matrizes.md`
- **Motivo:** Em E01, os fluxos listados são **“Entrada / F08”**, mas no restante da documentação os fluxos são nomeados como **F01–F08**, e a entrada/troca de participante aparece mais claramente como conjunto de experiência **X01** em `10-experiencias.md`. Não impede entendimento do negócio, mas reduz a rastreabilidade entre matriz, fluxos e inventário.
- **Recomendação:** Padronizar a referência: ou transformar “Entrada” em um ID de fluxo explícito, ou referenciar somente `X01`/artefato equivalente de forma consistente.

## Pendências declaradas que **não** tratei como erro
- Sincronização parcial Paper/Notion por limite de cota.
- Telas adiadas por orientação de Gabriel.
- Logo em frente paralela.
- Evidências/PDF ainda em produção.
- Verificações futuras de comportamento, acessibilidade e dispositivo real.

No geral, a base está consistente com o escopo confirmado e diferencia bem proposta documental de implementação futura. Fico pronto para uma próxima rodada de revisão humana de produto, **sem aprovação final nesta etapa**.
