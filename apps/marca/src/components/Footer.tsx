import { brandAsset } from "../assets";

export function Footer() {
	return (
		<footer>
			<div className="footer-main">
				<img
					src={brandAsset("kit/logos/svg/chama-horizontal-branco.svg")}
					width="260"
					height="78"
					loading="lazy"
					alt="chama"
				/>
				<p>
					O bairro chama.
					<br />A conversa começa.
				</p>
				<a href="#inicio">Voltar ao início ↑</a>
			</div>
			<div className="footer-small">
				<span>Chama · identidade visual · 2026</span>
				<span>Um projeto de portfólio de Gabriel Andrade.</span>
			</div>
			<details className="credits">
				<summary>Créditos, referências e imagens</summary>
				<div>
					<p>
						Aplicações conceituais. Os dispositivos mostram arte da marca; as
						telas dos apps entram em uma etapa posterior. As cenas de loja,
						dispositivos e objetos foram criadas com IA. Não representam pessoas
						ou estabelecimentos reais.
					</p>
					<p>
						Todas as fotografias e bases de mockup desta revisão foram criadas
						com IA. Os logos e textos foram aplicados separadamente a partir dos
						vetores da Chama. Fontes Bricolage Grotesque e Manrope sob licença
						OFL, incluídas no kit.
					</p>
					<p>
						Referências de apresentação:{" "}
						<a href="https://dribbble.com/shots/26305742-Vakeso-Brand-Identity">
							Vakeso
						</a>
						,{" "}
						<a href="https://www.behance.net/gallery/242122797/Flaren-Brand-Identity">
							Flaren
						</a>
						,{" "}
						<a href="https://www.behance.net/gallery/249464269/Tempo-Run-Event-Brand">
							Tempo
						</a>
						,{" "}
						<a href="https://dribbble.com/shots/20110919-Homly-Logo-and-brand-identity-for-a-real-estate-agency">
							Homly
						</a>
						,{" "}
						<a href="https://dribbble.com/shots/27500976-Minto-Fintech-Brand-Identity-System-Full-Brand-Guidelines">
							Minto
						</a>{" "}
						e{" "}
						<a href="https://www.behance.net/gallery/241361117/Uncommon">
							Uncommon
						</a>
						. As imagens desses projetos não são redistribuídas.
					</p>
				</div>
			</details>
		</footer>
	);
}
