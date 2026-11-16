import {
	useAdminOperationSettings,
	useContactRuntime,
	useContacts,
	usePushTarget,
} from "@chama/data";
import { Participants } from "@chama/domain";
import { HttpPushService } from "@chama/transport";
import { ServiceNotice } from "@chama/ui/composites";
import { Workspace } from "./Workspace";
import { WorkspaceSkeleton } from "./WorkspaceSkeleton";

const pushService = new HttpPushService();
function App() {
	const pair =
		Participants.find(
			(p) => p.id === new URLSearchParams(location.search).get("participant"),
		) ?? Participants[0];
	const query = useContacts();
	const settings = useAdminOperationSettings();
	const { connection, service } = useContactRuntime();
	const params = new URLSearchParams(location.search);
	const targetId = service.subscribe ? params.get("contact") : null;
	const operation = service.subscribe ? params.get("operation") : null;
	const target = usePushTarget(pushService, operation, targetId);
	const opening = !!targetId && !!operation && target.isPending;
	const loading = (!query.data && !query.isError) || opening;
	return (
		<div className="courier-app">
			<a className="skip-link" href="#content">
				Pular para conteúdo
			</a>
			{!(loading && connection === "connecting") && (
				<ServiceNotice status={connection} isolated={!service.subscribe} />
			)}
			{target.data && !target.data.valid && (
				<output className="courier-error">
					{target.data.reason === "expired"
						? "Este aviso pertence a uma demonstração que já terminou."
						: "Esta solicitação não está mais disponível."}{" "}
					Seus contatos atuais aparecem abaixo.
				</output>
			)}
			{target.isError && (
				<div role="alert" className="courier-error">
					Não foi possível abrir a solicitação deste aviso.{" "}
					<button type="button" onClick={() => void target.refetch()}>
						Tentar novamente
					</button>
				</div>
			)}
			{query.data && !opening ? (
				<>
					{query.isError && (
						<div className="courier-error" role="alert">
							Não conseguimos atualizar. Você está vendo a última consulta.{" "}
							<button type="button" onClick={() => void query.refetch()}>
								Tentar novamente
							</button>
						</div>
					)}
					<Workspace
						key={pair.courierId}
						pair={pair}
						initialContactId={
							target.data?.valid ? target.data.contactId : undefined
						}
						threshold={settings.data?.attentionMinutes ?? 15}
						contacts={query.data.filter((c) => c.courierId === pair.courierId)}
					/>
				</>
			) : loading ? (
				<WorkspaceSkeleton />
			) : (
				<main id="content" className="courier-loading">
					<h1>Seus contatos</h1>
					<div role="alert">
						<p>Não foi possível carregar seus contatos.</p>
						<button type="button" onClick={() => void query.refetch()}>
							Tentar novamente
						</button>
					</div>
				</main>
			)}
		</div>
	);
}
export { App };
