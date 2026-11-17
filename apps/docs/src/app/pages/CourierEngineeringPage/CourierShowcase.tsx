import conversation from "../../../../../../docs/evidence/chama-engineering-showcases/courier-conversation.png";
import history from "../../../../../../docs/evidence/chama-engineering-showcases/courier-history.png";
import { ShowcaseCapture } from "../../../shared/components/ShowcaseCapture";

export function CourierShowcase() {
	return (
		<>
			<p>
				Quem chamou, o que precisa combinar e para onde retornar. O Entregador
				reúne o contexto em uma conversa e mantém as outras solicitações por
				perto.
			</p>
			<div className="grid items-start gap-6 sm:grid-cols-2">
				<ShowcaseCapture
					src={conversation}
					width={390}
					height={844}
					alt="Conversa do pedido 1042 no celular, com Z Deli, Marina, mensagem, tempo de espera, ação de ligar e gesto de confirmação."
					caption="01 · Ler e retornar. A mensagem, o telefone e a espera acompanham o pedido em foco."
				/>
				<ShowcaseCapture
					src={history}
					width={390}
					height={844}
					alt="Conversa anterior do pedido 1040, com o atendimento já confirmado e seu histórico disponível no celular."
					caption="02 · Retomar o histórico. Conversas confirmadas continuam disponíveis para consulta."
				/>
			</div>
			<h3 className="themed:font-brand-heading themed:font-display">
				Confirmar depois de conversar
			</h3>
			<p>
				O carrossel permite alternar os pedidos; a lista ajuda a escolher
				diretamente uma conversa. Ligar e confirmar são ações separadas, para
				que o status represente o retorno que aconteceu.
			</p>
			<p>
				O app também oferece instalação no celular. Quando a conexão oscila,
				explica a recuperação e preserva as conversas já carregadas.
			</p>
		</>
	);
}
