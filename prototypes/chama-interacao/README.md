# Chama · prévia conectada de interação

Primeira rodada de loja desktop responsiva e entregador no celular. Aparência provisória com os componentes shadcn/ui existentes; não substitui o piloto ou a identidade visual em refinamento.

## Abrir

Na raiz do projeto:

```sh
npm run dev:prototype
```

[Início e controles](http://localhost:4310/) · [Loja](http://localhost:4310/loja.html) · [Entregador](http://localhost:4310/entregador.html).

Para testar o build:

```sh
npm run build:prototype
npm run preview:prototype
```

O preview usa [localhost:4311](http://localhost:4311/). O mock funciona tanto no desenvolvimento quanto no preview; os arquivos `dist` sozinhos não oferecem o serviço. Não há serviço externo, banco ou deploy nesta rodada.

## Percorrer em duas abas

1. Na loja, selecionar **Loja da Esquina**. No entregador, selecionar **Rafael Oliveira**.
2. Preencher uma referência livre e mensagem na loja; conferir o telefone de retorno e enviar.
3. Ler o mesmo contato no entregador. O link de ligação usa `tel:`; abrir o discador não atende o contato.
4. Abrir “Já conversei”, cancelar e conferir a pendência. Depois confirmar a conversa e acompanhar a atualização na loja.
5. Testar a dupla **Mercado Central / Luana Santos**. Identidade, saída e aparência em um app não modificam o outro.

O início oferece carregar exemplos, reiniciar a sessão, pausar uma loja e provocar falhas. Esses controles estão fora das interfaces do produto. Os exemplos usam participantes e telefones fictícios. Os testes conferem o link de ligação sem efetuar chamadas.

## Comportamento incluído

Validação ao sair do campo e ao enviar; correção após tentativa inválida; dados preservados em falha; duplicidade consciente; tentativa de envio reconhecida após resposta incerta; contatos recortados por dupla; leitura manual preservada; lista por botão ou gesto; confirmação explícita; atualização entre abas; temas Sistema/Claro/Escuro por app; aviso e invalidação ao reiniciar o mock.

Os contatos vivem no servidor local em memória. Recarregar uma aba consulta a mesma sessão; reiniciar o servidor ou cenário cria outra. Apenas identidade de demonstração e aparência são preferências locais. Não há autenticação de produção ou fila offline de envio.

Admin, apoio, contato habitual, instalação PWA e design system final pertencem às rodadas seguintes. Não foram retirados do escopo do produto.

## Verificar

```sh
npm run typecheck:prototype
npm run check:prototype
npm run test:prototype
npm run test:prototype:e2e
```

O teste de navegador usa o preview ativo em 4311, ou `CHAMA_PROTO_URL` para outro endereço. Usa Playwright/Chrome e `axe-core` disponibilizado pelo ambiente de testes; `CHAMA_PROTO_AXE_SCRIPT` permite indicar outro caminho de `axe.min.js`. Não adiciona bibliotecas ao produto. Nesta execução, axe-core foi instalado somente no diretório temporário de QA, pois a dependência declarada não estava disponível em `node_modules`.

Evidências em `output/playwright/chama-interacao/`: relatório dos percursos, auditorias automáticas e capturas em claro/escuro. Viewports móveis são emulação de Chrome; gesto, discador e retorno em aparelho físico ainda precisam de validação.
