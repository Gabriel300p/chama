import release from "@chama/assets/brand/release.json";
import { brandAsset } from "../../assets";

export function BrandKit() {
	return (
		<section className="kit section wrap" id="kit">
			<div className="section-head">
				<div>
					<span className="eyebrow">09 — ARQUIVOS DA MARCA</span>
					<h2>
						Pode levar.
						<br />
						Pode chamar.
					</h2>
				</div>
				<div className="copy">
					<p>
						A identidade reunida em um só lugar: logos, cores, fontes, grafismos
						e artes editáveis das aplicações.
					</p>
					<a
						className="download-button"
						href={brandAsset(`kit/${release.archive}`)}
						download
					>
						Baixar brand kit <span aria-hidden="true">↘</span>
					</a>
					<span className="download-note">
						ZIP · versão {release.version} · símbolo aprovado
					</span>
				</div>
			</div>
			<div className="kit-index">
				<div>
					<span>01</span>
					<h3>Logo e ícones</h3>
					<p>Vetores, PNGs transparentes, PDFs vetoriais e ícones.</p>
					<a
						href={brandAsset("kit/logos/svg/chama-horizontal-colorido.svg")}
						download
					>
						Logo principal · SVG <span aria-hidden="true">↘</span>
					</a>
				</div>
				<div>
					<span>02</span>
					<h3>Cor e tipografia</h3>
					<p>Tokens de cor, Bricolage Grotesque e Manrope com licenças.</p>
					<a href={brandAsset("kit/tokens/tokens.json")} download>
						Tokens · JSON <span aria-hidden="true">↘</span>
					</a>
				</div>
				<div>
					<span>03</span>
					<h3>Grafismos e aplicações</h3>
					<p>Artes em SVG e mockups digitais preparados para novas telas.</p>
					<a href={brandAsset("kit/style-guide.html")}>
						Guia escuro · HTML <span aria-hidden="true">↗</span>
					</a>
					<br />
					<a href={brandAsset("kit/README.md")}>
						Conteúdo e instruções <span aria-hidden="true">↗</span>
					</a>
				</div>
			</div>
		</section>
	);
}
