# Chama — preservação apenas no remoto

Decisão de Gabriel em22/12/2026: retirar o projeto da Pure Pandora e mantê-lo neste repositório privado pessoal. O antigo remoto do processo Wefit/WeLearn estava indisponível; nenhuma sincronização com ele foi presumida.

O histórico e as branches locais foram importados sem reescrita. O main disponível de integração anterior era `0bc61dac99b81c517ec80280294be1991cde104b`. A antiga main local está em `archive/local-main-before-migration`; refs do antigo origin em `archive/previous-origin/*`; a versão independente da marca em `archive/brand-preview-20261112`; a avaliação local não versionada em `archive/wip-system-home-20261222`. O commit de retirada altera apenas documentação.

## Arquivos de recuperação

A [release de preservação](https://github.com/Gabriel300p/chama/releases/tag/host-retirement-20261222) guarda os bundles Git originais e três tar.zst.age: entregas/evidências/estado/configuração, caches exclusivos completos e diretórios Git originais completos(incluindo objetos sem referência em branches). Os três grupos têm manifests e SHA256SUMS próprios. Todos os assets foram efetivamente baixados novamente e seus hashes conferidos; houve restauração real dos arquivos e verificação funcional dos bancos de objetos Git.

Os arquivos `node_modules`, Nxcache e venv das árvores de desenvolvimento foram descartados como reconstruíveis; o package-lock foi preservado e as resoluções eram registry.npmjs.org ou links aos packages deste repositório. Os caches exclusivos do Chama foram guardados integralmente no arquivo complementar. Isso não constitui um teste novo de build. Versões observadas: Node24.23.0/npm11.21.3; seguir os comandos e requisitos do projeto ao reconstruir.

Os dados/configurações históricos podem conter credenciais e foram cifrados antes do envio. A chave age específica deste projeto está em `/etc/chama-archive/age.key`, sob custódia root(0600/diretório0700) na Pure. A chave não está no GitHub. Guardar uma cópia própria da chave antes de desativar o host. Código e branches podem ser clonados normalmente sem ela; apenas os tar.age dependem da chave.

Para recuperar entregas, conferir os SHA256SUMS, criar uma pasta privada vazia e executar `age -d -i SUA_CHAVE ARQUIVO.tar.zst.age | zstd -d | tar --numeric-owner -xpf - -C RESTORE_PRIVADO`. Os caminhos são relativos e incluem prefixos root/,opt/,var/,etc/. Não extrair sobre produção nem ativar configurações antigas automaticamente; arquivos que contenham credenciais permanecem privados.

## Estado do host

As13cópias de desenvolvimento, caches e instalações nativas foram retiradas. API, histórico e preview Chama encerrados; aliases exclusivos10000 e11443 retirados. As portas9443/10443 já pertenciam a Pandora/Lume e foram preservadas. Não há serviço ou checkout local a reiniciar: uma nova materialização exige pedido explícito do dono. As Actions deste repositório estão desativadas; não houve compra, LFS ou nova rotina de monitoramento. Registros operacionais e a chave de recuperação permanecem sob custódia no host.
