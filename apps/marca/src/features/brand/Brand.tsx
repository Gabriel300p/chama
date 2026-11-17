import previousSymbol from "@chama/assets/brand/evolution/02-antes-simbolo.svg";
import { brandAsset } from "../../assets";

export function Brand() {
	return (
		<section className="section wrap" id="marca">
			<div className="section-head">
				<div>
					<span className="eyebrow">03 — DO CONCEITO À FORMA</span>
					<h2>
						Mais leve.
						<br />
						Mais aberta.
					</h2>
				</div>
				<div className="copy">
					<p>
						A chama dá forma ao nome e ao calor do encontro. O refinamento
						manteve o contorno arredondado e trouxe uma abertura na base.
					</p>
					<p>
						Menor junto ao letreiro, o símbolo ganhou respiro. Em negativo, o
						recorte continua aberto.
					</p>
				</div>
			</div>
			<div className="evolution">
				<figure className="before">
					<img
						src={previousSymbol}
						width="180"
						height="180"
						loading="lazy"
						alt="Símbolo anterior com a base preenchida"
					/>
					<figcaption>ANTES / MASSA MAIS FECHADA</figcaption>
				</figure>
				<span className="evolution-arrow" aria-hidden="true">
					→
				</span>
				<figure className="after">
					<img
						src={brandAsset("kit/logos/svg/chama-simbolo-colorido.svg")}
						width="180"
						height="180"
						loading="lazy"
						alt="Símbolo aprovado: arredondado, vertical e aberto na base"
					/>
					<figcaption>AGORA / ABERTURA E RESPIRO</figcaption>
				</figure>
				<div className="evolution-detail">
					<img
						src={brandAsset("kit/logos/svg/chama-simbolo-branco.svg")}
						width="140"
						height="140"
						alt="Abertura preservada na versão branca"
						loading="lazy"
					/>
					<span>
						O respiro faz parte
						<br />
						do próprio desenho.
					</span>
				</div>
			</div>
			<div className="signature">
				<img
					src={brandAsset("kit/logos/svg/chama-horizontal-reverso.svg")}
					width="856"
					height="256"
					loading="lazy"
					alt="Assinatura principal: símbolo laranja e letreiro chama em letras minúsculas"
				/>
				<div>
					<span>ASSINATURA PRINCIPAL</span>
					<span>Dois “a” desenhados para a marca.</span>
				</div>
			</div>
			<div className="signature-pair">
				<figure className="on-teal">
					<img
						src={brandAsset("kit/logos/svg/chama-horizontal-branco.svg")}
						width="856"
						height="256"
						loading="lazy"
						alt="Logo branco sobre teal"
					/>
					<figcaption>BRANCO / TEAL</figcaption>
				</figure>
				<figure className="on-orange">
					<img
						src={brandAsset("kit/logos/svg/chama-horizontal-preto.svg")}
						width="856"
						height="256"
						loading="lazy"
						alt="Logo preto sobre laranja"
					/>
					<figcaption>PRETO / LARANJA</figcaption>
				</figure>
			</div>
			<div className="rules">
				<p>
					<strong>Dar espaço.</strong> Proteção mínima de ¼ da altura visível do
					símbolo ao redor da assinatura.
				</p>
				<p>
					<strong>Manter a leitura.</strong> Logo horizontal a partir de 120 px;
					símbolo de uma cor a partir de 16 px.
				</p>
				<p>
					<strong>Preservar o desenho.</strong> Usar os vetores prontos, com
					proporção e abertura originais.
				</p>
			</div>
		</section>
	);
}
