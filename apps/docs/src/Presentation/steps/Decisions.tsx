import { Link } from "@tanstack/react-router";

function Decisions() {
	return (
		<>
			<div className="presentation-decisions">
				{[
					[
						"01",
						"Referência livre",
						"O código dá contexto à conversa. Não depende de consultar uma base externa de pedidos.",
						"Menos dependência para solicitar.",
					],
					[
						"02",
						"Destino definido",
						"A loja fala com o entregador vinculado ao cenário. Não escolhe alguém em uma lista intermediária.",
						"Uma decisão a menos no envio.",
					],
					[
						"03",
						"Confirmação humana",
						"Abrir o discador não comprova conversa. Só o entregador declara que falou com a loja.",
						"O estado representa um fato declarado.",
					],
				].map(([number, title, text, consequence]) => (
					<section key={number}>
						<span className="presentation-index">{number}</span>
						<h2>{title}</h2>
						<p>{text}</p>
						<p className="presentation-consequence">{consequence}</p>
					</section>
				))}
			</div>
			<p className="presentation-bottom-note">
				Confirmar conversa não significa resolver a entrega. O Admin acompanha,
				sem confirmar pelo Entregador.
			</p>
			<Link
				className="inline-block py-3 text-sm leading-relaxed text-brand-link underline underline-offset-4 transition-colors duration-160 ease-action hover:text-foreground motion-reduce:transition-none"
				to="/product/decisions"
			>
				Consultar decisões e suas consequências →
			</Link>
		</>
	);
}
export { Decisions };
