import dashboard from "../../../../../../docs/evidence/chama-engineering-showcases/admin-dashboard.png";
import detail from "../../../../../../docs/evidence/chama-engineering-showcases/admin-detail.png";
import mobile from "../../../../../../docs/evidence/chama-engineering-showcases/admin-mobile.png";
import { ShowcaseCapture } from "../../../shared/components/ShowcaseCapture";

export function AdminShowcase() {
	return (
		<>
			<p>
				Da visão geral ao pedido que precisa de atenção: o Admin ajuda a
				acompanhar a operação e entender o contexto de cada retorno.
			</p>
			<ShowcaseCapture
				src={dashboard}
				width={1440}
				height={1000}
				alt="Visão geral do Admin com indicadores do período, pendências atuais e gráficos de solicitações."
				caption="01 · Perceber o movimento. Indicadores e gráficos mostram o período; a faixa Agora mantém as pendências à vista."
			/>
			<ShowcaseCapture
				src={detail}
				width={1440}
				height={1000}
				alt="Detalhe do pedido 1042 com mensagem e histórico à esquerda e participantes e telefones à direita."
				caption="02 · Entender um contato. Mensagem, horários e histórico ficam próximos, com os participantes em uma área própria."
			/>
			<div className="grid items-start gap-6 sm:grid-cols-2">
				<div>
					<h3 className="themed:font-brand-heading themed:font-display">
						03 · Ajustar a operação
					</h3>
					<p>
						As configurações reúnem a disponibilidade das lojas e o tempo que
						orienta o destaque de atenção. Uma pausa bloqueia novos pedidos da
						loja, mantendo os contatos anteriores disponíveis.
					</p>
					<p>
						No celular, as informações seguem em uma coluna. Na lista de
						contatos, filtros e exportação ajudam a consultar o recorte que
						interessa.
					</p>
				</div>
				<ShowcaseCapture
					src={mobile}
					width={390}
					height={844}
					alt="Configurações no celular mostrando a loja Z Deli disponível, Gabriel como entregador e o botão Pausar solicitações."
					caption="Configurações da loja no celular."
				/>
			</div>
		</>
	);
}
