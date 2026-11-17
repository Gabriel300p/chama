import { brandAsset } from "../../assets";
import { DeviceMockup } from "../../components/DeviceMockup";

export function Applications() {
	return (
		<section className="applications" id="aplicacoes">
			<div className="section wrap section-head">
				<div>
					<span className="eyebrow">07 — A MARCA NO BAIRRO</span>
					<h2>
						Da tela
						<br />
						para a rua.
					</h2>
				</div>
				<p className="copy">
					Uma mesma identidade em diferentes encontros: na mão, no balcão, na
					vitrine e no caminho.
				</p>
			</div>
			<div className="device-pair">
				<figure>
					<DeviceMockup device="phone" id="mockup-entregador" />
					<figcaption>
						<span>01 / NA MÃO DE QUEM ESTÁ NA RUA</span>
						<span>Celular · arte de apresentação</span>
					</figcaption>
				</figure>
				<figure>
					<DeviceMockup device="tablet" id="mockup-loja" />
					<figcaption>
						<span>02 / DO LADO DE DENTRO DO BALCÃO</span>
						<span>Tablet · arte de apresentação</span>
					</figcaption>
				</figure>
			</div>
			<div className="application-pair">
				<figure>
					<img
						src={brandAsset("assets/graphics/balcao.svg")}
						width="1448"
						height="1086"
						loading="lazy"
						alt="Placa de balcão creme com logo e mensagem Precisou? Chama."
					/>
					<figcaption>
						<span>03 / UM CONVITE À CONVERSA</span>
						<span>Placa de balcão</span>
					</figcaption>
				</figure>
				<figure>
					<img
						src={brandAsset("assets/graphics/vitrine.svg")}
						width="1448"
						height="1086"
						loading="lazy"
						alt="Adesivo laranja na vitrine: Gente do bairro. Aqui a gente chama."
					/>
					<figcaption>
						<span>04 / PRESENÇA NO COMÉRCIO LOCAL</span>
						<span>Adesivo de vitrine</span>
					</figcaption>
				</figure>
			</div>
			<div className="statement">
				<span>É DE GENTE.</span>
				<p>
					É de perto<span>.</span>
				</p>
				<img
					src={brandAsset("kit/logos/svg/chama-simbolo-branco.svg")}
					alt=""
					width="210"
					height="210"
					loading="lazy"
				/>
			</div>
			<div className="application-pair">
				<figure>
					<img
						src={brandAsset("assets/graphics/camiseta.svg")}
						width="1448"
						height="1086"
						loading="lazy"
						alt="Camiseta teal no cabide, com aplicação do logo branco no peito"
					/>
					<figcaption>
						<span>05 / IDENTIDADE QUE VESTE</span>
						<span>Camiseta</span>
					</figcaption>
				</figure>
				<figure>
					<img
						src={brandAsset("assets/graphics/bolsa.svg")}
						width="1448"
						height="1086"
						loading="lazy"
						alt="Bolsa de entregador laranja com logo preto e mensagem A conversa começa aqui."
					/>
					<figcaption>
						<span>06 / NO RITMO DA RUA</span>
						<span>Bolsa de entrega</span>
					</figcaption>
				</figure>
			</div>
			<figure className="wide-application">
				<img
					src={brandAsset("assets/graphics/cartazes.svg")}
					width="1448"
					height="1086"
					loading="lazy"
					alt="Dois cartazes em parede de concreto: O bairro chama e É daqui. É de perto."
				/>
				<figcaption>
					<span>07 / O BAIRRO COMO PONTO DE ENCONTRO</span>
					<span>Cartazes</span>
				</figcaption>
			</figure>
			<figure className="wide-application social">
				<img
					src={brandAsset("assets/graphics/posts.svg")}
					width="1448"
					height="1086"
					loading="lazy"
					alt="Três posts da marca: A loja chama; Perto faz diferença; O contexto certo."
				/>
				<figcaption>
					<span>08 / A CONVERSA CONTINUA</span>
					<span>Conteúdo social</span>
				</figcaption>
			</figure>
		</section>
	);
}
