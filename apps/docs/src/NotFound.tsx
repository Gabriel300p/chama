import { Link } from "@tanstack/react-router";

function NotFound() {
	return (
		<section className="docs-not-found">
			<h1>Página não encontrada</h1>
			<p>Este endereço não faz parte da Central do Produto.</p>
			<Link to="/">Voltar ao Product Case</Link>
		</section>
	);
}
export { NotFound };
