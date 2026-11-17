import { Link } from "@tanstack/react-router";
import { F01Explorer } from "../../shared/components/F01Explorer";
import { SourceNote } from "../../shared/components/SourceNote";
import { Resources } from "../../shared/content/resources";
import { DocPage } from "./DocPage/DocPage";

function RequestPage() {
	return (
		<DocPage
			wide
			category="Experiência de uso / F01"
			title="Solicitar contato"
			description="Da ocorrência ao pedido de retorno: preenchimento, decisões de validação e recuperação do envio."
			sections={[
				{
					id: "uso",
					title: "Contexto do contato",
					content: (
						<>
							<p>
								A loja solicita retorno de um entregador já vinculado ao
								cenário. O código do pedido é uma referência livre, sem consulta
								externa e sem lista intermediária de entregadores (RN01–RN02). O
								telefone de retorno da loja é distinto do telefone do entregador
								(RN07).
							</p>
							<p>
								O sucesso exige a criação do registro no serviço mockado (RN03).
								Este fluxo especifica o comportamento do produto; a{" "}
								<Link to="/product/delivery">
									versão atual e suas evidências
								</Link>{" "}
								registram a implementação dos apps. Consulte também a{" "}
								<Link to="/product/journey">jornada integrada</Link>.
							</p>
						</>
					),
				},
				{ id: "fluxo", title: "Fluxo completo", content: <F01Explorer /> },
				{
					id: "relacoes",
					title: "Componentes e regras",
					content: (
						<>
							<p>
								O formulário combina campos de texto, telefone de retorno,{" "}
								<Link to="/components/button">Button</Link> e feedback de
								processamento. Os <Link to="/foundations">fundamentos</Link>{" "}
								explicam os tokens e os papéis de cada elemento.
							</p>
							<p>
								As regras RN01–RN04 e RN07, as decisões D05–D08 sobre repetição
								e contato habitual e D29 sobre pausa continuam no{" "}
								<Link to="/rules" hash="source">
									regras.md canônico
								</Link>
								. O diagrama detalha a especificação sem alterar essas decisões.
							</p>
						</>
					),
				},
				{
					id: "fontes",
					title: "Fontes e materiais completos",
					content: (
						<>
							<p>
								Os três desenhos preservam os nós e conexões dos originais do
								draw.io. As notas explicativas mantêm o conteúdo da revisão de
								origem.
							</p>
							<p>
								<a href={Resources.F01.pdf} download>
									Baixar PDF original · Marco 01 v0.4
								</a>{" "}
								·{" "}
								<a href={Resources.F01.zip} download>
									Baixar originais editáveis por assunto
								</a>
							</p>
							<SourceNote
								id="419e735a39f68190af10eef06cf8aa5f"
								label="F01 — Solicitar contato"
								revision="Marco 01 · v0.4"
							/>
						</>
					),
				},
			]}
		/>
	);
}
export { RequestPage };
