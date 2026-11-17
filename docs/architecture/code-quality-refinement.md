# Refinamento de arquitetura — 17/11/2026

> Registro de etapa histórica. Decisões, comandos e verificações abaixo correspondem à revisão indicada; consulte a [entrega consolidada](../entrega-final/README.md) para o estado atual.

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

## Implementação concluída

- **Entradas e composição:** `main.tsx` monta a aplicação. Rotas, redirects, providers e inicialização de PWA ficam em `app`, com descarte de recursos no HMR. A Marca mantém seu preload de fonte no bootstrap.
- **Features e compartilhamento:** Loja e Admin preservam suas features; Entregador agrupa conversas, instalação, notificações, push e recuperação. Outros módulos consomem as entradas públicas das features. Central separa navegação/layout/providers de conteúdo e componentes; Marca separa a apresentação da identidade e os componentes compartilhados.
- **Arquivos e exports:** componentes têm arquivos nomeados. Pastas que apenas envolviam um componente foram simplificadas; módulos com variantes, hooks e testes continuam juntos. `index.ts` contém exports explícitos de APIs públicas. Aliases de páginas e barrels privados sem consumidores foram removidos.
- **Packages:** Domain separa contratos, participantes e formatação; imports internos não passam pelo barrel. Transport separa relógio monotônico e ciclo HTTP do gerenciamento de sessão/SSE. UI conserva seus caminhos públicos e suas props. Assets recebe imagens, fontes, licenças e proveniência do Entregador, sem alterar seus bytes.
- **Estilos:** cada frontend compila seu Tailwind e declara suas fontes. UI compartilha tokens, base e variantes, sem rastrear apps. Layout, responsividade e estados pertencem ao JSX; CVA descreve variantes reais. `styles.ts` com aliases de classes foi eliminado. O tema da Marca usa utilities sem Preflight para preservar sua base existente.
- **Guardas:** imports relativos e de packages respeitam responsabilidades, features são consumidas por suas entradas públicas, componentes não usam `index.tsx`, barrels não contêm implementação e CSS não usa `@apply`, CSS Modules ou varredura dos apps por packages. Casos negativos exercitam os guardas. O build da API declara `esbuild` diretamente, sem depender de instalação transitiva.

A reconciliação foi necessária porque não havia uma única revisão contendo todas as entregas escolhidas. Recursos citados pela Central e o empacotador da API também foram retidos. Os commits separam consolidação, estrutura, recursos, estilos/ownership e guardas/validação.

## Exceções de apresentação preservadas

| Local | Motivo |
| --- | --- |
| `packages/assets`, entradas dos apps e temas de UI | Fontes, tokens, paleta, resets e estilos base do documento |
| `packages/ui/src/tailwind-theme.css` | Tokens e variantes Tailwind compartilhados; `text-size-*` muda somente font-size, preservando leading explícito |
| Interações de UI e Entregador | Máscaras, gestos, keyframes, movimento reduzido e ajustes do navegador; histórico mantém overflow anchoring desabilitado |
| Central | Transição de tema coordenada, tratamento SVG, âncoras e container queries das amostras |
| Marca | Registro de fontes, tipografia base com eixo óptico e integração de container queries nos dispositivos |
| Valores inline calculados | Transformações de movimento/gestos, medidas de listas/tabelas e cores de amostras obtidas dos tokens em runtime |
| Conteúdo rico da Central | Utilities contextuais no renderer quando o conteúdo vem de documentos ou de nós fornecidos por outra página |

O inventário passou de 33 arquivos/8.233 linhas de CSS para 28 arquivos/1.965 linhas. Isso inclui base, temas, utilities e o guia estático de marca; não é evidência de ganho de desempenho. Folhas vazias e regras sem consumidores foram removidas. As exceções restantes não devem virar uma segunda implementação de layout ou de controles.

## Verificação final

Typecheck e lint dos projetos aplicáveis passaram; 202 testes Vitest e cinco testes dos guardas passaram. Os seis builds passaram. Nx reutilizou resultados de entradas sem mudanças; depois dos últimos ajustes da Central, Entregador e ferramentas, seus checks foram repetidos. O verificador inspecionou 571 arquivos de fonte.

O navegador usou **arquivos dos builds**, servidos localmente em portas isoladas, e uma instância própria da API. Oito cenários passaram, incluindo integração entre os três apps por HTTP/SSE e preservação de foco. As 30 combinações de página/largura não apresentaram erros JavaScript ou overflow. Nove pares adicionais do Entregador, recompilado também na referência, confirmaram preservação da viewport e da rolagem.

O auditor comparou os exports de 45 entradas públicas de packages: nenhum nome ou caminho foi removido. Esse teste verifica nomes de exports; a compatibilidade dos consumidores também é exercitada por typecheck e testes. Os 18 assets movidos preservam seus hashes Git. URLs, props e protocolo não receberam mudanças intencionais.

[Evidências, pares de imagens e limites da comparação](../evidence/code-quality-refinement/README.md). Todos os artefatos completos ficam em `output/architecture`, ignorado pelo Git; apenas evidências selecionadas estão versionadas.

## Reproduzir

Com as dependências do lockfile instaladas:

```sh
npm run typecheck
npm run lint
npm test
npm run check:boundaries
npm run build
node tools/quality/architecture-contracts.mjs
```

Para os testes no navegador, execute uma **API exclusiva e descartável**, sem dados de serviços em uso. Configure `CHAMA_API_PORT=49430`, `CHAMA_PUBLIC_DEMO=false` e `CHAMA_ALLOWED_ORIGINS` com `http://127.0.0.1:49420` até `http://127.0.0.1:49424`, separados por vírgula. Execute `node output/api/runtime.cjs` e, em outro processo:

```sh
CHAMA_QA_API_ORIGIN=http://127.0.0.1:49430 node tools/quality/architecture-preview.mjs
```

Conecte `CHAMA_QA_CDP` a um Chrome próprio com sandbox sob usuário sem privilégios. Se o navegador usa outro usuário, `CHAMA_QA_BROWSER_ARTIFACTS` deve apontar para uma pasta de downloads gravável por ele. O teste abaixo limpa e restaura os dados **da API informada**:

```sh
CHAMA_QA_CDP=http://127.0.0.1:49340 \
CHAMA_QA_BROWSER_ARTIFACTS=/tmp/chama-architecture-downloads \
CHAMA_QA_API_ORIGIN=http://127.0.0.1:49430 npm run test:architecture:e2e

CHAMA_QA_CDP=http://127.0.0.1:49340 node tools/quality/architecture-capture.mjs
```

`CHAMA_QA_PREVIEW_PORT` troca a primeira das cinco portas consecutivas; `CHAMA_QA_OUTPUT` troca a pasta de evidências. O auditor de exports aceita `CHAMA_ARCHITECTURE_REFERENCE` para outra referência Git local. Ele não certifica compatibilidade semântica de uma revisão arbitrária.

## Integração e limites

Implementação em `refactor/chama-code-architecture-20261117`, no checkout `chama-code-architecture-20261117`. O checkout original com trabalho pendente foi preservado. Esta entrega não fez merge na branch em uso, push ou publicação. Não adicionou serviços pagos nem dependências de execução externas; builds e testes usaram recursos locais. Instalação e push em aparelhos físicos não foram repetidos. Os avisos de chunks acima de 500 kB continuam: esta entrega não afirma redução de bundle, melhoria de performance ou benefício demonstrado com usuários.
