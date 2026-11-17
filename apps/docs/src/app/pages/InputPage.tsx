import { Link } from "@tanstack/react-router";
import { InputPlayground } from "../../shared/components/InputPlayground";
import { ComponentDocPage } from "./ComponentDocPage";

function InputPage() {
	return (
		<ComponentDocPage
			name="Input"
			description="Campo de entrada nativo com variantes de apresentação, tamanhos e composição com ícones."
			usage="Use para referência, telefone, busca e outros dados curtos. Rótulo, descrição e validação são responsabilidades da composição; Input não consulta pedidos nem contém regras de negócio."
			demo={<InputPlayground />}
			variants={[
				"Variantes: default, form, search, login e filled; padrão default.",
				"Tamanhos: sm, md, lg e login; padrão md.",
				"Valor, placeholder, disabled, readOnly e aria-invalid usam atributos nativos encaminhados ao input.",
				"leftIcon e rightIcon aceitam conteúdo React. O ícone direito é um botão com nome e ação próprios.",
			]}
			accessibility={[
				"Associe um label por id/htmlFor e mensagens por aria-describedby.",
				"Indique erro com texto e aria-invalid; o componente não cria a mensagem nem a validação.",
				"rightIconAriaLabel identifica o botão direito. Desabilitar o campo não desabilita automaticamente esse botão: a composição deve tratar o caso.",
				"O ref é encaminhado ao input, permitindo foco pelo formulário. A demonstração usa o mesmo componente dos apps.",
			]}
			properties={[
				["variant", "default", "default | form | search | login | filled"],
				["size", "md", "sm | md | lg | login"],
				["leftIcon / rightIcon", "—", "Conteúdo React para ícones opcionais"],
				[
					"rightIconAriaLabel / onRightIconClick",
					"—",
					"Nome acessível e ação do botão direito",
				],
				[
					"Atributos nativos e ref",
					"—",
					"Encaminhados ao input; size nativo substituído pelo tamanho visual",
				],
			]}
			related={
				<p>
					<Link to="/patterns/contact-request">
						Preenchimento e validação no F01
					</Link>{" "}
					· <Link to="/patterns/admin-follow-up">Busca e filtros no F04</Link>
				</p>
			}
		/>
	);
}
export { InputPage };
