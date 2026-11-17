# Primeira versão — Chama

> Registro de etapa histórica. Decisões, comandos e verificações abaixo correspondem à revisão indicada; consulte a [entrega consolidada](entrega-final/README.md) para o estado atual.

Implementação na branch `feat/chama-v1`, a partir de `5febcb5e6d808a134fcb1ed30c0d3062e4969132`. O objetivo é demonstrar o contato entre uma loja e um entregador, com controle operacional e privacidade dos telefones.

## O que funciona

| Visão | Comportamento |
| --- | --- |
| Solicitante `/` | Formulário com validação local; preenchimento opcional com exemplo; envio com estado de progresso; confirmação após criar o registro; acompanhamento dos contatos da sessão. |
| Entregador `/entregador` | Avisos simulados com referência, mensagem e telefone do solicitante; filtros; cópia do telefone; atendimento confirmado por ação manual com possibilidade de cancelar. |
| Admin `/admin` | Indicadores calculados sobre os registros; tabela em desktop/lista no celular; status, busca e período combinados; detalhes com telefones distintos e horários do aviso e atendimento. |
| Configurações `/configuracoes` | Nome da loja, nome/telefone do entregador e pausa/retomada de novos contatos; efeito nos próximos registros sem reescrever os anteriores; reinício com confirmação. |

P01–P04 e L01–L06/L08 desta primeira versão estão na seção 5 do [histórico de decisões](./product/historico-decisoes.md). L07, sobre o prazo e a sessão de construção, foi registrada como pendência de alinhamento com a pessoa recrutadora. As [regras vigentes](../regras.md) descrevem a entrega posterior.

## Arquitetura e limites

- React 19, TypeScript, Vite e TanStack Router do template original. Formulários com React Hook Form, Controller e Zod. `Button` e `Dialog` reutilizados.
- `src/domain/chama/service.ts` concentra as operações. A criação publica um registro e seu aviso de forma atômica. Snapshots imutáveis são compartilhados com os componentes por `useSyncExternalStore`, sem estados operacionais duplicados em cada perfil.
- Operações assíncronas têm atraso curto para demonstrar progresso. Reiniciar invalida operações em andamento; referência ou telefone inválidos e operação pausada não geram registro/aviso.
- Dados vivem na memória da aba. Navegar pelo seletor preserva os registros. Recarregar, abrir outra aba ou outro dispositivo inicia uma sessão independente. Não há banco, sincronização entre abas, persistência ou API HTTP de dados.
- Não há autenticação ou autorização para produção. A separação de perfis é uma ferramenta de demonstração. Nenhuma mensagem, ligação, SMS, push ou WhatsApp é enviada. Os telefones iniciais e exemplos são fictícios.
- A confirmação registra a declaração humana do entregador. Não comprova contato externo, leitura da notificação ou satisfação do solicitante.

## Referência visual e qualidade

A direção e as contribuições concretas de Nexus e B-Boss estão em [DESIGN.md](./design/README.md). Cores de suporte foram corrigidas após auditoria de contraste. Fontes são locais. Layout revisado em desktop e celular, com foco visível e respeito a movimento reduzido.

A referência quebrada do preview foi resolvida com um alias exato para `public/data/xprints.json` e metadados completos no catálogo. Nenhum arquivo em `src/scripts` ou `src/routes/xprints` foi editado. Os componentes do template fora do escopo não foram submetidos a uma reformatação geral.

Verificações e evidências estão em [validação](validacao-v1.md). `check:app` cobre os novos arquivos e os arquivos funcionais alterados; não afirma que toda a biblioteca original do template foi reavaliada.

## Roteiro para apresentar em poucos minutos

1. Abrir o Solicitante. Explicar o problema de expor o celular pessoal do entregador. Preencher uma referência nova, um contato fictício e uma mensagem. Enviar.
2. Trocar para Entregador pelo seletor, na mesma aba. Mostrar o mesmo registro, telefone de retorno e aviso simulado. Abrir a confirmação e cancelar para mostrar que leitura não muda o status.
3. No Admin, mostrar o contato pendente, os detalhes e o telefone interno do entregador separado do telefone para retorno.
4. Voltar ao Entregador, confirmar que retornou o contato e mostrar o novo status no Admin. Alternar filtros para exibir atendidos e pendentes.
5. Configurar a loja ou entregador, pausar e retomar novos contatos. Criar outro contato e mostrar que o anterior preserva seu contexto.
6. Explicar decisões e limites: um entregador fictício associado à operação, confirmação manual, sessão em memória, ausência de envio externo e próximos pontos para alinhar com produto. Deixar a pessoa avaliadora interagir por até 15 minutos.

O uso de IA incluiu leitura e organização do escopo, referências visuais, código das telas e serviço, testes automatizados e revisão de capturas. As hipóteses de produto não foram validadas com usuários reais nesta etapa.

## Ambiente atual

O link privado já solicitado usa Tailscale Serve na porta HTTPS 11443. O serviço `welearn-chama-preview.service` serve `dist/` via Vite Preview em loopback 51885, com reinício em caso de falha e inicialização no boot. Requer conexão à tailnet. Para atualizar esse ambiente, executar os checks e gerar `npm run build`; o servidor usa o novo `dist/`.

Esse processo atende à demonstração privada, sem representar uma implantação pública ou uma configuração de produção. O repositório continua sendo a entrega do teste.
