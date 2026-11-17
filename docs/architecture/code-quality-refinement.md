# Refinamento de arquitetura — 17/11/2026

## Contrato da entrega

Revisar apps e packages preservando apresentação, comportamento, exports, props e protocolo HTTP/SSE. Tailwind no JSX é o padrão; CVA expressa variantes reais. Componentes têm arquivos nomeados; `index.ts` define APIs públicas. Apps compõem rotas e providers; features possuem comportamento; shared contém reutilização comprovada.

## Referência consolidada

Base isolada em `refactor/chama-code-architecture-20261117`, sem alterar os checkouts consumidores ou previews existentes.

| Origem | Revisão | Conteúdo retido |
| --- | --- | --- |
| Admin e UI | cc1643fc1a5342b57ae4ec546e8f9b40e32d4619 | filtros, relógio do serviço, configurações, tabela e reset |
| Entregador | a0a7fc1999f0c3cf07eccb8105efbd18cac850e0 | PWA, push, retomada, histórico, foco e interações compartilhadas |
| Loja | 5d0149d8a5de09439907b3d20a49bbaccfb347c5 | fluxo, máscara e feedback |
| Central | 55235481857d2d7f815967025d305ad74dc7fbe0 | navegação, páginas, exports públicos e fontes técnicas |
| API | 3cd4283871501d60cec663f5cc582a872fdc7989 | runtime público, push e limite SSE |

A reconciliação mantém os 60 exemplos atendidos da entrega mais recente de apresentação. O cliente aceita as duas formas existentes de leitura (`AbortSignal` e `{ signal }`), preserva relógio e revisões por recurso do Admin e recuperação/retomada do Entregador. Exports de UI usados pela Central e as interações usadas pelo Entregador são aditivos. Nenhum serviço publicado foi reiniciado.

Antes da refatoração: typecheck e testes passaram nos 13 projetos. Capturas em 390, 768 e 1440 px para Loja, Entregador, Admin, Central, Marca, inputs, botões, histórico, contatos e configurações: 30 combinações sem erro de página ou overflow. Artefatos locais em `output/architecture/before`; Chrome executado por `codex-browser`, com sandbox, acessado por CDP apenas para esta validação. Relógio do navegador fixado e movimento reduzido para comparação repetível.

## Achados e tratamento

| Prioridade | Achado | Consequência | Tratamento |
| --- | --- | --- | --- |
| Alta | Entregas de apps e packages divergentes | Atualizar uma frente pode retirar capacidades de outra | Referência consolidada e testes dos consumidores |
| Alta | CSS global, tema e CVA definem o mesmo controle | Apresentação depende da ordem e especificidade de três fontes | Utilities e variantes na implementação; tokens no tema |
| Alta | Verificador cobre packages, mas não features ou estilos | Convenções documentadas podem regredir silenciosamente | Guardas de arquitetura e casos negativos |
| Média | Main reúne rotas, redirects e inicialização de recursos | Responsabilidades difíceis de revisar isoladamente | Separar router, layout e inicialização |
| Média | Componentes anônimos pelo caminho `index.tsx` | Navegação e busca pouco claras | Arquivos nomeados e entradas públicas explícitas |
| Média | Exports de Domain contêm implementação e referências de volta ao barrel | Dependências internas desnecessárias | Módulos de contratos, participantes e formatação |
| Média | UI rastreia o código de todos os apps para gerar CSS | Build compartilhado depende de consumidores não relacionados | Entrada Tailwind e fontes explícitas por frontend |

## Validação e limites

Cada etapa executa verificações adequadas ao conteúdo alterado e comparação com a referência. Publicação em produção e mudanças de experiência estão fora da entrega. Testes e inspeção visual não demonstram ganho operacional ou pesquisa com usuários.
