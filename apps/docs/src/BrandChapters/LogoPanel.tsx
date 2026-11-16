import { kit } from "./assets";
export function LogoPanel() {
	return (
		<div className="brand-logo-grid">
			<figure className="brand-panel brand-panel-light">
				<img
					src={kit("logos/svg/chama-horizontal-colorido.svg")}
					width="856"
					height="256"
					alt="Símbolo laranja com abertura na base e letreiro chama em navy"
				/>
				<figcaption>Principal · sobre fundo claro</figcaption>
			</figure>
			<figure className="brand-panel brand-panel-dark">
				<img
					src={kit("logos/svg/chama-horizontal-reverso.svg")}
					width="856"
					height="256"
					alt="Símbolo laranja e letreiro creme"
				/>
				<figcaption>Reversa · sobre fundo escuro</figcaption>
			</figure>
		</div>
	);
}
