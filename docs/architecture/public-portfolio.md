# Publicação do Chama

A Central usa [chama-central.vercel.app](https://chama-central.vercel.app). Loja, Entregador, Admin e Marca preservam os endereços listados no README. O alias antigo da Central continua compatível. O nome interno de um projeto de hospedagem não define o endereço canônico apresentado às pessoas.

## Artefatos

`npm run build:release` constrói a Central com rotas dos apps e os quatro frontends independentes. Os artefatos ficam em `output/releases`, ignorado pelo Git. Cada `release.json` identifica componente, revisão, estado da fonte e horário. `npm run build` também empacota a API; seu release inclui o hash SHA-256 do bundle.

A preparação exige vínculos privados explícitos com os projetos existentes (`CHAMA_VERCEL_BINDINGS`), valida seus nomes/IDs e só disponibiliza a pasta de deploy depois de concluir configuração e cópia. A CLI não deve ser chamada em uma pasta incompleta ou sem esse vínculo.

A entrega só é publicada após os checks. O artefato de produção é preparado sem promoção automática, conferido em endereço próprio e então promovido. Os mesmos arquivos validados são usados na promoção. A revisão anterior permanece disponível para retorno.

## API e configuração

O navegador usa `/api` na própria origem. A hospedagem encaminha as operações por HTTPS à API dedicada. A API escuta em loopback, usa um usuário de serviço sem privilégios e executa um bundle somente leitura, sem depender do checkout ou de tsx em produção.

Configurações de ambiente, chaves de Web Push e snapshots de transferência ficam fora do repositório e dos artefatos públicos. O modelo de unit está em `ops`; a instalação utiliza caminhos do ambiente e preserva os controles existentes. Nenhuma chave deve entrar em logs ou relatórios publicados.

A API compartilha uma operação demonstrativa em memória. Contatos, configurações e invalidações SSE pertencem à mesma operação. Não há salas por visitante, banco ou autorização de produção. O handoff de uma atualização pode transferir um snapshot validado de contatos, configurações e recibos B11; ele é consumido uma vez e não oferece armazenamento durável. Vínculos temporários de push podem exigir nova ativação após reiniciar.

## Verificar e operar

A [entrega final](../entrega-final/README.md) contém o roteiro reproduzível e o registro de publicação. A verificação pública usa uma sessão nova, sem autenticação da hospedagem, e confere a identidade do release, navegação e recursos. Testes que criam, limpam dados ou exercitam push usam uma API descartável.

Previews privados e pilotos obsoletos são encerrados depois da conferência dos destinos públicos. A recuperação privada retém as configurações e os estados necessários ao retorno. Não se deve remover handlers globais de rede para aposentar uma publicação específica.

## Limites

A publicação utiliza os serviços e planos existentes, sem contratação de nova infraestrutura. Há consumo das cotas da hospedagem e da VPS. Não se garante custo zero, SLA, persistência ou entrega de notificações. A documentação estática pode continuar acessível durante uma falha da API; os apps informam a falha e preservam rascunhos locais.

A disponibilidade e os resultados são observações datadas. Instalação/permissão Android foram relatadas por Gabriel; o ciclo físico completo de push e o iPhone não são certificados pelos testes de navegador. Não houve pesquisa com usuários ou medição de benefício operacional.

B11 revisado usa protocolo 3 e troca coordenada de API/consumidores, com suspensão breve de escritas. Abas antigas pedem recarga. O [contrato](public-demo.md#b11--concorrência-prazo-e-handoff) descreve a transferência e o limite de rollback após novas escritas.
