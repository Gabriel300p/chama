# Central do Produto · código e qualidade

Avaliação da Central do Chama. Base examinada: `608f2a0c4503c2dd88a20562ce1f78eeb3a68e66`, incluindo a consolidação anterior da navegação. Os exemplos “antes” pertencem a essa implementação; os exemplos “depois” descrevem esta refatoração. Intenção inferida não é declaração atribuída ao autor. Medições técnicas não representam pesquisa de usabilidade.

## Versão e escopo

A avaliação parte da revisão pública `608f2a0c4503c2dd88a20562ce1f78eeb3a68e66`. O escopo é a Central: navegação, páginas, catálogo, diagramas, documentos, movimento e carregamento. A comparação técnica é descrita junto dos cenários e arquivos de evidência, sem atribuir intenção confirmada ao autor ou resultado de pesquisa.

## O que este código procura resolver

A Central reúne uma leitura rápida do produto e o aprofundamento em decisões, diagramas, componentes, marca e evidências. O shell permanece durante a navegação; o capítulo muda. URLs próprias e arquivos para baixar permitem compartilhar um assunto sem apresentar o projeto inteiro.

O código indica uma construção incremental: páginas editoriais estáticas convivem com exemplos interativos, animações de marca e versões históricas. Os primeiros cadastros separados facilitaram cada entrega, mas passaram a exigir sincronização entre menu, rotas e leitura sequencial. A abertura automática buscava tornar os assuntos visíveis e revelar o capítulo ativo. Agora essa heurística contraria a preferência confirmada de iniciar tudo fechado.

A memória temporária do backlog tem um propósito específico: devolver a pessoa ao mesmo conceito, grupo aberto, posição e foco. Ela não armazena contatos ou dados de produto. Foi preservada.

## Decisões arquiteturais e seus limites

| Escolha | O que permite | Limite e cuidado |
| --- | --- | --- |
| SPA com shell persistente | Navegação contínua, foco e leitura anterior/próxima | Estado do menu não deve ser inferido do nome da página |
| Markdown e metadados no build | Conteúdo versionado, URLs e downloads rastreáveis | Atualizar texto exige build; isso não é um CMS |
| Primitivos compartilhados | Temas, acessibilidade e exemplos consistentes | Importar o barrel inteiro pode carregar código dispensável |
| Carregamento por página | Capítulos pesados só chegam quando utilizados | A página inicial também precisa respeitar essa separação |
| Movimento como apresentação | Orientação visual e expressão da marca | A preferência do sistema precisa funcionar durante a sessão |
| Demonstrações locais | Explorar componentes sem escrever nos dados dos apps | Exemplos não comprovam integração ou benefício operacional |

Uma evolução futura pode precisar de busca ou edição remota, mas isso não justifica introduzir serviços, autenticação ou cache de API nesta revisão. O problema atual é estruturar o conteúdo e o carregamento já existentes.

## Navegação previsível

Antes, grupo ativo, URL e rótulos determinavam a expansão:

```tsx
const [open, toggle] = useNavExpansion(
  path,
  group === activeGroup ||
    group === "Produto" ||
    group === "Experiência de uso",
);
```

Depois, o estado controlado pelo shell começa fechado. A expansão manual e a troca de página têm regras distintas:

```tsx
const [navigation, dispatch] = useReducer(
  navigationExpansion,
  path,
  initialNavigationExpansion,
);

<NavDisclosure
  open={navigation.open.has(id)}
  onToggle={() => dispatch({ type: "toggle", id })}
/>;
```

Todos os grupos e submenus começam fechados, inclusive ao entrar diretamente em um capítulo. A pessoa pode abri-los ou fechá-los manualmente. Ao concluir a navegação para outra página, o menu abre o grupo e a subseção do destino e fecha os demais. Isso também vale para links no conteúdo, leitura anterior/próxima e histórico. Alterar apenas hash ou query não muda essa escolha; recarregar reinicia tudo fechado. Não há persistência em storage. O menu móvel fecha após mudar de página.

A assinatura do evento `onResolved` do router distingue entrada inicial de uma navegação concluída. O reducer é puro e usa os metadados do registro, sem depender dos rótulos ou procurar grupos pelo prefixo da URL. A seleção da página e a expansão do seu ramo passam a acompanhar o mesmo destino.

O botão, o ícone, o indicador de expansão e o painel acessível têm um único componente. A identidade usa IDs estáveis, como `product` e `components`, separados dos rótulos em português. Renomear uma seção não precisa alterar o seu controle ou sua identidade React. Os painéis recolhidos ficam inertes, com `aria-hidden`; os botões preservam `aria-expanded` e `aria-controls`.

