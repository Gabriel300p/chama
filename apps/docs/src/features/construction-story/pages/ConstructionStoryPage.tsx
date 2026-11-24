import sourcesUrl from "../../../../../../docs/presentation/sources.json?url&no-inline";
import storyUrl from "../../../../../../docs/presentation/story.json?url&no-inline";
import { DocPage } from "../../../app/pages/DocPage/DocPage";
import { ConstructionTimeline } from "../components/ConstructionTimeline";
import { InitialDocuments } from "../components/InitialDocuments";
import { SourceMaterials } from "../components/SourceMaterials";

export function ConstructionStoryPage() {
	return (
		<DocPage
			category="Apresentação / Minha contribuição"
			title="Como construí o Chama."
			description="Do PDF do teste às revisões do produto. Uma narrativa do que eu direcionei, questionei e refinei com apoio de IA, ligada aos documentos, conversas e commits de cada etapa."
			sections={[
				{
					id: "materiais",
					title: "O ponto de partida, à mão",
					content: <SourceMaterials />,
				},
				{
					id: "passo-a-passo",
					title: "As decisões que conduziram a construção",
					content: (
						<>
							<p className="mb-8">
								A linha do tempo seleciona seis momentos para apresentar minha
								contribuição. O primeiro reúne o relato desta preparação e os
								arquivos iniciais do Git. Os demais cruzam pedidos e feedbacks
								registrados no Codex com a implementação correspondente.
							</p>
							<ConstructionTimeline />
						</>
					),
				},
				{
					id: "documentos-iniciais",
					title: "Leia as primeiras documentações",
					content: <InitialDocuments />,
				},
				{
					id: "fala",
					title: "Como contar esse percurso",
					content: (
						<>
							<p>
								“Comecei organizando as instruções do teste para que o contexto
								ficasse fácil de consultar durante a construção. Transformei o
								briefing em requisitos, regras, fluxos e critérios de aceite.
								Depois pedi uma primeira versão funcional e fui avaliando o
								resultado. Quando o mock limitava a demonstração, direcionei a
								integração dos apps. Quando a confirmação deixava dúvidas,
								questionei a regra e defini a decisão da Loja. A IA apoiou a
								exploração e a execução. Minha contribuição aparece nas
								prioridades, nas perguntas e nos refinamentos que conduziram o
								produto.”
							</p>
							<p className="mt-5">
								Use como ponto de partida e adapte à sua voz. Para ensaiar
								tempo, perguntas e fechamento, abra a&nbsp;
								<a href="/preparacao-wefit">Preparação WeFit</a>.
							</p>
						</>
					),
				},
				{
					id: "fontes",
					title: "Como esta história foi reconstruída",
					content: (
						<>
							<p>
								Os cinco arquivos iniciais foram recuperados byte a byte do
								commit ad15a2f, de 12/11/2026. O PDF preserva o arquivo original
								do desafio. Os trechos das conversas são falas de Gabriel
								conferidas nos registros locais do Codex, com data e referência
								de origem. As falas foram selecionadas sem corrigir sua redação.
							</p>
							<p>
								A narrativa é uma síntese para apresentação, sem transcrição
								integral das sessões. Um pedido registra intenção e um commit
								registra uma mudança. A autoria do commit, isoladamente, não
								descreve quem tomou cada decisão ou escreveu cada linha. O&nbsp;
								<a href="/engineering/process">processo de construção</a>{" "}
								detalha as evidências e os limites do uso de IA.
							</p>
							<div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
								<a href={sourcesUrl} download="fontes-materiais-chama.json">
									Baixar origens e hashes dos materiais
								</a>
								<a href={storyUrl} download="percurso-chama.json">
									Baixar referências da linha do tempo
								</a>
							</div>
						</>
					),
				},
			]}
		/>
	);
}
