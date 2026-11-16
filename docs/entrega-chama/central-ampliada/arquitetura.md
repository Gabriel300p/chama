# Arquitetura — leitura atual

## Três apps, responsabilidades próprias

O workspace já usa Nx e contém os apps Loja, Entregador, Admin e o portal de documentação. Os três apps de produto têm entradas e builds próprios. Cada experiência controla sua apresentação e seus providers. A separação ilustrada em A01 e A02 descreve responsabilidades; PWA instalável e atualização entre apps continuam em suas frentes de implementação.

## Código compartilhado e dados operacionais

`@chama/ui` fornece componentes e estilos; `@chama/domain` reúne contratos e validações; `@chama/demo` implementa o serviço mockado e os hooks de acesso. Os apps dependem dos pacotes, sem importar código de outro app. A verificação de limites está disponível em `npm run check:boundaries`.

Compartilhar o código do serviço não compartilha automaticamente sua memória: cada app cria uma instância de `LocalContactService`. O mesmo registro atravessando as três experiências permanece um compromisso de RN03 e RN04, não uma propriedade comprovada pela separação do workspace. Consultar a entrega atual e suas evidências antes de apresentar esse ciclo como integrado.

## Confirmação e consistência

A03 explica as responsabilidades da confirmação: ação explícita, processamento, resultado e atualização somente após registro confirmado. Cancelamento e falha preservam a pendência. O quadro condicional contém somente o caminho após sucesso.

As chamadas do desenho não definem endpoints de rede. Transporte e reconciliação entre apps precisam acompanhar a implementação. O serviço local já identifica operações repetidas; esse mecanismo não comprova sozinho recuperação de uma resposta perdida após a criação.

## Reuso e decisões

A arquitetura de referência B-Boss ajudou a organizar apps, UI, domínio e acesso ao mock por responsabilidade. Isso não transfere políticas de cache, retries, autenticação ou infraestrutura para o Chama. Carbon continua orientando a documentação; o catálogo renderiza as implementações reais de `@chama/ui`.

## Como ler os originais

Os diagramas A01–A03 e seus textos v0.5 permanecem como fontes da proposta. O texto histórico de A02 foi produzido antes da migração para Nx; esta leitura reconcilia esse ponto com o código atual. Tema por app, instalação e memória compartilhada devem ser demonstrados no produto conforme forem implementados.
