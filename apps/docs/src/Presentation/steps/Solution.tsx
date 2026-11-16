import { Link } from "@tanstack/react-router";
import { DemoLinks } from "../../DemoLinks";
import { ProductShots } from "../../ProductShots";

function Solution() {
	return (
		<>
			<ol className="presentation-flow">
				<li>
					<b>01</b> Pedir retorno
				</li>
				<li>
					<b>02</b> Ler e ligar
				</li>
				<li>
					<b>03</b> Confirmar conversa
				</li>
				<li>
					<b>04</b> Acompanhar o registro
				</li>
			</ol>
			<ProductShots layout="sequence" />
			<DemoLinks />
			<details className="presentation-detail">
				<summary>Roteiro para demonstrar ao vivo</summary>
				<ol>
					<li>
						Abra os três apps. São demonstrações privadas pelo Tailscale, com
						dados fictícios.
					</li>
					<li>Na Loja, envie uma referência nova e uma mensagem curta.</li>
					<li>
						No Entregador, encontre o mesmo contato e mostre o contexto. A ação
						de ligar abre o discador; a ligação não é realizada pelo app.
					</li>
					<li>
						Confirme a conversa e observe a atualização na Loja e no Admin.
					</li>
				</ol>
				<p>
					O servidor guarda os dados em memória. Recarregar o navegador preserva
					a sessão; reiniciar o serviço restaura os exemplos. Os cenários de
					demonstração explícitos são isolados.
				</p>
			</details>
			<Link
				className="inline-block py-3 text-sm leading-relaxed text-brand-link underline underline-offset-4 transition-colors duration-160 ease-action hover:text-foreground motion-reduce:transition-none"
				to="/product/journey"
			>
				Aprofundar na jornada e nos estados →
			</Link>
		</>
	);
}
export { Solution };
