import { brandAsset } from "../../assets";

export function Footer() {
	return (
		<footer className="border-t [border-top-style:solid] border-t-(--line) pt-16.25 px-[max(56px,_calc((100vw_-_1280px)_/_2))] pb-6.25 bg-(--surface) max-1050:px-8 max-650:pt-11 max-650:px-5.5 max-650:pb-5.5">
			<div
				className={
					"footer-main flex items-center justify-between gap-10 pb-13.75 [&_>_img]:w-58.75 [&_p]:font-[450] [&_p]:text-size-title [&_p]:leading-[1.18] [&_p]:font-[family-name:Bricolage,_sans-serif] [&_p]:tracking-tight [&_a]:text-size-2xs [&_a]:min-h-11 [&_a]:flex [&_a]:items-center max-650:items-start max-650:gap-6.25 max-650:flex-col max-650:pb-8.5 max-650:[&_>_img]:w-52.5 max-650:[&_p]:text-size-[25px]"
				}
			>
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
			<div
				className={
					"footer-small border-t [border-top-style:solid] border-t-(--line) pt-5.25 flex justify-between gap-5 text-size-[9px] text-(--muted) max-650:text-size-[8px] max-650:flex-col max-650:gap-1.75"
				}
			>
				<span>Chama · identidade visual · 2026</span>
				<span>Um projeto de portfólio de Gabriel Andrade.</span>
			</div>
			<details
				className={
					"credits mt-6.25 text-size-2xs leading-[1.8] text-(--muted) [&_summary]:cursor-pointer [&_summary]:min-h-11 [&_summary]:list-item [&_summary]:pt-3 [&_summary]:text-(--ink) [&_>_div]:max-w-225 [&_>_div]:pt-3.75 [&_>_div]:px-0 [&_>_div]:pb-5 [&_p_+_p]:mt-3.25 max-650:text-size-2xs max-650:mt-4.75"
				}
			>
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
