# Componentes UI compartilhados

O monorepo já usa TypeScript, Tailwind CSS 4 (plugin Vite) e shadcn/Radix.
Não é necessário executar `shadcn init`, instalar Tailwind ou reinstalar TypeScript.

O `components.json` da raiz aponta para `src/components/ui` e `src/styles.css`;
esses caminhos pertencem à aplicação legada. Os apps Nx consomem componentes de
`@chama/ui`, em `packages/ui/src`, e estilos de `packages/ui/src/styles.css`.
Este diretório `packages/ui/src/components/ui` é a pasta `components/ui` do pacote
compartilhado. Centralizá-la mantém os componentes reutilizáveis e evita importar
código da aplicação legada ou duplicar temas. Para adicionar componentes seguindo
esse padrão, coloque-os aqui e exporte-os por `packages/ui/src/index.ts`.
Não é necessário criar `/components/ui` na raiz do sistema de arquivos.

## CardDeckCarousel

Origem: componente Card Deck Carousel fornecido por Gabriel nesta conversa.
`card-deck-carousel.tsx` contém o deck e os tipos; `card-deck-carousel.css` contém
os estilos isolados `.cd-*`; `card-deck-landscapes.ts` mantém a paisagem gerada em
canvas para slides sem imagem. A quebra inválida em `.join()` do exemplo foi
substituída por CSS importado. Lucide fornece os ícones das setas e já estava
instalado no workspace; foi declarado como dependência de `@chama/ui`.

```tsx
import { CardDeckCarousel } from "@chama/ui";

<CardDeckCarousel slides={photos} scatter={9} aspect="3 / 4" />
```

API original preservada, com extensões para cartões interativos:

- `activeIndex` e `onChange`: seleção controlada; `id` em cada slide estabiliza a
  identidade durante chegadas, remoções e seleção externa.
- `renderSlide(slide, index, active)`: conteúdo React em vez de fotografia.
- `autoHeight`: mede o card ativo com ResizeObserver para mensagens completas.
- `disabled`: cancela gesto/transição e impede navegação durante uma operação.
- `loop` (padrão true) e `showCaption` (padrão true).

O Entregador mantém os contatos e a confirmação no serviço existente e usa
`autoplay={0}`, `autoHeight`, `activeIndex` e conteúdo de ContactFocus. O deck só
seleciona contatos; nunca confirma uma conversa. Os cards posteriores são inert e
aria-hidden. Ações internas não iniciam o arrasto, e pointercancel/rolagem/perda de
foco cancelam gestos pendentes. Mudanças na preferência de movimento são observadas.

O exemplo `apps/entregador/src/components/demo.tsx` está na rota
`/__demo/carrossel` com as seis URLs Unsplash fornecidas. A query `?painted=true`
exercita o fallback sem fotografias. O exemplo é carregado sob demanda; o fluxo de
contatos não solicita imagens Unsplash ou executa a pintura de paisagens.

## SwipeToConfirm e ConfirmPanel

Origem: componentes fornecidos por Gabriel para melhorar a confirmação do
Entregador. `swipe-to-confirm.tsx` preserva as props do exemplo e exporta também
`SwipeState`, `SwipeToConfirmProps`, `ConfirmRow` e `ConfirmPanelProps`. O CSS
isolado `.stc-*` está no arquivo irmão, com tokens shadcn e variáveis de extensão
`--stc-*`. Não há provider adicional, imagens externas ou instalação de stack.
Lucide e Radix já estavam disponíveis; Lucide foi declarado no app para o ícone
do demo. O painel usa Dialog de Radix para foco, Escape e modalidade.

```tsx
import { SwipeToConfirm, ConfirmPanel } from "@chama/ui";

<SwipeToConfirm
  label="Deslize para confirmar"
  doneLabel="Conversa confirmada"
  color="#134E4A"
  onConfirm={confirmConversation}
/>
```

`onConfirm` deve retornar a operação assíncrona real e lançar em caso de erro.
O controle bloqueia reentradas, mantém loading enquanto a promessa está pendente
e só chama `onDone` após sucesso. `resetAfter={0}` mantém o sucesso. Erro permanece
legível até nova tentativa. Timers, RAF e resultados de operações desmontadas
são limpos/ignorados. O componente não armazena contatos nem altera a fila.

Enter/Espaço confirmam; setas ajustam o progresso e Home/End levam aos extremos
sem confirmar. Dois toques no puxador oferecem a alternativa já existente no app.
Arrasto incompleto retorna com mola; cancelamento, perda de captura/foco, rolagem
ou mudança de tamanho não confirmam. Movimento reduzido é observado durante a
sessão. `data-deck-no-drag` mantém esta interação independente do carrossel.

O Entregador usa a faixa diretamente em `ConfirmConversation`, ligada a
`useConfirmContact`, com limiar de 90%. As extensões locais em `courier.css` deixam
o repouso/loading neutros e usam teal/sálvia durante o arrasto e no sucesso.
A faixa fica à esquerda do ícone de ligar, na mesma linha. O restante dos apps
mantém seu tema. Sucesso fica visível por
900ms antes do próximo contato (80ms com movimento reduzido).

`ConfirmPanel` mantém as apresentações `auto`, `card` e `sheet`, sem acrescentar
uma segunda etapa ao fluxo do Entregador. O demo financeiro fornecido foi isolado
em `apps/entregador/src/components/swipe-confirm-demo.tsx`, rota
`/__demo/confirmacao`, carregada sob demanda. Contém Send/Pay/Delete simulados,
primeira tentativa de Pay com erro, reset e moldura de celular. Nenhuma dessas
operações executa pagamento ou exclusão.

Verificação de integração: `tools/quality/swipe-confirm.mjs`, usando a rota HTTPS
e o Chrome com sandbox do runner do projeto. Evidências em
`docs/evidence/swipe-confirm-teal/`; emulação não substitui aparelho físico.
