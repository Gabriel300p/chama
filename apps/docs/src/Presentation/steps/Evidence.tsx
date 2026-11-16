import { Link } from "@tanstack/react-router";
import report from "../../../../../docs/evidence/chama-shared-service/https-report.json?url&no-inline";
import { DemoLinks } from "../../DemoLinks";

function Evidence() {
	return (
		<>
			<div className="presentation-evidence">
				<section>
					<span className="presentation-index">Construído e verificado</span>
					<h2>O mesmo contato atravessa os três apps.</h2>
					<ul>
						<li>Criação na Loja e atualização no Entregador e no Admin.</li>
						<li>Confirmação explícita e atualização dos registros.</li>
						<li>Reconexão, retry e isolamento dos cenários locais.</li>
						<li>
							Interfaces responsivas, componentes reais e documentação
							navegável.
						</li>
					</ul>
					<a
						className="editorial-text-link"
						href={report}
						target="_blank"
						rel="noreferrer"
					>
						Consultar relatório técnico ↗
						<span className="sr-only"> (nova aba)</span>
					</a>
				</section>
				<section>
					<span className="presentation-index">Próximo aprendizado</span>
					<h2>Como isso funciona para quem está na operação?</h2>
					<ul>
						<li>
							Avaliar compreensão do envio e da confirmação com os públicos
							reais.
						</li>
						<li>
							Validar leitura e interação do Entregador em contexto de uso.
						</li>
						<li>Concluir a adoção visual da marca nos apps.</li>
						<li>
							Definir persistência e acesso para uma evolução operacional.
						</li>
					</ul>
				</section>
			</div>
			<p className="presentation-bottom-note">
				Os dados são fictícios. Não há pesquisa com usuários, impacto medido,
				notificações externas ou autenticação de produção. O serviço em memória
				é uma demonstração.
			</p>
			<DemoLinks />
			<Link className="editorial-text-link" to="/product/delivery">
				Explorar entrega, evidências e limites →
			</Link>
		</>
	);
}
export { Evidence };
