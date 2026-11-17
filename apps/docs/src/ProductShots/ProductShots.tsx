import admin from "../../../../docs/evidence/chama-shared-service/admin.png";
import courier from "../../../../docs/evidence/chama-shared-service/entregador.png";
import store from "../../../../docs/evidence/chama-shared-service/loja.png";
import "./styles.css";

function ProductShots({
	layout = "montage",
}: {
	layout?: "montage" | "sequence";
}) {
	return (
		<div className="product-shots" data-layout={layout}>
			<figure className="product-shot-store">
				<a
					href={store}
					target="_blank"
					rel="noreferrer"
					aria-label="Ampliar captura do app Loja (nova aba)"
				>
					<img
						src={store}
						width="1440"
						height="1000"
						alt="App da Loja: formulário de pedido de retorno e lista de contatos aguardando"
					/>
				</a>
				<figcaption>
					<span>01 / Loja</span> Contexto para pedir.
				</figcaption>
			</figure>
			<figure className="product-shot-courier">
				<a
					href={courier}
					target="_blank"
					rel="noreferrer"
					aria-label="Ampliar captura do app Entregador (nova aba)"
				>
					<img
						src={courier}
						width="390"
						height="844"
						alt="App do Entregador: mensagem da loja, ação de ligar e confirmação da conversa"
					/>
				</a>
				<figcaption>
					<span>02 / Entregador</span> Clareza para responder.
				</figcaption>
			</figure>
			<figure className="product-shot-admin">
				<a
					href={admin}
					target="_blank"
					rel="noreferrer"
					aria-label="Ampliar captura do app Admin (nova aba)"
				>
					<img
						src={admin}
						width="1440"
						height="1000"
						alt="Admin: indicadores, volume de contatos e acompanhamento das lojas"
						loading="lazy"
					/>
				</a>
				<figcaption>
					<span>03 / Operação</span> Visibilidade para acompanhar.
				</figcaption>
			</figure>
		</div>
	);
}
export { ProductShots };
