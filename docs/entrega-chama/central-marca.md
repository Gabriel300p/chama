# Central do Produto · marca e design system

A Central reúne a marca Chama aprovada, dois temas de interface e o catálogo dos 15 componentes existentes. A atualização foi alinhada com Gabriel: Central completa, temas claro e escuro, capítulos de consulta, estrutura de navegação preservada e uma base reutilizável preparada para os próximos apps. A referência publicada permanece em https://pure-pandora.tail323ebb.ts.net:14443/.

## Conteúdo e direção

A marca tem capítulos de visão geral, logo e proteção, paleta, tipografia, grafismos, oito aplicações e arquivos. O histórico continua acessível em uma seção recolhida. O kit publicado 2.1.1, seus vetores, fotografias, fontes e ZIP permanecem em `docs/brand/final`; não houve nova geração de imagens, alteração do símbolo ou atualização do ZIP.

Fundamentos reúne adoção, tokens computados, cores, tipografia, espaço, superfícies, foco, estados e movimento. Os valores da tabela e o JSON são lidos do CSS efetivo, sem uma tabela manual paralela. O CSS baixado acompanha instrução de colocar os WOFF2 do kit em `fonts/`; o import da biblioteca resolve as fontes diretamente no monorepo.

As referências visuais inspecionadas foram a composição atual da Central, para navegação lateral, leitura e índice; e o guia escuro aprovado, para grafite neutro, ação laranja, apoio teal e hierarquia Bricolage/Manrope. São decisões deste projeto. O tema claro acrescenta fundo #F7F7F7, superfície branca, elevação #EFEFEF, texto #171717/#525252 e cores semânticas adequadas ao contraste. A paleta do logo é preservada.

## Contrato reutilizável

```tsx
import "@chama/ui/styles.css";
import "@chama/ui/brand-theme.css";

// Ativação explícita no documento ou em um contêiner:
<html data-chama-theme="dark">
  <Brand variant="approved" />
</html>
```

O atributo aceita `light` ou `dark`. Para cobrir os diálogos renderizados em portal, ativar no documento; um contêiner isolado não cobre portais fora dele. A Central sincroniza o atributo com a preferência existente, mantendo a chave de storage, o switch animado, a sincronização entre abas e o fallback quando storage está bloqueado. O tema inicial continua claro na ausência de preferência salva.

`Brand` aceita `variant="legacy" | "approved"`, mantendo `legacy` como padrão. `compact` permanece compatível e usa o símbolo vetorial na variante aprovada. Button recebe atributos de apresentação de variante/tamanho; MetricCard identifica os tons para o tema opcional. As APIs e os comportamentos anteriores são preservados. Os estilos anteriores e os três apps não importam nem ativam o novo tema.

O recorte inicial tinha 12 componentes. A reorganização integrada na mesma sessão acrescentou Select, Textarea e Field, também documentados para manter o catálogo completo. O catálogo documenta Brand, Button, Input, Status, Feedback, Modal, Pagination, MetricCard, ContactDetail, AppHomeHeader, DashboardShell, StateTransition, Select, Textarea e Field. As demonstrações importam os componentes reais. Cabeçalho e estrutura de tela têm exemplos isolados dentro da própria Central, com sincronização de tema e sem aninhar regiões principais. Os exemplos não acessam os dados dos apps nem criam novos estados de negócio.

## Compatibilidade e manutenção

As URLs existentes continuam válidas. Novas páginas ficam sob `/brand`, `/foundations` e `/components`; os exemplos isolados ficam sob `/examples` e fora da navegação principal. Produto, regras, originais e modelos dos diagramas permanecem preservados. As cores dos diagramas interativos seguem os novos tokens sem mudar nós, relações, texto ou geometria.

Os assets são preparados a partir dos arquivos canônicos em uma pasta ignorada antes do build. O cache Nx inclui os logos e as fontes externos à pasta da biblioteca e os arquivos da marca usados pela Central. A landing e a rota Tailscale da marca não são alteradas.

Para validar, executar os checks dos projetos `docs` e `chama-ui`, os testes de `chama-ui`, `npm run check:boundaries` e o build de docs. `npm run test:docs:brand` verifica layout, temas, exemplos, exportações e contraste; `CHAMA_DOCS_ORIGIN` aponta ao preview. Para execuções menores, o roteiro aceita `CHAMA_BRAND_PART`, `CHAMA_BRAND_FROM`, `CHAMA_BRAND_LIMIT`, `CHAMA_BRAND_THEME`, `CHAMA_BRAND_WIDTH` e `CHAMA_BRAND_OUTPUT`.

A regressão de produto continua em `test:docs:portal`, com recortes `flows`, `f01`, `input`, `feedback-status`, `navigation` e `downloads`. A suíte de tema também preserva as verificações de teclado, persistência, animação e storage bloqueado. Evidências desta entrega ficam em `docs/evidence/chama-central-brand/`.
