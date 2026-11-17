import { Link } from "@tanstack/react-router";
import oldSmoke from "../../../../../docs/evidence/chama-foundation-v01/product-smoke.json?url&no-inline";
import publicReport from "../../../../../docs/evidence/chama-portfolio/first-https-report.json?url&no-inline";
import checks from "../../../../../docs/evidence/chama-shared-service/checks.json?url&no-inline";
import readback from "../../../../../docs/evidence/chama-shared-service/https-readback.json?url&no-inline";
import report from "../../../../../docs/evidence/chama-shared-service/https-report.json?url&no-inline";
import restart from "../../../../../docs/evidence/chama-shared-service/process-restart.json?url&no-inline";
import { DemoLinks } from "../../shared/components/DemoLinks";
import { DocPage } from "./DocPage/DocPage";

function DeliveryPage() {
	return (
		<DocPage
			category="Produto / Versão atual"
			title="O que está construído hoje"
			description="Explore os três apps, entenda como se conectam e confira o que já foi verificado. Esta versão é demonstrativa, com limites e próximos passos explícitos."
			sections={[
				{
					id: "atual",
					title: "O que você pode explorar",
					content: (
						<>
							<div className="case-scope">
								<div>
									<h3 className="themed:font-brand-heading themed:font-display">
										Loja
									</h3>
									<p>
										Referência e mensagem, edição do contato na sessão,
										validação, confirmação de duplicidade, envio e
										acompanhamento. A pausa configurada pelo Admin bloqueia
										novos envios sem perder o rascunho; os dados continuam em
										memória.
									</p>
								</div>
								<div>
									<h3 className="themed:font-brand-heading themed:font-display">
										Entregador
									</h3>
									<p>
										Contexto do pedido, carrossel de contatos, abertura do
										discador e confirmação explícita pelo entregador. PWA
										instalável e instruções já publicados; uso em celulares
										físicos e apoio integrado ainda precisam de validação ou
										construção, respectivamente.
									</p>
								</div>
								<div>
									<h3 className="themed:font-brand-heading themed:font-display">
										Admin
									</h3>
									<p>
										Dashboard visual, contatos, lojas e entregadores com
										filtros, detalhe e exportação. Atividade recente integra o
										dashboard; ajustes de tabela ficam na própria listagem.
										Pausa por loja, reinício e tempo de atenção usam o mesmo
										serviço dos contatos. Apoio integrado continua pendente.
									</p>
								</div>
								<div>
									<h3 className="themed:font-brand-heading themed:font-display">
										Marca e documentação
									</h3>
									<p>
										Landing React, identidade aprovada, temas claro e escuro,
										diagramas e 24 componentes e composições documentados. No
										ambiente público da Central, Loja, Admin e Entregador têm
										interfaces escuras; a alternância claro/escuro na Central
										não significa que os três apps já ofereçam essa escolha. A
										evolução visual do Entregador está documentada
										separadamente.
									</p>
								</div>
							</div>
							<DemoLinks />
						</>
					),
				},
				{
					id: "loja-qualidade",
					title: "Loja: experiência e fechamento técnico",
					content: (
						<>
							<p>
								Formulário com revisão antes do envio, contato recolhível,
								acompanhamento com Gabriel e histórico responsivo. A revisão
								preserva o recibo aceito pelo servidor, reconcilia a seleção e
								evita repetir consultas ao trocar de página.
							</p>
							<p>
								<Link to="/engineering/loja">
									Conhecer a Loja, ver antes/depois e consultar as evidências →
								</Link>
							</p>
						</>
					),
				},
				{
					id: "admin-qualidade",
					title: "Admin: fechamento técnico e teste prático",
					content: (
						<>
							<p>
								O visual aprovado foi preservado. A revisão concentra os
								cálculos e links dos cards, sincroniza configurações entre abas
								sem apagar rascunhos e esclarece o alcance compartilhado do
								reinício.
							</p>
							<p>
								<Link to="/engineering/admin">
									Antes/depois, SOLID, riscos, critérios do teste e evidências →
								</Link>
							</p>
							<p>
								Publicação do Admin e da Central na Vercel. Submissão ao
								Classroom está fora deste fechamento; publicação não comprova
								entrega acadêmica.
							</p>
						</>
					),
				},
				{
					id: "entregador-qualidade",
					title: "Entregador: fechamento técnico",
					content: (
						<>
							<p>
								O app preserva conversas durante oscilações, distingue dados
								desatualizados de uma fila vazia e usa uma ilustração própria na
								recuperação. Instalação, push, carrossel e histórico têm
								automação; a validação física em Android e iPhone permanece
								obrigatória e pendente.
							</p>
							<p>
								<Link to="/engineering/entregador">
									Código antes/depois, performance, estados e critérios de
									encerramento →
								</Link>
							</p>
						</>
					),
				},
				{
					id: "integracao",
					title: "O mesmo registro atravessa os três apps",
					content: (
						<>
							<div
								className={
									'docs-callout bg-(--central-editorial-soft) border-solid border-l-(--central-editorial) my-6 [&_p]:mt-2 border-0 rounded-[10px] p-7 [&_strong]:text-(--central-editorial) [&_strong]:block [&_strong]:font-[family-name:"Chama_Display",_sans-serif] [&_strong]:text-size-xl [&_strong]:font-[550] max-760:p-6'
								}
							>
								<strong>Uma sessão demonstrativa compartilhada</strong>
								<p>
									A Loja registra o pedido na API em memória. Os outros apps
									recebem avisos de mudança por SSE e consultam o mesmo estado.
									A confirmação da conversa atualiza registros e indicadores.
								</p>
							</div>
							<p>
								Recarregar o navegador preserva os registros no servidor. Na
								Central, todas as pessoas e dispositivos compartilham a mesma
								operação fictícia. O Entregador pode ser instalado no celular e
								precisa de conexão. Reiniciar no Admin ou no serviço afeta
								todos. Cenários explícitos de demonstração continuam locais e
								isolados.
							</p>
							<p>
								A integração tem evidência nos previews privados e na Central
								pública por HTTPS. Os registros anteriores com dois visitantes e
								seis abas documentam a versão histórica com salas separadas. A
								existência de código compartilhado, sozinha, não seria evidência
								dessa integração.
							</p>
						</>
					),
				},
				{
					id: "evidencias",
					title: "Verificações e seus limites",
					content: (
						<>
							<p>
								Os registros de 16/11/2026 identificam revisão, ambiente e
								cenários. Incluem criação e confirmação entre perfis,
								recarregamento, reconexão, retry sem duplicação e reinício do
								processo.
							</p>
							<ul>
								<li>
									<a href={publicReport}>
										Primeira verificação HTTPS das sessões públicas · JSON
									</a>
								</li>
								<li>
									<a href={report}>
										Fluxos no navegador por HTTPS · relatório JSON
									</a>
								</li>
								<li>
									<a href={readback}>
										Conferência dos arquivos publicados · JSON
									</a>
								</li>
								<li>
									<a href={restart}>
										Reinício do processo e restauração dos exemplos · JSON
									</a>
								</li>
								<li>
									<a href={checks}>
										Checks do código e limites registrados · JSON
									</a>
								</li>
							</ul>
							<details
								className={
									"brand-history [&_summary]:cursor-pointer [&_summary]:min-h-12 [&_summary]:py-3 [&_summary]:text-(--chama-ui-link)"
								}
							>
								<summary>Consultar evidência de uma revisão anterior</summary>
								<p>
									A Foundation v0.1 corresponde a uma implementação anterior.
									Seu relatório não substitui a evidência da integração atual.
								</p>
								<a href={oldSmoke}>Smoke histórico da Foundation v0.1 · JSON</a>
							</details>
							<p>
								Teste automatizado e inspeção visual são evidências técnicas.
								Não comprovam benefício operacional, pesquisa com usuários ou
								apresentação realizada à banca.
							</p>
						</>
					),
				},
				{
					id: "proximo",
					title: "O que falta aprender e construir",
					content: (
						<>
							<ul>
								<li>
									Avaliar a compreensão do fluxo com pessoas dos três públicos.
								</li>
								<li>
									Revisar uso móvel em contexto, especialmente leitura e
									confirmação.
								</li>
								<li>
									Detalhar as evoluções registradas no backlog, distinguindo
									intenção, implementação e benefício a investigar.
								</li>
								<li>
									Definir persistência, acesso e operação antes de uma
									implantação real.
								</li>
							</ul>
							<p>
								Não há autenticação de produção, banco operacional, notificações
								externas, mapas ou rastreamento. Os dados e participantes são
								fictícios.
							</p>
							<p>
								<Link to="/product/backlog">Consultar backlog e evoluções</Link>
								{" · "}
								<Link to="/product/traceability">Consultar critérios</Link>
							</p>
						</>
					),
				},
			]}
		/>
	);
}
export { DeliveryPage };
