# Diário detalhado de IA e iterações

**Entrega 01 · 15/11/2026.** Registro seletivo de entradas efetivamente disponíveis, ações e evidências; não é uma transcrição integral nem uma reconstrução de sessões anteriores.

## Histórico de instruções e resultados

| Registro | Entrada do usuário / contexto disponível | Ação e resultado | Encaminhamento |
| --- | --- | --- | --- |
| IA01 | “Não gostei do direcionamento para o linear.” | Referência retirada; tarefas e linguagem orientadas ao público não técnico. | Conferir clareza das três telas na próxima etapa. |
| IA02 | Pedido de contato em destaque e lista inferior que ganha espaço ao puxar para cima. | Fluxo com destaque da maior espera e painel inferior deslizante, também operável por botão. | Testar foco, gesto e rolagem em navegador. |
| IA03 | “Laranja e grafite. Urbano, rua e alto astral. Logo uma chama estilizada minima”. | Direção de marca consolidada; execução inicial produzida como proposta revisável. | Revisão visual por Gabriel, sem presumir aprovação dos valores ou desenho. |
| IA04 | Materiais de produto/design antes das telas; depois principais, avaliação e variações com handoff. | Entrega em marcos e catálogo futuro de interface separado dos fundamentos. | Não implementar app ou telas completas nesta entrega. |
| IA05 | Retirar apoio e pausa; depois “vamos deixar com o apoio e pausa então”. | Histórico preservado e estado final com ambos no escopo. | Pausa configura operação; apoio é extensão, sem atendimento pelo Admin. |
| IA06 | “Implement the plan.” | Autorizada execução dos documentos e fundamentos Figma em Gabriel Andrade’s Team. | Preservar código e evidências do piloto. |
| IA07 | Preferência de revisão: “API da openai”; depois “Adicionei no env”. | Verificar credencial apenas por presença; usar chamada separada de revisão, sem expor chave ou enviar segredos. | Registrar modelo e resultado reais na revisão da entrega. |
| IA08 | Gabriel apontou texto sobreposto e Auto Layout incorreto e perguntou sobre Paper. | Falha reconhecida; Figma não marcado como validado. Limite Starter impediu correção naquele arquivo. | Rascunho Figma identificado como substituído. |
| IA09 | “Já tenho e já cliquei em conectar com o codex.” | Conferida configuração Windows e conexão real pelo CLI oficial do Paper, acessível desta sessão WSL por ponte local temporária. | Arquivo Chama aberto, guia lido, fontes verificadas, tokens e pranchas reconstruídos; nenhuma configuração global alterada. |

## Registro de execução

- Diretrizes `.ai/GLOBAL.md` e `.ai/STANDARDS.md` lidas; diretórios protegidos preservados.
- Documentos de requisitos, aceite, regras e direção do piloto confrontados com o plano aprovado.
- Conta Figma consultada; destino escolhido anteriormente confirmado: Gabriel Andrade’s Team, conta Gabriel Andrade.
- Arquivo criado: `0G5yyph7AKcV6z9oCW461b`; sessão desta entrega: `5a77f021-39bd-4671-8ceb-2ee15287f1e8`.
- Biblioteca da equipe consultada por `orange` e estilo `Inter`: nenhum resultado correspondente. A direção própria foi criada localmente, sem importar marcas de bibliotecas de terceiros.
- Fontes disponíveis conferidas: Manrope e Inter, com estilos exatos carregados antes de criar texto.
- Tokens e espécimes são propostas novas; valores do app atual não foram sobrescritos.
- No Figma, foram criadas três páginas, 65 variáveis e seis estilos. A primeira inspeção mostrou sobreposições; o limite de chamadas bloqueou a correção. O material não foi aceito como validado.
- No Paper, foi lido o guia oficial antes da edição e confirmada disponibilidade de Manrope/Inter. Aliases semânticos foram criados após os primitivos existentes, com nomes CSS normalizados em minúsculas.
- A reconstrução atual tem três pranchas e 75 tokens (65 cores/dimensões do pacote mais dez tokens auxiliares de tipografia, contêiner, breakpoint e opacidade). Conteúdo e SVG permanecem editáveis.
- Capturas por seção identificaram um título escuro com cor herdada incorretamente; foi corrigido explicitamente e conferido novamente. A legenda da ilustração recebeu largura explícita para respeitar sua coluna.
- Pranchas foram exportadas em PDF combinado e JSX com valores diretos da ferramenta, sem deduzir dimensões de screenshots.

## Revisão independente

O roteiro enviado ao revisor deve conter papel de avaliador, escopo aprovado, regras WeFit, decisões recentes e conteúdo dos documentos. Solicitar achados com severidade, evidência, recomendação e identificação de divergência entre decisão e proposta. O revisor não pode modificar arquivos.

Foi executada uma chamada separada pela API Responses OpenAI com `store: false`, usando o modelo retornado `gpt-5.4-2026-03-05`. A revisão leu textos e tokens; não viu o Paper/Figma nem executou o app. Sua saída intermediária integral, metadados e ajustes aplicados estão em [revisão da entrega](10-revisao-entrega.md). A entrada foi o pacote textual antes desses ajustes, não uma aprovação dos documentos finais.
