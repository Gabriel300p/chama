# Chama

Protótipo funcional para solicitar contato com um entregador, notificar esse profissional e acompanhar o atendimento na operação da WeFind, empresa fictícia de entregas. Projeto do teste prático da WeFit.

## Documentação

| Documento | Conteúdo |
| --- | --- |
| [Requisitos](docs/requisitos.md) | Problema, objetivos, perfis, escopo, requisitos e necessidades de dados. |
| [Regras e decisões](regras.md) | RN01–RN09, hipóteses, pendências P01–P04 e registro de decisões. |
| [Fluxos](docs/fluxos.md) | Jornada de cada perfil, estados de tela e comportamento compartilhado. |
| [Critérios de aceite](docs/criterios-aceite.md) | Cenários verificáveis, rastreabilidade e roteiro de apresentação. |

Fonte: [desafio-wefit_3.pdf](https://drive.google.com/file/d/1ItUDhsEGV5JfOsER3X8_MwW1Jv9NjNKq/view), consultado em 12/11/2026. As seções do PDF são citadas nos documentos para permitir conferência.

## Estado do projeto

A base é um template React com TypeScript, Vite e TanStack Router. Esta documentação descreve o produto a construir; não representa funcionalidades já implementadas. As propostas registradas ainda precisam ser decididas durante a construção.

## Executar localmente

Com Node.js compatível com as dependências do projeto e npm disponíveis:

```bash
npm ci
npm run dev
```

O comando de desenvolvimento solicita a porta 3000. Se ela estiver ocupada, o Vite seleciona outra porta; consulte a URL exibida no terminal.

```bash
npm run build
npm run preview
```

O primeiro comando gera a versão de produção; o segundo permite visualizá-la localmente.

## Como manter a documentação

Antes de implementar uma hipótese, registre sua decisão e justificativa em [regras.md](regras.md). Atualize os requisitos, fluxos e critérios afetados. Se uma decisão mudar, acrescente uma entrada ao histórico preservando a decisão anterior. Os cenários de aceite começam como não executados e só devem receber resultado após verificação.
