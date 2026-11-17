import { brandAsset } from "../../assets";

export function Graphics() {
	return (
		<section className="graphics-section">
			<div className="wrap section-head">
				<div>
					<span className="eyebrow">06 — SISTEMA GRÁFICO</span>
					<h2>
						O encontro
						<br />
						se espalha.
					</h2>
				</div>
				<p className="copy">
					Curvas que se aproximam e a repetição do símbolo ampliam a linguagem
					da Chama. Entram em fundos e detalhes, com espaço para a mensagem
					aparecer.
				</p>
			</div>
			<div className="graphics-grid">
				<figure>
					<img
						src={brandAsset("assets/graphics/grafismo-encontro.svg")}
						width="1448"
						height="1086"
						loading="lazy"
						alt="Linhas curvas sálvia se aproximam sobre fundo teal"
					/>
					<figcaption>01 / LINHAS DE ENCONTRO</figcaption>
				</figure>
				<figure>
					<img
						src={brandAsset("assets/graphics/padrao-chama.svg")}
						width="1448"
						height="1086"
						loading="lazy"
						alt="Padrão do símbolo teal sobre fundo grafite"
					/>
					<figcaption>02 / REPETIÇÃO COM RESPIRO</figcaption>
				</figure>
			</div>
		</section>
	);
}
