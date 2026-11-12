# Chama

Uma entrega tranquila começa com uma conversa. O Chama permite que uma loja solicite retorno ao entregador e que a operação acompanhe o atendimento, preservando o telefone pessoal do profissional. Protótipo funcional do teste prático WeFit, no cenário fictício da WeFind.

## Experimentar

1. No **Solicitante**, informe uma referência livre, telefone fictício com DDD e mensagem. O botão de exemplo só preenche o formulário: você confirma o envio.
2. Troque para **Entregador** pelo seletor de perfil na mesma aba. Confira o aviso simulado e confirme o atendimento depois do retorno.
3. No **Admin**, acompanhe o mesmo contato, use os filtros e consulte os detalhes. Em **Configurações**, altere o contexto ou pause/retome novos contatos.

Os dados vivem na memória desta aba. Recarregar apaga contatos e configurações; abas/dispositivos não sincronizam. Não há envio real de mensagem, banco ou autenticação. Login é opcional no escopo do teste.

## Executar

Node.js 22.12 ou superior e npm:

```bash
npm ci
npm run dev
```

Abra a URL indicada pelo terminal (porta solicitada: 3000). Para a versão de produção:

```bash
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

## Verificar

```bash
npm test
npm run typecheck
npm run check:app
npm run build
```

Para repetir o percurso de navegador, mantenha o preview rodando em outro terminal e instale o Chromium do Playwright, se necessário:

```bash
npx playwright install chromium
npm run test:e2e
```

O teste usa `http://localhost:4173`; `CHAMA_BASE_URL` permite apontar para outro endereço. `CHAMA_BROWSER_CHANNEL=chrome` usa Chrome instalado. No Linux, execute o navegador como usuário não root para manter o sandbox ativo. `CHAMA_EVIDENCE_DIR` altera a pasta de evidências (padrão: `test-results`, ignorada pelo Git).

## Documentação

| Documento | Conteúdo |
| --- | --- |
| [Primeira versão](docs/primeira-versao.md) | O que funciona, arquitetura, limites e roteiro de apresentação. |
| [Regras e decisões](regras.md) | RN01–RN09 e decisões P01–P04/L01–L08, com justificativas e histórico. |
| [Requisitos](docs/requisitos.md) | Problema, objetivos, perfis e escopo original. |
| [Fluxos](docs/fluxos.md) | Jornadas e estados esperados. |
| [Critérios de aceite](docs/criterios-aceite.md) | Cenários verificáveis e rastreabilidade. |
| [Validação](docs/validacao-v1.md) | Testes executados, capturas e limitações da verificação. |
| [Design](DESIGN.md) | Direção visual, referências inspecionadas e tokens. |

Briefing: [desafio-wefit_3.pdf](https://drive.google.com/file/d/1ItUDhsEGV5JfOsER3X8_MwW1Jv9NjNKq/view), fonte da documentação inicial de 12/11/2026. O prazo/sessão de construção (L07) ainda depende de alinhamento com a pessoa recrutadora. As decisões de produto nesta versão são hipóteses documentadas para avaliação.
