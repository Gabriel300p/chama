import courier from "@chama/assets/illustrations/apps/entregador-v1.png";
import store from "@chama/assets/illustrations/apps/loja-v1.png";
import operation from "@chama/assets/illustrations/apps/operacao-v1.png";
import { demoOrigin, ProductApps } from "../content/presentation";
import "./styles.css";

const Illustrations = {
	loja: {
		image: store,
		title: "Loja",
		description: "Peça um retorno. Acompanhe a conversa.",
	},
	entregador: {
		image: courier,
		title: "Entregador",
		description: "Receba o contexto. Retorne com clareza.",
	},
	admin: {
		image: operation,
		title: "Operação",
		description: "Veja os contatos. Acompanhe cada etapa.",
	},
};

function AppCards() {
	return (
		<section className="app-cards" aria-label="Explore os três apps do Chama">
			{ProductApps.map((app, index) => {
				const item = Illustrations[app.key];
				return (
					<a
						className="app-card"
						data-app={app.key}
						key={app.key}
						href={demoOrigin(app)}
						target="_blank"
						rel="noreferrer"
						aria-label={`Abrir ${item.title}${app.key === "admin" ? " (Admin)" : ""} em nova aba`}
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
							<span className="app-card-number" aria-hidden="true">
								0{index + 1}
							</span>
							<h2>{item.title}</h2>
							<p>{item.description}</p>
						</div>
						<span className="app-card-action">
							Abrir app <span aria-hidden="true">↗</span>
						</span>
					</a>
				);
			})}
		</section>
	);
}
export { AppCards };
