# Revisão da home e acesso à landing da marca

Escopo: ilustrações de sacola/terminal e prancheta/status/gráfico, h1 “O bairro chama.” e acesso à landing no menu e capítulo da marca. Capacete/café preservado byte a byte. Geração pela ferramenta integrada, com prompts e proveniência em `packages/assets/src/illustrations/apps`.

A conferência local da home cobriu 1440, 1024, 768 e 390px nos dois temas, nove auditorias Axe sem violações, imagens completas, cards e prints da apresentação. Tipos e lint passaram nos apps docs e marca. A revisão visual observou a família fosca teal/sálvia/creme, margens e hierarquia dos três cards; isso não representa nova aprovação visual de Gabriel nem pesquisa de uso.

Publicado e conferido na [Central pública](https://chama-portfolio.vercel.app), com [landing em /marca/](https://chama-portfolio.vercel.app/marca/), e no [Tailscale existente](https://pure-pandora.tail323ebb.ts.net:14443/). [Registro de implantação](publication.json), [readback público](public-readback.json) e [privado](private-readback.json).

Os relatórios finais [público](public-browser-report.json) e [privado](private-browser-report.json) passaram em oito combinações de largura/tema, com nove auditorias Axe cada. O navegador abriu a landing pelo menu desktop e móvel, percorreu as imagens com carregamento sob demanda e verificou a presença do link no capítulo da marca. Na execução pública, a nova aba foi configurada e conferida explicitamente em 1440 e 390px. O readback comparou 31 arquivos ao artefato publicado, incluindo fontes, fotografias e ZIP do kit, sem credenciais ou desativação de proteções.

Capturas públicas inspecionadas: [home desktop](dark-1440.png), [home móvel](dark-390.png) e [landing móvel](landing-390.png). A hierarquia e os espaços dos cards se mantêm, o título curto cabe no celular e o novo link aparece no menu. O hash do kit permanece `384435b79bc3218e8ecb6d594bf0336ae16aadf9a0e999abcb3ab949d65364a8`.

As primeiras tentativas do roteiro encontraram duas limitações do teste: menu fechado ao iniciar o segundo tema em viewport móvel e espera por decode de imagens lazy ainda fora da tela. O roteiro agora restaura a largura inicial e percorre as imagens visíveis; os relatórios finais acima correspondem à execução concluída. O estado pendente do build público se limitava ao readback privado de evidência; revisão e explicação estão no registro de implantação. Não houve nova assinatura, servidor ou plano pago; geração integrada e implantação consomem os recursos e cotas existentes.
