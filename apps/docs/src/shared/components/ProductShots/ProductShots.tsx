import admin from "../../../../../../docs/evidence/chama-shared-service/admin.png";
import courier from "../../../../../../docs/evidence/chama-shared-service/entregador.png";
import store from "../../../../../../docs/evidence/chama-shared-service/loja.png";

function ProductShots({
	layout = "montage",
}: {
	layout?: "montage" | "sequence";
}) {
	return (
		<div
			className={
				'product-shots min-w-0 grid gap-6 [&_figure]:min-w-0 [&_figure]:m-0 [&_img]:block [&_img]:w-full [&_img]:h-auto [&_img]:border [&_img]:border-solid [&_img]:border-(--border) [&_img]:rounded-[10px] [&_figcaption]:text-size-xs [&_figcaption]:leading-[1.6] [&_figcaption]:text-(--muted-foreground) [&_figcaption]:pt-3 [&_figcaption_span]:block [&_figcaption_span]:text-(--foreground) [&_figcaption_span]:font-[650] [&_figcaption_span]:mb-0.75 [&[data-layout="montage"]]:grid-cols-[minmax(0,_1fr)_minmax(140px,_0.32fr)] [&[data-layout="montage"]]:items-start [&[data-layout="montage"]]:gap-6 [&[data-layout="montage"]_.product-shot-courier]:col-[2] [&[data-layout="montage"]_.product-shot-courier]:row-[1_/_3] [&[data-layout="montage"]_.product-shot-courier]:mt-12 [&[data-layout="montage"]_.product-shot-admin]:w-[72%] [&[data-layout="montage"]_.product-shot-admin]:ml-auto [&[data-layout="montage"]_.product-shot-admin]:-mt-3 [&[data-layout="sequence"]]:grid-cols-[minmax(0,_1fr)_minmax(130px,_0.4fr)_minmax(0,_1fr)] [&[data-layout="sequence"]]:items-start max-650:[&[data-layout="montage"]]:grid-cols-[minmax(0,_1fr)_minmax(90px,_0.42fr)] max-650:[&[data-layout="montage"]]:gap-3.5 max-650:[&[data-layout="montage"]_.product-shot-courier]:mt-6 max-650:[&[data-layout="montage"]_.product-shot-admin]:w-full max-650:[&[data-layout="montage"]_.product-shot-admin]:mt-0 max-650:[&[data-layout="sequence"]]:grid-cols-1 max-650:[&[data-layout="sequence"]]:gap-8 max-650:[&[data-layout="sequence"]_.product-shot-courier]:w-[min(100%,_280px)] max-650:[&[data-layout="sequence"]_.product-shot-courier]:mx-auto'
			}
			data-layout={layout}
		>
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
