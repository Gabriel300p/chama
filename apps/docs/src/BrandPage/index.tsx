import { Brand } from "@chama/ui";
import signature from "../../../../brand/ritmo-de-bairro/assets/lockup-b-organic-lower-ink.svg";
import board from "../../../../brand/ritmo-de-bairro/previews/round-03-board-b.png";
import { DocPage } from "../DocPage";
import { SOURCE } from "../navigation";

function BrandPage() {
	return (
		<DocPage
			category="Brand"
			title="Uma identidade em evolução"
			description="Inventário do que está em uso e do estudo escolhido para continuar. A marca final ainda não está fechada."
			sections={[
				{
					id: "em-uso",
					title: "Assinatura em uso",
					content: (
						<>
							<div className="docs-demo">
								<Brand />
							</div>
							<p>
								Os três apps usam a assinatura tipográfica do componente Brand,
								Manrope e direção clara com ação coral. Esta é a identidade
								provisória da interface.
							</p>
							<a href={`${SOURCE}packages/ui/src/Brand/index.tsx`}>
								Ver implementação de Brand ↗
							</a>
						</>
					),
				},
				{
					id: "estudo",
					title: "B — Ritmo de bairro",
					content: (
						<>
							<img
								className="docs-signature"
								src={signature}
								alt="Estudo B: símbolo de chama orgânica e letreiro chama"
							/>
							<p>
								A rodada 03 foi selecionada para continuar o desenho: Instrument
								Sans 500 e chama orgânica. A paleta permanece aberta; o estudo
								não foi aplicado aos apps.
							</p>
							<figure>
								<img
									className="docs-board"
									src={board}
									alt="Prancha do estudo B com assinatura, aplicações, Instrument Sans e paleta oliva de exploração"
								/>
								<figcaption>
									Prancha preservada do estudo original. Oliva não é token
									aprovado; fotografia gerada por IA e texto editorial
									provisório.
								</figcaption>
							</figure>
							<a href={`${SOURCE}brand/ritmo-de-bairro/README.md`}>
								Consultar assets, licença da fonte e histórico ↗
							</a>
						</>
					),
				},
				{
					id: "pendencias",
					title: "Antes de consolidar a marca",
					content: (
						<p>
							Comparar cores com a mesma forma, ajustar detalhes ópticos e
							testar o símbolo em 16 px. Favicon, tokens de marca e aplicações
							finais dependem dessa etapa. A Foundation v0.1 não antecipa essa
							aprovação.
						</p>
					),
				},
			]}
		/>
	);
}
export { BrandPage };
