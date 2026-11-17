import { FoundationBoard } from "../FoundationPage/FoundationBoard";
import { FoundationLayout } from "../FoundationPage/FoundationLayout";
import { ApplicationPlate } from "../SystemApplications/ApplicationPlate";
import { SystemApplications } from "../SystemApplications/content";

export function LibraryPage() {
	return (
		<FoundationLayout
			label="Em uso"
			title="Um sistema que acompanha a conversa."
			description="Três momentos mostram como cor, tipografia, espaço e interação se combinam no produto: pedir retorno, conversar e acompanhar a operação."
			sections={SystemApplications.map((application) => ({
				id: application.id,
				label: application.app,
			}))}
		>
			{SystemApplications.map((application) => (
				<FoundationBoard
					key={application.id}
					id={application.id}
					number={application.number}
					title={application.title}
					description={application.description}
				>
					<ApplicationPlate application={application} />
				</FoundationBoard>
			))}
		</FoundationLayout>
	);
}
