# Handoff e versões

**Entrega 02 · v0.3 · para revisão de Gabriel.**

## Revisão vigente · v0.3

Gabriel rejeitou Brasa e Sinal e pediu para adiar as telas. A loja é **web desktop responsiva**, o entregador é **PWA orientado ao celular** e o Admin é **web desktop responsivo**. A base de componentes será **shadcn/ui**, aproveitando os componentes já presentes no Chama e a arquitetura de referência da B-Boss. A pesquisa e os estudos rejeitados ficam como histórico; não há direção visual aprovada.

O trabalho atual revisa os diagramas em draw.io, com apresentação e comentários no Notion. O logo permanece na exploração paralela. Telas e design system visual continuam adiados.



## Marco atual · diagramas v0.4

[Revisão dos diagramas no Notion](https://app.notion.com/p/419e735a39f68188bd05d495f783f47e). Dois exemplos em quatro páginas editáveis. A expansão depende da avaliação do padrão; não há importação planejada no Paper.

## Como começar a engenharia

Ler produto e escopo; percorrer fluxos e estados; conferir a matriz E01–E16; usar tokens e componentes da revisão escolhida; consultar cada tela e seus estados; executar o plano de validação no ambiente real. O handoff relaciona os materiais, não substitui uma decisão aberta por uma suposição.

## Fontes por assunto

| Assunto | Referência principal | Cópia de entrega |
| --- | --- | --- |
| Escopo, decisões e matrizes | Notion | Markdown/JSON versionados |
| Diagramas de produto | Draw.io, original identificado por versão | Imagem e PDF no Notion; pacote com originais e SVGs |
| Tokens visuais | Ferramenta e direção visual a definir na etapa própria | Contratos shadcn/ui preservados; biblioteca visual ainda não aprovada |
| Código | Repositório, quando implementado | Catálogo funcional e evidências futuras |
| Logo | Escolha registrada na frente de marca | Vetores mestres e kit aprovado |

## Contratos de engenharia a preservar

Apps têm contexto independente e recortes do mesmo mock. Identidade fictícia demonstra isolamento funcional; não é segurança de produção. Preferências de tema são por app, contato habitual é por loja/navegador, registros operacionais pertencem à sessão em memória. A API futura deve validar destinatário, disponibilidade e permissão da ação e evitar eventos duplicados. Nenhum endpoint ou contrato de rede já implementado é alegado nesta entrega.

## Base de reaproveitamento

Usar shadcn/ui já presente no Chama. Consultar a página de arquitetura de referência para a separação apps/pacotes e as adaptações necessárias dos padrões B-Boss. Essa referência é interna e foi verificada no código; a entrega de produto é autossuficiente e não exige acesso da WeFit ao repositório privado.

## Componentes e comportamento

Cada componente recebe nome, finalidade, estados, conteúdo, tokens e ações. Propostas de propriedades são contratos de design para discussão com engenharia, não interfaces TypeScript prontas. Não transportar JSX exportado do Paper diretamente como se fosse componente de produção: semântica, teclado, estado e integração exigem implementação.

## Arquivos de entrega

Central e capítulos no Notion; páginas do Paper; capturas dos diagramas; apresentação 16:9; caderno de especificações; fontes com licenças; assets vetoriais aprovados quando disponíveis; manifesto relacionando versões/IDs/URLs; registro de revisão e evidências. Anexos do Notion não dependem de localhost ou de caminhos do computador.

## Portões de revisão

| Marco | Para avançar |
| --- | --- |
| Produto e padrão documental | Fluxo, matriz e especificação de componente revisáveis e consistentes |
| Direção visual | Retomar posteriormente; estudos A/B rejeitados e telas adiadas |
| Marca | Logo escolhido recebido e testado nos usos necessários |
| Expansão | Uma tela principal de cada app revisada antes das variações |
| Handoff completo | Inventário coberto, links e tokens conferidos e limitações registradas |

## Versões

Entrega 01: síntese e primeiras pranchas, preservadas como histórico. Entrega 02: reorganização e aprofundamento, incluindo duas propostas de tema e as decisões D21–D29. Uma aprovação sempre identifica a revisão. Mudanças posteriores não reescrevem o parecer de uma revisão anterior.

## O que permanece posterior

Implementação dos apps, catálogo funcional em código, testes E01–E16 em navegador/aparelho, deploy e estudo de infraestrutura. Nenhum commit, push, contratação, convite ou publicação pública é autorizado por este documento.

[Voltar à central](https://app.notion.com/p/419e735a39f6818ab6b1f74079c5b6de)
