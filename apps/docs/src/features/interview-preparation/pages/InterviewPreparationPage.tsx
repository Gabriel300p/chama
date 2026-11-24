import { DocPage } from "../../../app/pages/DocPage/DocPage";
import { DocumentContent } from "../../../shared/components/DocumentContent/DocumentContent";
import { demoOrigin, ProductApps } from "../../../shared/content/product-apps";
import { PracticeWorkspace } from "../components/PracticeWorkspace";
import { DefenseQuestions, PreparationSections } from "../content";

const ReadingSections = PreparationSections.map(({ markdown, ...section }) => ({
	...section,
	content: <DocumentContent markdown={markdown} />,
}));

function InterviewPreparationPage() {
	return (
		<DocPage
			category="Preparação / WeFit / Engenharia de Produto"
			title="Preparar a conversa. Sustentar as escolhas."
			description="Um espaço de treino para apresentar o Chama, discutir decisões e chegar à última etapa com exemplos concretos. Roteiro, perguntas e próximos passos para 26 de novembro."
			sections={[
				ReadingSections[0],
				{
					id: "pratica",
					title: "Seu próximo ensaio",
					content: <PracticeWorkspace />,
				},
				ReadingSections[1],
				{
					...ReadingSections[2],
					content: (
						<>
							<div className="mb-6 flex flex-wrap gap-x-6 gap-y-3">
								{ProductApps.map((app) => (
									<a
										key={app.key}
										href={demoOrigin(app)}
										target="_blank"
										rel="noreferrer"
										className="inline-flex min-h-11 items-center gap-2 font-semibold"
										aria-label={`Abrir ${app.name} em nova aba`}
									>
										Abrir {app.name} ↗
									</a>
								))}
							</div>
							{ReadingSections[2].content}
						</>
					),
				},
				ReadingSections[3],
				{
					id: "defesa",
					title: "Perguntas para treinar a defesa",
					content: (
						<>
							<p className="mb-6">
								Responder em voz alta antes de abrir a sugestão. Os tópicos
								abaixo orientam o treino e precisam refletir o que você consegue
								explicar e demonstrar.
							</p>
							<div className="divide-y divide-border">
								{DefenseQuestions.map((item, index) => (
									<details key={item.question} className="group py-2">
										<summary className="min-h-12 cursor-pointer rounded-lg py-3 pr-3 text-base font-semibold leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
											<span className="ml-1 mr-2 text-sm font-normal text-muted-foreground">
												{String(index + 1).padStart(2, "0")}
											</span>
											{item.question}
										</summary>
										<div className="pb-5 pt-2">
											<p>{item.answer}</p>
											<p className="mt-3">
												<a href={item.path}>Consultar evidência no Chama →</a>
											</p>
										</div>
									</details>
								))}
							</div>
						</>
					),
				},
				...ReadingSections.slice(4),
			]}
		/>
	);
}

export { InterviewPreparationPage };
