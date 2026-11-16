# Recuperar piloto e protótipo

O código anterior à reorganização foi preservado no checkpoint `ab34973` e na tag `archive/chama-before-architecture-20261116`. Inclui o piloto integrado em `src`, o protótipo em `prototypes/chama-interacao`, seus testes/configurações e a última revisão visual do solicitante antes desta reconstrução.

Recupere em outro diretório, sem substituir o checkout ativo:

```sh
git worktree add --detach ../chama-historico archive/chama-before-architecture-20261116
cd ../chama-historico
npm ci
npm run dev:legacy
# Ou, separadamente:
npm run dev:prototype
```

Consulte o README daquele checkpoint para portas, comandos e limites de cada versão. Não execute os comandos históricos sobre os previews ativos. Para consultar arquivos sem criar checkout:

```sh
git show archive/chama-before-architecture-20261116:src/presentation/flows/home/pages/HomePage/index.tsx
git show archive/chama-before-architecture-20261116:prototypes/chama-interacao/README.md
```

Na árvore ativa foram retirados `src`, `prototypes`, o public/testes exclusivos, o plugin de inspeção Xprints e os comandos/configurações correspondentes. Essa retirada integral foi escolhida por Gabriel, substituindo a antiga proteção do scaffolding desse piloto. Os documentos de entrega e as evidências permanecem, identificados como históricos. Não há cópia oculta dessas aplicações na raiz atual.

O serviço `welearn-chama-preview.service` possui um override que serve a loja Nx atual: não deve ser encerrado por carregar um nome antigo. O preview do solicitante em HTTPS 17443 e o portal em HTTPS 14443 permanecem destinos da versão ativa.
