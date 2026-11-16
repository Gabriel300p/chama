import { Link } from "@tanstack/react-router";
import { BacklogGroups } from "../content/backlog";
import { DocPage } from "../DocPage";
import { BacklogEntry } from "./BacklogEntry";

function BacklogPage() {
	return (
		<DocPage
			category="Produto / Backlog"
			title="Backlog e evoluções"
			description="Oportunidades para continuar o Chama, com contexto, dependências e perguntas em aberto. Sem prioridade, prazo ou compromisso de implementação."
			sections={[
				{
					id: "leitura",
					title: "Como ler este backlog",
					content: (
						<>
							<p>
								Cada ficha separa a intenção futura do que existe hoje.
								Benefícios são expectativas a investigar. A ordem é temática,
								não uma sequência de implementação. Alinhamento de 16/11/2026.
							</p>
							<p>
								A confirmação pelas duas partes é uma evolução proposta: nos
								apps atuais, o entregador ainda confirma a conversa. Registrar
								esta ideia não muda a regra em funcionamento.
							</p>
							<p>
								<Link to="/product/delivery">Consultar a entrega atual</Link>
								{" · "}
								<Link to="/product/decisions">Entender as decisões</Link>
							</p>
						</>
					),
				},
				...BacklogGroups.map((group) => ({
					id: group.id,
					title: group.title,
					content: (
						<>
							<p className="mb-8 text-muted-foreground">{group.description}</p>
							{group.items.map((item) => (
								<BacklogEntry key={item.id} item={item} />
							))}
						</>
					),
				})),
				{
					id: "limites",
					title: "Limites do protótipo e manutenção",
					content: (
						<>
							<p>
								Mapas, rastreamento, cálculo de rotas e avaliação do entregador
								continuam fora do recorte. A ausência desses recursos não os
								transforma automaticamente em itens de backlog.
							</p>
							<p>
								B01–B08 preservam os identificadores da matriz histórica.
								Perfis, orientação e temas foram consolidados em B01, B04 e B06;
								B09 e B10 registram confirmação bilateral e chat. Validação,
								preparação operacional e frentes existentes têm grupos próprios.
							</p>
							<p>
								Ao retomar um item, conferir implementação e evidências antes de
								definir seu próximo passo. As perguntas abertas pertencem ao
								detalhamento futuro de cada evolução.
							</p>
						</>
					),
				},
			]}
		/>
	);
}

export { BacklogPage };
