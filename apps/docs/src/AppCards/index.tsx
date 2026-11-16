import courier from "@chama/assets/illustrations/apps/entregador-v1.png";
import store from "@chama/assets/illustrations/apps/loja-v2.png";
import operation from "@chama/assets/illustrations/apps/operacao-v2.png";
import { demoOrigin, ProductApps } from "../content/presentation";
import "./styles.css";

const Illustrations = {
	loja: {
		image: store,
		title: "Loja",
		description: "Peça um retorno. Acompanhe a conversa.",
		platform: "App para celular",
		action: "Abrir app da loja",
	},
	entregador: {
		image: courier,
		title: "Entregador",
		description: "Receba o contexto. Retorne com clareza.",
		platform: "App para celular",
		action: "Abrir app do entregador",
	},
	admin: {
		image: operation,
		title: "Operação",
		description: "Veja os contatos. Acompanhe cada etapa.",
		platform: "Painel de gestão",
		action: "Abrir painel de operação",
	},
};

function AppCards() {
	return (
		<section className="app-cards" aria-label="Explore os três apps do Chama">
			{ProductApps.map((app) => {
				const item = Illustrations[app.key];
				return (
					<a
						className="app-card"
						data-app={app.key}
						key={app.key}
						href={demoOrigin(app)}
						target="_blank"
						rel="noreferrer"
						aria-label={`${item.action} (abre em nova aba)`}
					>
						<div className="app-card-art" aria-hidden="true">
							<img
								src={item.image}
								width="1254"
								height="1254"
								alt=""
								decoding="async"
							/>
						</div>
						<div className="app-card-copy">
							<span className="app-card-platform">{item.platform}</span>
							<h2>{item.title}</h2>
							<p>{item.description}</p>
						</div>
						<span className="app-card-action">
							<span>{item.action}</span>
							<span className="app-card-action-arrow" aria-hidden="true">
								↗
							</span>
						</span>
					</a>
				);
			})}
		</section>
	);
}
export { AppCards };
