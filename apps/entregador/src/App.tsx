import {
	useAdminOperationSettings,
	useContactRuntime,
	useContacts,
	usePushTarget,
} from "@chama/data";
import { Participants } from "@chama/domain";
import { HttpPushService } from "@chama/transport";
import { useMemo } from "react";
import { RecoveryNotice, RecoveryState } from "./Recovery";
import { useRecovery } from "./Recovery/useRecovery";
import { Workspace } from "./Workspace";
import { WorkspaceSkeleton } from "./WorkspaceSkeleton";

const pushService = new HttpPushService();
function App() {
	const pair =
		Participants.find(
			(p) => p.id === new URLSearchParams(location.search).get("participant"),
		) ?? Participants[0];
	const query = useContacts(undefined, { recovery: true });
	const settings = useAdminOperationSettings();
	const { connection, service } = useContactRuntime();
	const params = new URLSearchParams(location.search);
	const targetId = service.subscribe ? params.get("contact") : null;
	const operation = service.subscribe ? params.get("operation") : null;
	const target = usePushTarget(pushService, operation, targetId);
	const opening = !!targetId && !!operation && target.isPending;
	const phase = useRecovery({
		hasData: !!query.data,
		isError: query.isError,
		pending: query.isPending,
		fetching: query.isFetching,
		paused: query.fetchStatus === "paused",
		connection,
	});
	const courierContacts = useMemo(
		() => query.data?.filter((c) => c.courierId === pair.courierId) ?? [],
		[query.data, pair.courierId],
	);
	const retry = () => {
		void query.refetch();
	};
	const recovery = (
		<RecoveryState
			phase={phase}
			retry={retry}
			pending={query.isFetching || query.fetchStatus === "paused"}
		/>
	);
	return (
		<div className="courier-app">
			<a className="skip-link" href="#content">
				Pular para conteúdo
			</a>

			{target.data && !target.data.valid && (
				<output className="courier-target-notice">
					{target.data.reason === "expired"
						? "Este aviso pertence a uma demonstração que já terminou."
						: "Esta solicitação não está mais disponível."}{" "}
					Seus contatos atuais aparecem abaixo.
				</output>
			)}
			{target.isError && (
				<div role="alert" className="courier-target-notice">
					Não foi possível abrir a solicitação deste aviso.{" "}
					<button type="button" onClick={() => void target.refetch()}>
						Tentar novamente
					</button>
				</div>
			)}
			{query.data && !opening ? (
				<Workspace
					key={pair.courierId}
					pair={pair}
					initialContactId={
						target.data?.valid ? target.data.contactId : undefined
					}
					threshold={settings.data?.attentionMinutes ?? 15}
					contacts={courierContacts}
					recovery={
						phase === "reconnecting" || phase === "expired"
							? recovery
							: undefined
					}
					recoveryNotice={
						<RecoveryNotice
							phase={phase}
							retry={retry}
							pending={query.isFetching}
						/>
					}
					unavailable={phase === "expired"}
				/>
			) : phase === "unavailable" || phase === "expired" ? (
				<main id="content" className="courier-recovery-initial">
					{recovery}
				</main>
			) : (
				<>
					<WorkspaceSkeleton />
					{phase === "slow" && (
						<output className="courier-loading-detail">
							Está levando um pouco mais de tempo. Aguardando conexão para
							atualizar suas conversas…
						</output>
					)}
				</>
			)}
		</div>
	);
}
export { App };
