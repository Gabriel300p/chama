import { Link } from "@tanstack/react-router";
import photo from "../../../../../docs/brand/case/assets/photos/loja-editorial-v21.webp";

function Problem() {
	return (
		<div className="presentation-split">
			<div className="presentation-copy">
				<p className="presentation-statement">
					O contato começa no telefone pessoal. O contexto fica pelo caminho.
				</p>
				<p>
					No cenário fictício da WeFind, a loja precisa falar sobre uma entrega.
					O número pessoal do entregador vira o atalho, e a operação perde uma
					visão comum dos pedidos de retorno.
				</p>
				<ul className="presentation-points">
					<li>
						<strong>Loja</strong>
						<span>Precisa pedir retorno sem procurar um número pessoal.</span>
					</li>
					<li>
						<strong>Entregador</strong>
						<span>Precisa entender o pedido antes de ligar.</span>
					</li>
					<li>
						<strong>Operação</strong>
						<span>
							Precisa saber o que está pendente e o que já virou conversa.
						</span>
					</li>
				</ul>
				<Link
					className="inline-block py-3 text-sm leading-relaxed text-brand-link underline underline-offset-4 transition-colors duration-160 ease-action hover:text-foreground motion-reduce:transition-none"
					to="/product/overview"
				>
					Explorar problema e escopo →
				</Link>
			</div>
			<figure className="presentation-photo">
				<img
					src={photo}
					width="1122"
					height="1402"
					alt="Lojista na porta do comércio, em cena criada com IA"
				/>
				<figcaption>
					Cenário ilustrativo criado com IA. O problema vem do briefing, sem
					pesquisa com usuários realizada.
				</figcaption>
			</figure>
		</div>
	);
}
export { Problem };
