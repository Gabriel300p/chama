import { useContactRuntime, useContacts } from "@chama/data";
import { Participants } from "@chama/domain";
import { Brand, Feedback } from "@chama/ui";
import { ServiceNotice } from "@chama/ui/composites";
import { InstallApp } from "./InstallApp";
import { Workspace } from "./Workspace";

function App() {
	const pair =
		Participants.find(
			(p) => p.id === new URLSearchParams(location.search).get("participant"),
		) ?? Participants[0];
	const query = useContacts();
	const { connection, service } = useContactRuntime();
	return (
		<div className="courier-app">
			<a className="skip-link" href="#content">
				Pular para conteúdo
			</a>
			<header className="courier-header">
				<Brand href={import.meta.env.BASE_URL} />
				<InstallApp />
				<span>{pair.courier.split(" ")[0]}</span>
			</header>
			<ServiceNotice
				status={connection}
				isolated={!service.subscribe}
				onRestart={() => void service.renewSession?.().catch(() => {})}
			/>
			{query.data ? (
				<Workspace
					pair={pair}
					contacts={query.data.filter((c) => c.storeId === pair.id)}
				/>
			) : (
				<main id="content" className="courier-main">
					<h1>Seus contatos</h1>
					<Feedback
						loading={query.isPending}
						error={query.isError}
						retry={() => void query.refetch()}
					/>
				</main>
			)}
			<footer className="courier-review-footer">
				<a
					className="courier-review-link"
					href={`${import.meta.env.BASE_URL}__demo`}
				>
					Demonstração
				</a>
			</footer>
		</div>
	);
}
export { App };
