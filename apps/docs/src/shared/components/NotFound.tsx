import { Link } from "@tanstack/react-router";

function NotFound() {
	return (
		<section
			className={
				"docs-not-found [&_a]:text-(--docs-link) [&_a]:underline [&_a]:underline-offset-4 min-h-[60vh] [&_p]:my-6"
			}
		>
			<h1 className="max-760:text-size-2xl themed:font-brand-heading themed:font-display">
				Página não encontrada
			</h1>
			<p>Este endereço não faz parte da Central do Produto.</p>
			<Link to="/">Voltar ao Product Case</Link>
		</section>
	);
}
export { NotFound };
