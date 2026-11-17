import { brandAsset } from "../../assets";

export function Personality() {
	return (
		<section className="attitude" aria-labelledby="attitude-title">
			<figure>
				<img
					src={brandAsset("assets/photos/loja-editorial-v21.webp")}
					width="1122"
					height="1402"
					loading="lazy"
					alt="Cena criada com IA: lojista abre a porta do seu comércio de bairro"
				/>
				<figcaption>
					O comércio abre. A rua responde. · imagem criada com IA
				</figcaption>
			</figure>
			<div className="attitude-copy">
				<span className="eyebrow">02 — PERSONALIDADE</span>
				<h2 id="attitude-title">
					Urbana.
					<br />
					De rua.
					<br />
					Alto astral.
				</h2>
				<p>
					O calor do laranja.
					<br />A presença do teal.
					<br />O jeito simples de chamar alguém.
				</p>
				<span className="mini-mark">
					<img
						src={brandAsset("kit/logos/svg/chama-simbolo-branco.svg")}
						alt=""
						width="68"
						height="68"
						loading="lazy"
					/>
				</span>
			</div>
		</section>
	);
}
