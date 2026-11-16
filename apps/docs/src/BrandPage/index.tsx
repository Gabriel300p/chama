import { Brand } from "@chama/ui";
import signature from "../../../../docs/brand/ritmo-de-bairro/assets/lockup-b-organic-lower-ink.svg";
import board from "../../../../docs/brand/ritmo-de-bairro/previews/round-03-board-b.png";
import { DocPage } from "../DocPage";
import { SOURCE } from "../navigation";

function BrandPage() {
	return (
		<DocPage
			category="Brand"
			title="Identidade e aplicações"
			description="O kit C — Assinatura está finalizado. A interface atual e os estudos anteriores têm seus próprios contextos."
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
							<a href={`${SOURCE}packages/ui/src/composites/Brand/index.tsx`}>
								Ver implementação de Brand ↗
							</a>
						</>
					),
				},
				{
					id: "estudo",
					title: "Histórico · B — Ritmo de bairro",
					content: (
						<>
							<img
								className="docs-signature"
								src={signature}
								alt="Estudo B: símbolo de chama orgânica e letreiro chama"
							/>
							<p>
								A rodada 03 explorou Instrument Sans 500 e chama orgânica. O
								estudo foi posteriormente reaberto e substituído pelo kit C —
								Assinatura. Estes arquivos preservam o histórico; não são a
								marca final.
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
							<a href={`${SOURCE}docs/brand/ritmo-de-bairro/README.md`}>
								Consultar assets, licença da fonte e histórico ↗
							</a>
						</>
					),
				},
				{
					id: "kit-atual",
					title: "Kit final C — Assinatura",
					content: (
						<>
							<p>
								O kit v1.0 foi finalizado na frente de marca: chama vertical
								orgânica, letreiro com dois “a” personalizados, laranja queimado
								e teal. A aplicação nos apps permanece uma etapa separada.
							</p>
							<p>
								Este portal mantém os componentes e tokens da interface atual; a
								migração editorial não altera os vetores, as cores ou a
								aprovação da marca.
							</p>
							<a href={`${SOURCE}docs/brand/final/README.md`}>
								Consultar o kit final, guia e aplicações ↗
							</a>
						</>
					),
				},
			]}
		/>
	);
}
export { BrandPage };