Antes, cadastrar uma página significava sincronizar listas independentes:

```tsx
const Pages = [{ path: "/product/delivery", component: DeliveryPage }];
const Navigation = [{ group: "Produto", label: "Versão atual", path: "/product/delivery" }];
const current = PageNavigation.find((item) => item.path === path);
```

Depois, os metadados referenciam um loader por ID tipado. O router é o responsável por importar as views; o registro também pode ser usado por testes sem executar módulos de navegador:

```tsx
{
  id: "product-delivery",
  path: "/product/delivery",
  label: "Versão atual",
  groupId: "product",
  view: "DeliveryPage",
}

const current = PagesByPath.get(path);
```

Menu, metadados de localização e sequência de leitura são derivados desse registro. As regras especiais do backlog, exemplos isolados e redirecionamentos continuam explícitas. O shell recebe o contexto de leitura pronto, sem combinar buscas e condicionais aninhadas no JSX.

## Dependências e catálogo sob demanda

Antes, a home importava páginas não visitadas e consumia o ponto de entrada agregado da biblioteca:

```tsx
import { Button } from "@chama/ui";
import { FoundationPage } from "./FoundationPage";
```

Depois, a importação expressa a dependência utilizada e o capítulo é adiado:

```tsx
import { Button } from "@chama/ui/button";

const FoundationPage = lazyRouteComponent(
  () => import("./FoundationPage"),
  "FoundationPage",
);
```

Os novos exports são aditivos: os consumidores existentes de `@chama/ui` continuam compatíveis. A implementação dos componentes e as regras dos apps não foram alteradas.

O índice do catálogo usa resumos, grupos e URLs. As demonstrações são carregadas individualmente com Suspense; abrir o catálogo não executa todos os exemplos. Os componentes têm IDs próprios, sem depender do nome apresentado para selecionar uma demonstração com cast. Metadados ausentes mostram a página de não encontrado em vez de uma tela vazia ou do índice errado.

## Movimento, imagens e memória

Antes, cada consumidor criava sua própria assinatura:

```tsx
function subscribe(listener: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}
```

Depois, um provider observa a preferência e os componentes apenas leem seu valor. O MediaQueryList é reutilizado. Há uma assinatura própria da Central para essa consulta; a assinatura interna do Framer Motion é contada separadamente. A configuração de movimento cobre o shell e os exemplos isolados, e a mudança da preferência atualiza também o alternador de tema.

O modo reduzido usava três PNGs de alta resolução, somando 3,46 MB transferidos no ensaio. O modo animado já utilizava seis camadas WebP, com cerca de 150 KB. A refatoração reutiliza essas mesmas camadas em posição de repouso, sem observar a rolagem quando o movimento está reduzido. Os originais permanecem como fallback de falha, sem novas ilustrações ou compressão dos arquivos canônicos.

No ensaio inicial, a home mantinha 79 assinaturas da preferência reduzida. Elas continuaram em 79 após a navegação: isso indica duplicação de assinaturas, não um vazamento demonstrado. O heap observado passou de aproximadamente 4,56 MB para 8,81 MB após quatro ciclos por capítulos, junto do carregamento de novos módulos. Os nós DOM e os listeners não cresceram proporcionalmente. Esse recorte não autoriza atribuir o aumento a vazamento.

O relatório separa heap JavaScript, nós DOM, módulos e bytes de imagem. Memória de bitmaps/GPU não está incluída no heap JavaScript. Caches aquecidos e histórico também precisam ser considerados antes de investigar retenção indevida.

## Complexidade e oportunidades de cache

Antes, cada aresta percorria os nós novamente:

```tsx
const source = nodes.find((node) => node.id === edge.source);
const target = nodes.find((node) => node.id === edge.target);
```

Depois, o índice é construído para o diagrama selecionado e compartilhado entre canvas e detalhe:

```tsx
const model = useMemo(() => indexDiagram(sheet), [sheet]);
const source = model.nodesById.get(edge.source);
const target = model.nodesById.get(edge.target);
```

| Operação | Antes | Depois | Memória e limite |
| --- | --- | --- | --- |
| Metadados da página | O(P) por busca | Consulta média O(1) no Map | Índice finito O(P) |
| Agrupamento do menu | Filtros repetidos ao renderizar | Preparação linear; renderização O(P) | A interface ainda precisa renderizar seus itens |
| Endpoints das arestas | O(E × V) | O(V + E), incluindo o índice | Índice completo O(V + E + L), com raias e saídas |
| Detalhe selecionado | Varredura de nós e arestas | Nó por ID e saídas por origem | A apresentação percorre as saídas existentes |
| Markdown | O(M) quando recalculado | O(M) quando muda; reutilização local | Retém o documento atual, sem cache global ilimitado |

