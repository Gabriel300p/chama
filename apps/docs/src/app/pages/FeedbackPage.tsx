import { Link } from "@tanstack/react-router";
import { FeedbackPlayground } from "../../shared/components/FeedbackPlayground";
import { ComponentDocPage } from "./ComponentDocPage";

function FeedbackPage() {
	return (
		<ComponentDocPage
			name="Feedback"
			description="Composição real para carregamento, falha e ausência de contatos, com recuperação quando fornecida pelo fluxo."
			usage="Use na região de consulta quando for preciso explicar a espera, a falha ou a ausência de contatos. Diferencie ausência geral de contatos e uma combinação de filtros sem resultados; a composição atual permite mudar o título vazio, mas mantém a descrição padrão."
			demo={<FeedbackPlayground />}
			variants={[
				"loading tem prioridade e mostra texto de carregamento e skeletons.",
				"error mostra alerta e, se retry existir, Button para tentar novamente.",
				"empty personaliza o título de vazio. Sem loading/error, o componente apresenta o estado vazio.",
				"A demonstração controla estados localmente e não executa consulta ao serviço.",
			]}
			accessibility={[
				"Carregamento usa aria-live polite e aria-busy true.",
				"Erro usa role alert; o botão de recuperação é o Button real.",
				"O vazio não possui anúncio automático próprio. A composição do fluxo controla quando comunicar mudanças.",
				"O componente não move foco, agenda nova consulta nem define uma política de retry.",
			]}
			properties={[
				[
					"loading",
					"undefined",
					"Exibe carregamento, com prioridade sobre os demais estados",
				],
				["error", "undefined", "Exibe alerta de falha"],
				[
					"empty",
					"Nenhum contato por aqui",
					"Título do estado vazio; descrição permanece a existente",
				],
				[
					"retry",
					"undefined",
					"Callback opcional; exibe Tentar novamente apenas no erro",
				],
			]}
			related={
				<p>
					<Link to="/patterns/states" hash="diagram-S03">
						Consulta válida, falha e recuperação no S03
					</Link>{" "}
					· <Link to="/patterns/admin-follow-up">Consulta filtrada no F04</Link>
				</p>
			}
		/>
	);
}
export { FeedbackPage };
