# Revisão independente — submissão intermediária

Modelo retornado: `gpt-5.4-2026-03-05`. Escopo: textos e tokens antes dos ajustes finais; sem acesso às pranchas ou ao app. A ausência do relatório mencionada pelo revisor corresponde àquele momento. Encaminhamento dos achados no relatório da entrega.

---

Segue a revisão independente do pacote textual e dos tokens fornecidos, sem presumir inspeção de Figma, app ou entrevistas.

## Achados

### 1) Alto — evidências citadas como base de verificação não estão no pacote enviado
- **Arquivo/trecho:** `README.md` (“verificação da entrega em 10-revisao-entrega.md”), `05-guia-marca.md` (“contrastes documentados na revisão”), `08-ia-sintese.md`, `09-ia-diario.md`
- **Justificativa:** Parte relevante da sustentação do pacote depende de um arquivo de revisão que não foi incluído aqui. Isso afeta especialmente alegações sobre contraste, resultado de revisão independente e situação real das verificações. Como a entrega é de fundamentos, essa ausência não invalida a definição de produto, mas enfraquece a rastreabilidade e cria risco de parecer que há evidência já consolidada quando ela não está disponível no material revisado.
- **Recomendação:** Incluir o arquivo citado no pacote de revisão ou remover/rebaixar afirmações que dependem dele para “previsto”/“a produzir”. Onde houver referência a contraste e revisão independente, explicitar que a evidência ainda não acompanha esta submissão.

### 2) Alto — compromisso de HTTPS/deploy aparece como compromisso da versão, embora o próprio pacote o trate como estudo posterior
- **Arquivo/trecho:** `02-escopo-aceite.md` → “Apps acessíveis separadamente por HTTPS” / `README.md` → “Estudo posterior: viabilidade de deploy...”
- **Justificativa:** Há tensão entre o que é chamado de “compromisso adicional acordado” e o que o README posiciona como estudo posterior. Mesmo com a observação de que publicação não integra a entrega atual, a redação atual pode gerar leitura de que acessibilidade por HTTPS já compõe o escopo comprometido desta evolução. Isso aumenta escopo e confunde o que é exigível em M1 versus o que ficou adiado.
- **Recomendação:** Reclassificar esse item como **premissa para implementação futura** ou **critério de etapa posterior**, em vez de compromisso da versão atual. Se quiser manter, atrelar explicitamente a M3/M4, não a esta entrega de definição.

### 3) Alto — regra operacional de apoio ainda está aberta, mas já influencia histórico e comportamento sem critério de aceite correspondente
- **Arquivo/trecho:** `03-jornadas-fluxos.md` (“uma solicitação mantém um único pedido de apoio ativo... deve ser revisada... Q02”), `04-decisoes-backlog.md` Q02, `02-escopo-aceite.md` E08
- **Justificativa:** O pacote já propõe comportamento material para apoio (pedido único ativo, não duplicar eventos, encerrar destaque após conversa), mas a própria documentação o marca como questão aberta. E08 valida o fluxo macro de apoio, porém não cobre esse ponto fino que altera histórico, contagem de eventos e idempotência. Isso abre espaço para implementações divergentes sem falhar formalmente no aceite.
- **Recomendação:** Ou fechar essa regra agora, ou retirar a regra específica do fluxo e mantê-la apenas como decisão pendente. Se permanecer em aberto, acrescentar no aceite de E08 o tratamento esperado para repetição de apoio e encerramento do sinal.

