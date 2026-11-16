import { Link } from "@tanstack/react-router";
import { kit } from "../../BrandChapters/assets";
import { BrandDevice } from "../../BrandChapters/BrandDevice";

function Identity() {
	return (
		<div className="presentation-split">
			<div className="presentation-copy">
				<div className="presentation-signature">
					<img
						src={kit("logos/svg/chama-horizontal-colorido.svg")}
						alt="Chama, assinatura aprovada"
						width="856"
						height="256"
					/>
				</div>
				<ul className="presentation-points">
					<li>
						<strong>Uma chama aberta</strong>
						<span>
							Contorno arredondado e base vazada trazem leveza ao símbolo.
						</span>
					</li>
					<li>
						<strong>Cor com função</strong>
						<span>
							Laranja para a ação principal, teal de apoio e superfícies neutras
							para leitura.
						</span>
					</li>
					<li>
						<strong>Da marca à interface</strong>
						<span>
							Bricolage nos títulos, Manrope no texto e componentes reais
							documentados.
						</span>
					</li>
				</ul>
				<p>
					A Central usa os dois temas. A Loja já tem uma revisão escura própria;
					Entregador e Admin ainda conservam a identidade anterior.
				</p>
				<Link
					className="inline-block py-3 text-sm leading-relaxed text-brand-link underline underline-offset-4 transition-colors duration-160 ease-action hover:text-foreground motion-reduce:transition-none"
					to="/brand"
				>
					Consultar identidade e aplicações →
				</Link>
			</div>
			<div className="presentation-brand-example">
				<BrandDevice tablet={false} />
				<p>
					Aplicação ilustrativa da marca sobre base criada com IA; não é uma
					captura do app.
				</p>
			</div>
		</div>
	);
}
export { Identity };
