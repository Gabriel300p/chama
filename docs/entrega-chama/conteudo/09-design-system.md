# Design system e componentes

**Entrega 02 · v0.3 · para revisão de Gabriel.**

## Revisão vigente · v0.3

Gabriel rejeitou Brasa e Sinal e pediu para adiar as telas. A loja é **web desktop responsiva**, o entregador é **PWA orientado ao celular** e o Admin é **web desktop responsivo**. A base de componentes será **shadcn/ui**, aproveitando os componentes já presentes no Chama e a arquitetura de referência da B-Boss. A pesquisa e os estudos rejeitados ficam como histórico; não há direção visual aprovada.

O trabalho atual concentra produto, fluxos, matrizes, contratos e referência arquitetural. O logo permanece na exploração paralela. O limite semanal do Paper mantém a sincronização visual parcial.



## Contrato do sistema

O sistema documenta como compor as três experiências com os mesmos significados. Não é uma coleção de amostras sem comportamento. Fundamentos alimentam componentes; componentes compõem padrões; padrões aparecem em telas relacionadas aos critérios de aceite.

## Base existente e responsabilidade do sistema

O Chama já contém shadcn/ui (`radix-nova`, CSS variables, Lucide) em `src/components/ui`. Não recriar Button, Input, Field, Select, Dialog ou Table como controles paralelos. Compor as necessidades do produto sobre essa base e registrar os desvios necessários. A documentação oficial atual tem variantes Base UI e Radix; preservar a base Radix existente ao avaliar exemplos, sem misturar implementações por engano.

O catálogo de reaproveitamento relaciona origem, contrato, estados e consumidores. PhoneInput de retorno será uma composição sobre Field/Input: o telefone internacional completo da B-Boss é referência, não uma dependência obrigatória nem autorização para adicionar seleção de país.

## Arquitetura de tokens

| Camada | Exemplo | Regra |
| --- | --- | --- |
| Primitivo | palette.orange.500 | Valor de referência, sem significado de tarefa |
| Semântico | color.action.background | Papel estável em claro e escuro |
| Componente, quando necessário | field.border.error | Usar apenas se houver comportamento específico justificável |
| Efeito | glow.emphasis | Intensidade e finalidade explícitas; não substitui foco ou status |

Os dois temas expõem os mesmos papéis. Texto, fundo, superfície, borda, ação, foco, sucesso, atenção, erro, scrim e destaque devem ter pares conferidos. A proposta de valores continua sujeita à comparação visual. O arquivo de tokens v0.1 não é apresentado como sistema final aprovado.

## Fundamentos a especificar

Cor e contraste; tipografia e números tabulares; espaçamento; largura de conteúdo e grid; raio; borda; elevação; glow; iconografia; movimento; camadas; alvos de toque e áreas seguras. Começar do conteúdo em 360/390px e adaptar para 768/1024/1440px. Legibilidade não depende de opacidade baixa ou hover.

## Famílias e cobertura

| Família | Componentes | Estados/regras principais |
| --- | --- | --- |
| Ações | Button, IconButton, Link | Padrão, hover, foco, pressionado, carregando, indisponível; link navega, botão age |
| Formulário | Field, TextInput, PhoneInput, Textarea | Vazio, preenchido, foco, erro, somente leitura, indisponível; ajuda e erro associados |
| Feedback | Alert, Toast, StatusBadge, ConnectionStatus | Estado com texto; progresso, sucesso, falha e desatualização distintos |
| Navegação | AppHeader, Navigation, ThemeControl | Contexto e seleção claros, adaptação, foco e preferência por app |
| Consulta | SearchField, FilterSelect, ContactList, DataTable | Filtros combinados, resultado vazio, carregamento e falha |
| Contato | ContactSummary, ContactDetail, WaitIndicator | Mensagem, telefone, referência, espera, apoio e ações por papel |
| Sobreposição | Dialog, BottomSheet | Abertura, fechamento, cancelamento, foco/restauração, rolagem e alternativa ao gesto |
| Histórico | Timeline, ActivityList | Ator, horário e fato verificável; sem inferir chamadas ou leituras |
| Orientação | EmptyState, PausedNotice | Próxima ação e continuidade contextual |

## Modelo de especificação por componente

Finalidade e limites; anatomia; variantes; tamanhos; estados aplicáveis; medidas e tokens; conteúdo e nomes acessíveis; regras de interação; responsividade; foco/teclado; comportamento com texto longo; exemplos de uso; dependências; telas consumidoras; revisão e limitações de verificação.

## Contrato de referência · campo de telefone

**Uso:** telefone de retorno da loja, na solicitação e no contato habitual. É obrigatório na solicitação e editável. Não é o telefone pessoal do entregador.

**Anatomia:** rótulo persistente “Telefone com DDD”; controle; ajuda “É por este número que o entregador retorna”; mensagem de erro. Placeholder exemplifica formato e não substitui rótulo.

**Estados:** vazio, preenchido, foco, erro, indisponível e somente leitura, pareados em claro/escuro. Somente leitura mantém o valor disponível para consulta; indisponível informa uma impossibilidade contextual e não apaga dados. Não aplicar estado loading ao campo como se fosse uma ação.

**Conteúdo:** DDD + número, 10–11 dígitos. Aceitar colagem e caracteres usuais de formatação; preservar uma representação exibível e validar dígitos. Não testar existência do número. Valores de demonstração são identificados como fictícios.

**Interação prevista:** teclado de telefone no celular; autocomplete apropriado; validar ao sair do campo e ao enviar. Não anunciar erro a cada tecla. Após tentativa de envio inválida, focar o primeiro campo com erro e associar a mensagem à identificação do campo. Corrigir um erro não apaga o restante do formulário.

**Medidas iniciais:** altura mínima 48px; texto 16/24px; rótulo 14/20px; borda 1px e foco externo 2px com afastamento 2px; padding horizontal 12–16px. Esses valores foram usados no espécime genérico anterior e continuam propostas, sem aprovação visual. O Input shadcn atual usa altura base de 32px; a adaptação de densidade deve ser definida no sistema, não por exceções em cada tela. Crescimento da ajuda/erro acontece por conteúdo, sem altura fixa que corte texto.

**Acessibilidade para engenharia:** label associado, nome acessível persistente, descrição vinculada, erro identificado e área de foco visível. Cor sozinha não comunica erro. O espécime estático não comprova teclado ou leitor de tela.

**Contrato proposto:** valor exibido, estado, rótulo, ajuda, erro, identificadores de associação e comunicação de mudança/saída do campo. Não é uma API de componente já implementada.

## Reutilização no Paper e na engenharia

Os recursos disponíveis no MCP não demonstraram componentes/instâncias nativas. As páginas de referência usam espécimes e nomes consistentes; duplicação visual não será chamada de instância vinculada. Tokens são recursos reais do arquivo. A biblioteca em código e seu catálogo funcional pertencem à engenharia posterior.

[Voltar à central](https://app.notion.com/p/419e735a39f6818ab6b1f74079c5b6de)