### 4) Médio — critérios de aceite dependem de “histórico/eventos reais do mock”, mas o pacote não delimita claramente o que conta como evento persistente da sessão
- **Arquivo/trecho:** `02-escopo-aceite.md` E05, E08, E14; `03-jornadas-fluxos.md` linha do tempo; `01-brief-produto.md` “registro efetivo no serviço mockado”
- **Justificativa:** Está claro que não há banco e que o mock pode reiniciar, mas falta uma definição compacta do contrato mínimo de eventos do mock para toda a sessão: quais eventos existem obrigatoriamente, quais são deduplicados e quais nunca devem ser inferidos. Parte disso aparece espalhada em vários trechos. O risco é gerar falso resultado em revisão futura: parecer “histórico operacional completo” quando, na prática, é apenas histórico de sessão com eventos limitados.
- **Recomendação:** Consolidar em um único ponto um quadro de “eventos canônicos do mock” e sua natureza de sessão: criação, aviso simulado gerado, apoio solicitado, ciência registrada, atendimento confirmado, pausa/retomada administrativa, reinício de sessão. Isso fortalece E05/E08/E14.

### 5) Médio — validação de acessibilidade/cor está parcialmente apoiada em evidência futura, mas alguns textos já soam conclusivos
- **Arquivo/trecho:** `05-guia-marca.md` (“conferir os contrastes documentados”), `06-fundamentos-design-system.md` (“cores e contrastes efetivamente calculados constam na revisão”), tokens
- **Justificativa:** Os fundamentos estão corretamente apresentados como proposta, porém certas frases passam de diretriz para quase comprovação. Como o pacote submetido não traz os cálculos, há risco de leitura otimista sobre contraste e aderência. Isso é especialmente sensível porque a escolha entre claro/escuro ainda está em aberto.
- **Recomendação:** Substituir formulações conclusivas por “devem ser calculados e anexados à revisão” enquanto a evidência não acompanha o pacote. Se possível, anexar ao menos uma tabela mínima dos pares críticos dos tokens já definidos.

### 6) Médio — há risco de falso isolamento entendido como requisito de segurança, quando a documentação fala apenas de demonstração
- **Arquivo/trecho:** `02-escopo-aceite.md` E01 (“A não recebe dados de B”), `01-brief-produto.md` e `README.md` sobre identidades fictícias sem autenticação
- **Justificativa:** O material deixa claro que não existe autenticação de produção, mas o aceite usa uma formulação forte de isolamento entre A e B. Em contexto de demo com identidades fictícias, isso é aceitável como comportamento funcional da interface/dados do cenário, não como garantia de segurança ou controle de acesso. Sem esse cuidado, o critério pode ser lido além do que o escopo sustenta.
- **Recomendação:** Ajustar E01 para explicitar “isolamento funcional do cenário demonstrado” ou “sem exibir registros da outra dupla na experiência correspondente”, evitando conotação de segurança real.

### 7) Decisão pendente explícita — escolha do tema principal ainda não está fechada
- **Arquivo/trecho:** `04-decisoes-backlog.md` D16 e Q01; `06-fundamentos-design-system.md`; `07-plano-telas-validacao.md`
- **Justificativa:** Isto não é erro. O pacote sinaliza corretamente que claro/escuro serão comparados e só um tema seguirá para implementação inicial. Como M1 pede “escolha visual registrada” no README, esta pendência limita avanço de marco, mas não compromete a revisão humana do material.
- **Recomendação:** Manter como pendência explícita e resolver na revisão de direção visual. Não tratar nenhum dos temas como aprovado até registrar a escolha e o impacto nos tokens/espécimes.

## Parecer de prontidão para revisão humana

O pacote está **apto para revisão humana de M1 como definição de produto e fundamentos**, porque o núcleo do problema, os papéis, o significado de atendimento, o escopo final com apoio e pausa, e a rastreabilidade geral estão coerentes no conjunto.

Porém, **não está pronto para ser tratado como base fechada de execução sem ajustes**, principalmente por:
- dependência de evidências não incluídas no pacote,
- ambiguidade entre compromisso atual e estudo posterior em HTTPS/deploy,
- regra de apoio ainda aberta, mas já impactando comportamento esperado.

Em resumo: **pronto para revisão humana crítica, ainda não pronto como especificação totalmente consolidada para avançar sem saneamentos.**