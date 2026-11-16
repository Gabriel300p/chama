import { brandAsset } from "../assets";

export function Header() {
	return (
		<header className="nav">
			<a className="nav-brand" href="#inicio" aria-label="Chama, início">
				<img
					src={brandAsset("kit/logos/svg/chama-horizontal-branco.svg")}
					width="124"
					height="37"
					alt="chama"
				/>
			</a>
			<span className="nav-caption">Identidade visual · 2026</span>
			<nav aria-label="Navegação principal">
				<a href="#projeto">O projeto</a>
				<a href="#marca">A marca</a>
				<a href="#aplicacoes">Aplicações</a>
				<a href="#guia-escuro">Guia</a>
				<a className="nav-download" href="#kit">
					Baixar kit <span aria-hidden="true">↘</span>
				</a>
			</nav>
		</header>
	);
}
