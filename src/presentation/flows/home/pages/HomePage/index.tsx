import { AppShell } from "#/presentation/components/AppShell";
import { useChama } from "#/presentation/hooks/useChama";
import { JourneyCard } from "../../../contacts/components/JourneyCard";
import { RecentRequests } from "../../../contacts/components/RecentRequests";
import { RequestForm } from "../../../contacts/components/RequestForm";

function HomePage() {
	const { settings } = useChama();
	return (
		<AppShell profile="solicitante">
			<div className="page-heading">
				<div>
					<p className="eyebrow">
						OLÁ, {settings.storeName.toLocaleUpperCase("pt-BR")}
					</p>
					<h1>
						Uma entrega tranquila
						<br />
						começa com um <em>chama.</em>
					</h1>
					<p>
						Precisa falar com o entregador? Peça um retorno e a gente faz a
						ponte.
					</p>
				</div>
				<span className="heading-stamp">
					<span />
					Mais perto de resolver.
				</span>
			</div>
			<div className="request-layout">
				<RequestForm />
				<JourneyCard />
			</div>
			<RecentRequests />
		</AppShell>
	);
}

export default HomePage;
