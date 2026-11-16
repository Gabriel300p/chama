import { Link } from "@tanstack/react-router";
import report from "../../../../../docs/evidence/chama-shared-service/https-report.json?url&no-inline";
import { DemoLinks } from "../../DemoLinks";

function Evidence() {
	return (
		<>
			<div className="presentation-evidence">
				<section>
					<span className="presentation-index">Construído e verificado</span>
					<h2>O mesmo contato atravessa os três apps.</h2>
					<ul>
						<li>Criação na Loja e atualização no Entregador e no Admin.</li>
						<li>Confirmação explícita e atualização dos registros.</li>
						<li>Reconexão, retry e isolamento dos cenários locais.</li>
						<li>
							Interfaces responsivas, componentes reais e documentação
							navegável.
						</li>
					</ul>
					<a
						className="inline-block py-3 text-sm leading-relaxed text-brand-link underline underline-offset-4 transition-colors duration-160 ease-action hover:text-foreground motion-reduce:transition-none"
						href={report}
						target="_blank"
						rel="noreferrer"
					>
						Consultar relatório técnico ↗
						<span className="sr-only"> (nova aba)</span>
					</a>
				</section>
				<section>
					<span className="presentation-index">Próximo aprendizado</span>
					<h2>Como isso funciona para quem está na operação?</h2>
					<ul>
						<li>
							Avaliar compreensão do envio e da confirmação com os públicos
							reais.
						</li>
						<li>
							Validar leitura e interação do Entregador em contexto de uso.
						</li>
						<li>Concluir a adoção visual da marca nos apps.</li>
						<li>
							Definir persistência e acesso para uma evolução operacional.
						</li>
					</ul>
				</section>
			</div>
			<p className="presentation-bottom-note">
				Os dados são fictícios. Não há pesquisa com usuários, impacto medido,
				notificações externas ou autenticação de produção. O serviço em memória
				é uma demonstração.
			</p>
			<h2>Agora, experimente por até 15 minutos.</h2>
			<ol>
				<li>
					Crie um pedido com referência livre na Loja e confira o mesmo registro
					no Entregador e no Admin.
				</li>
				<li>
					Confirme a conversa pelo Entregador e use o filtro de status no Admin.
				</li>
				<li>
					Pause a loja nas Configurações, tente enviar e retome para usar o
					rascunho preservado.
				</li>
				<li>
					Abra as decisões e registre o que precisaria alinhar com produto:
					destinatários, canal real e acesso.
				</li>
			</ol>
			<p>
				Loja e Admin no computador compartilham os contatos com o Entregador no
				celular, que pode ser instalado e precisa de conexão. Todas as pessoas
				veem a mesma demonstração. Os registros são fictícios.
			</p>
			<DemoLinks />
			<Link
				className="inline-block py-3 text-sm leading-relaxed text-brand-link underline underline-offset-4 transition-colors duration-160 ease-action hover:text-foreground motion-reduce:transition-none"
				to="/product/delivery"
			>
				Explorar entrega, evidências e limites →
			</Link>
		</>
	);
}
export { Evidence };
