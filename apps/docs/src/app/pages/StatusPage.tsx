import { Link } from "@tanstack/react-router";
import { StatusPlayground } from "../../shared/components/StatusPlayground";
import { ComponentDocPage } from "./ComponentDocPage";

function StatusPage() {
	return (
		<ComponentDocPage
			name="Status"
			description="Situação do contato comunicada por texto e ícone, compartilhada pelas experiências do produto."
			usage="Use para apresentar a situação de atendimento do contato. Abrir o discador, ler, pedir apoio ou registrar ciência não muda essa situação para atendida."
			demo={<StatusPlayground />}
			variants={[
				"pending: Aguardando retorno, com ícone de relógio.",
				"attended: Conversa confirmada, com ícone de confirmação.",
				"A implementação atual não possui variantes para apoio, disponibilidade ou conexão; esses estados têm ciclos próprios.",
			]}
			accessibility={[
				"Texto e ícone acompanham a cor, evitando depender apenas dela.",
				"O componente é um span informativo, sem interação e sem anúncio de atualização próprio.",
				"Quando necessário, a composição deve anunciar uma mudança pertinente; a demonstração usa uma região aria-live.",
			]}
			properties={[
				[
					"status",
					"Obrigatória",
					"pending | attended; determina texto, ícone e tratamento visual",
				],
			]}
			related={
				<p>
					<Link to="/patterns/return-and-confirm">
						Confirmação explícita no F02
					</Link>{" "}
					·{" "}
					<Link to="/patterns/states" hash="diagram-S01">
						Ciclos de contato e apoio no S01
					</Link>{" "}
					·{" "}
					<Link to="/rules" hash="source">
						P01 e D25
					</Link>
				</p>
			}
		/>
	);
}
export { StatusPage };
