# Fluxos e estados

## Revisão atual · Marco 02 v0.5

[Consultar produto e arquitetura no Notion](https://app.notion.com/p/419e735a39f68136b531c5fa661f63e3). Padrão aprovado por Gabriel; novos diagramas, jornadas e matrizes para revisão. Textos e imagens v0.3 abaixo são referência da revisão anterior. A apresentação final permanece posterior.

**Entrega 02 · v0.3 · para revisão de Gabriel.**

## Revisão vigente · v0.3

Gabriel rejeitou Brasa e Sinal e pediu para adiar as telas. A loja é **web desktop responsiva**, o entregador é **PWA orientado ao celular** e o Admin é **web desktop responsivo**. A base de componentes será **shadcn/ui**, aproveitando os componentes já presentes no Chama e a arquitetura de referência da B-Boss. A pesquisa e os estudos rejeitados ficam como histórico; não há direção visual aprovada.

O trabalho atual revisa os diagramas em draw.io, com apresentação e comentários no Notion. O logo permanece na exploração paralela. Telas e design system visual continuam adiados.



## Revisão dos diagramas · Marco 01 v0.4

[Abrir no Notion](https://app.notion.com/p/419e735a39f68188bd05d495f783f47e). Visão geral e F01 reconstruídos em draw.io; demais desenhos v0.3 em revisão. Ciência do Admin é opcional e não pode aparecer como condição para confirmar a conversa. A especificação textual abaixo continua v0.3.

## Como ler os diagramas

Cada fluxo tem gatilho, responsável, condição de entrada, decisões, resultado e recuperação. Os originais do novo marco são draw.io. As imagens antigas no Notion e o F01 do Paper permanecem como histórico v0.3, em revisão de qualidade.

## F00 · Entrada independente

Entrar na experiência de loja, entregador ou Admin; selecionar identidade fictícia somente nessa experiência; carregar o recorte da sessão correspondente. Trocar ou sair não modifica os outros apps. Invalidar o contexto de consulta anterior antes de exibir dados como atuais. O inventário X01 descreve os estados de entrada; E01 verifica isolamento. Não há seletor global de papel ou autenticação de produção.

## F01 · Solicitar contato

**Entrada:** loja selecionada e cenário disponível. **Saída:** um registro confirmado ou rascunho preservado.

1. Abrir formulário e acompanhamento. Se a loja estiver pausada, mostrar motivo funcional e manter rascunho/anteriores; não habilitar novo envio.
2. Preencher referência e mensagem, conferir telefone editável. Nome é opcional.
3. Aplicar os limites funcionais: referência 1–40, mensagem 5–500, nome opcional até 60 e telefone com DDD de 10–11 dígitos; texto é medido após remover espaços nas extremidades. Validar campos ao sair deles e, integralmente, no envio. Erros ficam junto aos campos; o primeiro inválido recebe foco após tentativa de envio.
4. Comparar referência literalmente após remover espaços nas extremidades, preservando caixa, espaços internos e zeros à esquerda. “0” continua válido. Se existir a mesma referência pendente na mesma loja, oferecer consultar ou enviar novamente. Consultar preserva rascunho; reenvio consciente cria outro registro.
5. Durante envio, informar progresso e impedir clique repetido. Só confirmar sucesso após resposta do mock.
6. Em falha, manter dados e oferecer nova tentativa. Na implementação, criação precisa de mecanismo que evite duplicar o mesmo envio quando a resposta for incerta.
7. Após sucesso, mostrar acompanhamento e oferecer “Salvar contato” ou “Agora não” quando ainda não houver preferência. Falha ao salvar não desfaz solicitação.

## F02 · Ler, retornar e confirmar

**Entrada:** entregador selecionado. **Saída:** conversa confirmada ou pendência preservada.

1. Destacar o contato pendente mais antigo. Seleção manual tem precedência até a pessoa decidir mudar.
2. Expandir lista por botão ou gesto; escolher pendente ou consultar atendido.
3. Ler loja, referência, mensagem, espera e telefone. Novo contato altera a lista e um aviso discreto, sem substituir a leitura.
4. Abrir discador. Ao voltar, preservar seleção e atualizar situação; não registrar evento “ligação realizada”.
5. Acionar “Já conversei”, revisar a confirmação e cancelar ou confirmar. Cancelamento/falha mantém pendente; sucesso registra um atendimento.
6. Mostrar o resultado do contato atual antes de oferecer a próxima pendência. Sem pendentes, manter acesso aos atendidos.

## F03 · Pedir apoio e registrar ciência

**Entrada:** contato pendente sem apoio anterior. **Saída:** sinal de apoio com ciência opcional, até atendimento.

O entregador solicita uma vez. Enquanto a ação é processada, bloquear repetição. Após sucesso, mostrar “Apoio solicitado” e a loja vê “Operação avisada”. O Admin pode “Registrar ciência” uma vez. Ciência não afirma que houve orientação externa e não encerra o contato. Quando o entregador confirma conversa, o sinal deixa de exigir ação; a linha do tempo preserva pedido, ciência, se houver, e atendimento. Contato atendido não permite novos pedidos ou ciência tardia. Repetir uma ação já concluída não cria evento extra.

## F04 · Localizar e inspecionar no Admin

Busca por referência e filtros separados de status, loja e entregador combinam seus resultados. Atualizar indicadores com base no cenário completo; o resumo informa claramente seu recorte. A lista informa quantos resultados correspondem à consulta. Sem resultado, oferecer limpar filtros; erro de consulta é outra situação. Fechar detalhe restaura busca, filtros, foco e posição. A linha do tempo mostra somente fatos registrados.

## F05 · Pausar ou retomar uma loja

Admin escolhe uma loja, confere o efeito, confirma ou cancela. Progresso/falha pertencem à loja escolhida; só atualizar disponibilidade após sucesso. Pausa bloqueia criação nova nessa loja, preserva contatos anteriores e rascunho. Outra loja segue disponível. Se uma pausa ocorrer com formulário aberto, validar disponibilidade novamente ao enviar e preservar dados se o mock recusar. Retomar libera novas solicitações, sem recriar registros.

## F06 · Contato habitual

Preferência por loja e navegador, independente do envio atual. Editar um telefone pontualmente não sobrescreve a preferência. Configurações permitem salvar alterações, cancelar e recuperar falha. Troca de identidade de loja não reaproveita contato da outra loja.

## F07 · Aparência e continuidade

Sistema, Claro e Escuro. Sistema acompanha o dispositivo enquanto não houver escolha explícita. Preferência é independente por app; mudar tema não altera identidade, rascunho, filtros, foco ou seleção. Ambos os temas usam os mesmos papéis semânticos e os mesmos estados.

## F08 · Conexão e sessão

Sem conexão: preservar rascunho e última consulta com aviso de desatualização, bloquear mutações indisponíveis e oferecer tentar novamente. Não apresentar uma consulta falha como lista vazia. Reinício do mock informa mudança de sessão e invalida registros anteriores; preferências locais pertinentes permanecem.

## Modelo de estado

| Entidade | Estados | Quem muda | Invariante |
| --- | --- | --- | --- |
| Solicitação | Pendente → Atendida | Criação e confirmação do entregador | Ler, ligar, pedir apoio ou tomar ciência não atende |
| Apoio | Ausente → Solicitado → Ciência registrada; encerrado ao atender | Entregador / Admin / consequência do atendimento | Sinal paralelo; eventos preservados; sem reiterar |
| Loja | Disponível ↔ Pausada | Admin | Pausa não apaga solicitações |
| Consulta | Carregando / Atualizada / Desatualizada / Falha | Sistema | Erro e ausência de registros são distintos |

## Eventos verificáveis do cenário

Criação, aviso simulado gerado, pedido de apoio, ciência, atendimento confirmado, pausa/retomada e reinício de sessão. Cada evento tem ator e horário. Não inferir leitura, push entregue, ligação efetuada, satisfação ou solução da entrega. O histórico vive na sessão em memória, sem promessa de persistência durável.

[Voltar à central](https://app.notion.com/p/419e735a39f6818ab6b1f74079c5b6de)
