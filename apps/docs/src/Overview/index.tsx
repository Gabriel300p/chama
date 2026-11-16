import { Link } from "@tanstack/react-router";
import { AppCards } from "../AppCards";
import { brandLandingUrl } from "../content/presentation";
import "./styles.css";

function Overview() {
	return (
		<div className="case-home">
			<header className="case-hero">
				<div className="case-hero-top">
					<div>
						<p className="docs-eyebrow">
							Chama / Engenharia de Produto / Case WeFit
						</p>
						<h1>
							O bairro <span>chama.</span>
						</h1>
						<p className="case-hero-tagline">A conversa começa.</p>
					</div>
					<div className="case-hero-intro">
						<p>
							Da ocorrência na loja ao retorno do entregador: três experiências
							conectadas para solicitar, responder e acompanhar.
						</p>
						<div className="editorial-actions">
							<Link className="editorial-button" to="/apresentacao">
								Apresentar o case <span aria-hidden="true">↗</span>
							</Link>
							<a
								className="editorial-button editorial-brand-button"
								href={brandLandingUrl()}
								target="_blank"
								rel="noreferrer"
								aria-label="Ver landing da marca (abre em nova aba)"
							>
								Ver landing da marca <span aria-hidden="true">↗</span>
							</a>
							<Link className="editorial-text-link" to="/product/overview">
								Explorar documentação →
							</Link>
						</div>
					</div>
				</div>
				<AppCards />
				<div className="case-meta">
					<span>Produto fictício para o desafio da WeFit · Gabriel</span>
					<span>Ilustrações 3D · Loja, Entregador e Operação</span>
				</div>
			</header>
			<section className="case-home-section" aria-labelledby="case-cycle-title">
				<p className="docs-eyebrow">01 / O serviço</p>
				<h2 id="case-cycle-title">
					Quem precisa de retorno encontra um caminho.
				</h2>
				<p>
					A loja reúne referência, mensagem e telefone. O entregador recebe o
					contexto e confirma quando a conversa acontece. A operação acompanha o
					mesmo registro, desde o início.
				</p>
				<div className="case-cycle">
					<span>
						<b>01</b> Loja solicita
					</span>
					<span>
						<b>02</b> Entregador retorna
					</span>
					<span>
						<b>03</b> Confirma conversa
					</span>
					<span>
						<b>04</b> Operação acompanha
					</span>
				</div>
				<Link className="editorial-text-link" to="/product/journey">
					Percorrer a jornada e as responsabilidades →
				</Link>
			</section>
			<section
				className="case-home-section"
				aria-labelledby="case-explore-title"
			>
				<p className="docs-eyebrow">02 / Os caminhos de leitura</p>
				<h2 id="case-explore-title">
					A visão geral primeiro. O detalhe, quando precisar.
				</h2>
				<div className="case-explore">
					<Link to="/product/decisions">
						<small>Produto</small>
						<strong>Escolhas com consequência</strong>
						<p>Problema, escopo, decisões e os estados do contato.</p>
						<span>Entender o raciocínio →</span>
					</Link>
					<Link to="/brand">
						<small>Design</small>
						<strong>Identidade que vira sistema</strong>
						<p>
							Marca aprovada, fundamentos e 24 componentes e composições reais.
						</p>
						<span>Explorar marca e interface →</span>
					</Link>
					<Link to="/engineering/process">
						<small>Engenharia e IA</small>
						<strong>Da exploração à evidência</strong>
						<p>Colaboração, arquitetura e verificações da implementação.</p>
						<span>Conhecer a construção →</span>
					</Link>
				</div>
			</section>
			<section className="case-home-section" aria-labelledby="case-demo-title">
				<p className="docs-eyebrow">03 / A demonstração</p>
				<h2 id="case-demo-title">Veja o fluxo acontecer.</h2>
				<p>
					Da solicitação ao retorno confirmado, percorra o mesmo contato nas
					três experiências. Os apps usam dados fictícios compartilhados em
					memória e exigem acesso ao Tailscale.
				</p>
				<Link className="editorial-text-link" to="/apresentacao/solucao">
					Ver roteiro de demonstração →
				</Link>
			</section>
			<section
				className="case-home-section"
				aria-labelledby="case-evidence-title"
			>
				<p className="docs-eyebrow">04 / A entrega</p>
				<h2 id="case-evidence-title">O que sabemos. O que falta aprender.</h2>
				<div className="case-scope">
					<div>
						<h3>Implementação verificada</h3>
						<p>
							Criação, confirmação e acompanhamento foram verificados entre os
							três apps por HTTPS. A Central reúne fluxos, regras, componentes e
							evidências versionadas.
						</p>
						<Link className="editorial-text-link" to="/product/delivery">
							Conferir entrega e limites →
						</Link>
					</div>
					<div>
						<h3>Avaliação ainda necessária</h3>
						<p>
							O cenário e os dados são fictícios. Não há pesquisa com usuários
							ou impacto medido. Compreensão, uso em contexto e evolução
							operacional são próximos passos.
						</p>
						<Link className="editorial-text-link" to="/product/traceability">
							Consultar critérios de avaliação →
						</Link>
					</div>
				</div>
			</section>
		</div>
	);
}
export { Overview };
