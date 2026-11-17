import { brandAsset } from "../../assets";

export function Hero() {
	return (
		<section className="hero wrap" aria-labelledby="hero-title">
			<div className="hero-copy">
				<span className="eyebrow">
					<i></i> CHAMA / IDENTIDADE VISUAL
				</span>
				<h1 id="hero-title">
					O bairro
					<br />
					chama<span>.</span>
				</h1>
				<p className="hero-lead">A conversa começa.</p>
				<p className="hero-description">
					Uma marca para aproximar quem está
					<br />
					no balcão de quem está na rua.
				</p>
				<a href="#projeto" className="hero-link">
					Conheça a identidade <span aria-hidden="true">↗</span>
				</a>
			</div>
			<figure className="hero-photo">
				<img
					src={brandAsset("assets/photos/hero-bairro-v21.webp")}
					width="1448"
					height="1086"
					alt="Cena criada com IA: entregador pedala pelo bairro, com mochila laranja e o ambiente em movimento"
					fetchPriority="high"
				/>
				<figcaption>
					<span>NO RITMO DO BAIRRO.</span>
					<span>01 / FOTOGRAFIA EDITORIAL</span>
				</figcaption>
			</figure>
			<div className="hero-foot">
				<span>ESTRATÉGIA · IDENTIDADE · DIGITAL & RUA</span>
				<span>GABRIEL ANDRADE / 2026</span>
			</div>
		</section>
	);
}
