# Título em uma linha e pesos iguais à landing

Gabriel pediu “O bairro chama.” em uma linha e os pesos da landing. O título usa 500 e a frase de apoio 450. Foram igualados também eixo óptico, dimensionamento óptico, entreletras e entrelinha. O WOFF2 é idêntico nos dois apps, apesar dos aliases CSS distintos. A regra foi limitada à hero da Central.

A primeira conferência renderizada detectou o tema sobrescrevendo o peso e o shorthand compilado redefinindo ajustes ópticos. A correção usa especificidade local e propriedades explícitas. A implantação inicial não foi promovida; a final passou antes e depois da promoção. [Registro de publicação](publication.json).

Relatórios finais [privado](private-browser-report.json) e [público](public-browser-report.json): 1440, 1024, 768, 390 e 320px, nos dois temas; título com uma linha, sem overflow; onze auditorias Axe sem violações. Em 1440 e 390px, os valores tipográficos computados da Central são comparados diretamente à landing aberta pelo botão. Coincidem peso, eixo óptico, dimensionamento óptico, entreletras e entrelinha nos dois textos.

Capturas públicas inspecionadas: [desktop](dark-1440.png), [390px](dark-390.png) e [320px](dark-320.png). [Readback público](public-readback.json), [privado](private-readback.json) e [preservação dos outros apps publicados](other-apps-entries.json). O runtime foi construído de revisão limpa; o trabalho paralelo de Loja/UI foi preservado na integração Git. Usa as cotas existentes, sem novo plano pago ou servidor.
