# Serviço compartilhado — evidências de 16/11/2026

O fluxo foi verificado em três contextos independentes de Chrome, com sandbox e TLS verificado, no HTTPS privado dos três apps. [Relatório integrado](https-report.json): nove grupos passaram, sem erros de página ou requisições HTTP inseguras. Criação e confirmação nas duas duplas propagaram em 225–275 ms nesta execução; isso não constitui benchmark ou SLA.

Os grupos incluem cancelamento/confirmacão do reinício, preservação ao recarregar, confirmação manual, métricas do admin, perda simulada de resposta com retry sem duplicação, tentativa offline sem fila, recuperação de contatos criados durante a desconexão e isolamento dos cenários locais. O conjunto final foi restaurado para os 184 registros de exemplo.

[Readback dos arquivos publicados](https-readback.json): HTML e sete assets de entrada idênticos aos builds locais, com o mesmo snapshot consultado pelas três origens. [Reinício do processo](process-restart.json): uma solicitação descartável criada antes do restart desapareceu, uma nova sessão restaurou os exemplos e os três apps consultaram o mesmo conjunto. Os snapshots têm horários distintos porque o teste de processo ocorreu depois do teste de navegador.

[Verificações nativas e limites](checks.json): 33 testes em nove arquivos; typecheck e lint dos 13 projetos; build da API e cinco apps web; fronteiras; regressão do solicitante em cinco grupos, incluindo acessibilidade. Houve uma falha de TypeScript na ligação de uma prop durante o desenvolvimento, corrigida e revalidada antes da publicação.

Capturas inspecionadas: [loja desktop](loja.png), [entregador celular](entregador.png), [admin desktop](admin.png). Composição existente preservada; sem overflow horizontal nas três capturas. Nenhuma pesquisa com usuários reais foi realizada. Os cenários de erro demonstram comportamento técnico, não melhora validada do processo de trabalho.

O código foi integrado localmente em `feat/chama-v1`, preservando a Central concorrente e o trabalho pendente em outros checkouts. Os três novos units usam o checkout integrado; o destino anterior da loja foi mantido. Não houve publicação pública, push Git remoto ou contratação de provedor. O consumo adicional observado foi aproximadamente 180 MiB em três processos, variando durante uso.