P é o número de páginas; V, nós; E, arestas; L, raias; M, tamanho do documento. Map oferece consulta média constante, sem prometer limite constante em todo caso teórico. Os maiores diagramas existentes têm apenas 18 nós: indexar é uma melhoria de clareza e crescimento previsível, sem afirmar que o diagrama atual travava.

O parse dos três documentos ensaiados levou aproximadamente 0,02–0,04 ms por execução em Node, com 1000 repetições. Isso não é a latência de uma interação no navegador e não foi tratado como gargalo prioritário.

O separador de capítulos é compartilhado e ignora títulos dentro de código literal. Blocos repetidos usam posições de origem como chave; seções repetidas recebem sufixos determinísticos. Os IDs únicos já existentes permanecem. Os tipos distinguem código, lista e os demais blocos, sem combinações de campos opcionais sem sentido.

Assets com nome baseado no conteúdo podem receber cache longo e `immutable`. HTML e `release.json` revalidam para apontar à publicação atual. Não há novo service worker, cache de API ou armazenamento permanente de conteúdo. Os assets anteriores continuam disponíveis para abas abertas.

## SOLID aplicado ao contexto

| Princípio | Aplicação concreta |
| --- | --- |
| Responsabilidade única | Registro descreve páginas; seletores resolvem leitura; componentes apresentam e controlam interação |
| Aberto/fechado | Uma página comum é acrescentada ao registro sem editar a lógica do shell e do menu |
| Substituição | Preservar os contratos dos componentes, URLs e loaders; não há uma hierarquia de classes que justifique inventar uma violação de LSP |
| Segregação de interfaces | Grupo e subseção recebem apenas seus itens; arestas recebem seus endpoints, não o grafo inteiro |
| Inversão de dependência | Apresentação recebe metadados e modelos preparados, em vez de procurar dados no catálogo global |

SOLID não exige criar classes, repositórios ou serviços para uma página estática. Também não transforma toda repetição em um problema: uma síntese editorial e um relatório aprofundado têm públicos e funções diferentes.

## Resultados e próximos cuidados

O ensaio comparou contextos novos de Chrome no mesmo host, viewport 1440×1100, sem limitação artificial de rede ou CPU. O código da comparação está versionado. Os tamanhos de JavaScript usam o corpo descomprimido dos mesmos recursos carregados; gzip foi recalculado no mesmo nível para evitar comparar a compressão da Vercel com um preview local sem compressão.

| Métrica da home | Antes | Depois no candidato local | Leitura |
| --- | --- | --- | --- |
| JavaScript inicial total | 869.671 bytes | 530.981 bytes | Aproximadamente 39% menos código carregado |
| Gzip recalculado igualmente | 265.586 bytes | 166.548 bytes | Aproximadamente 37% menos bytes comprimidos |
| Imagens com movimento reduzido | 3.460.087 bytes | 150.010 bytes | Aproximadamente 96% menos bytes de imagem |
| Assinaturas próprias da preferência | 79 | 1 | Sem multiplicar a consulta por link |
| Heap frio, movimento reduzido | 4.588.272 bytes | 4.167.976 bytes | Uma observação; não é promessa de economia constante |
| Heap após quatro ciclos | 8.822.428 bytes | 8.638.376 bytes | Novos módulos, caches e histórico impedem inferir vazamento a partir desse valor |

A sequência visitou Solicitar contato, Backlog, Tecnologias, DataTable e Home quatro vezes no mesmo documento SPA. No candidato, a assinatura própria permaneceu em 1 e a consulta não foi recriada a cada rota. Os recursos do modo normal e do reduzido somaram os mesmos 150.010 bytes de imagem. O aviso de um chunk acima de 500 KB permanece; não foi ocultado por configuração.

Esses números identificam os candidatos ensaiados, não uma estimativa de tempo até interagir em todos os dispositivos. Tamanho de pacote, acessibilidade automatizada e ausência de erros não comprovam ganho de usabilidade. A confirmação no endereço publicado fica no relatório da entrega.

Os limites funcionais dos apps continuam nos respectivos capítulos. Esta revisão não acrescenta autenticação, persistência de produção ou funcionalidades ao produto. Publicação da Central não significa submissão ao Classroom ou apresentação realizada à banca.
