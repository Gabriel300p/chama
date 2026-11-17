import {
	useAdminOperationSettings,
	useContactRuntime,
	useContacts,
} from "@chama/data";
import { Participants } from "@chama/domain";
import { useMemo } from "react";
import { WorkspaceSession } from "../features/conversations/Workspace/WorkspaceSession";
import { WorkspaceSkeleton } from "../features/conversations/WorkspaceSkeleton/WorkspaceSkeleton";
import { usePushEntry } from "../features/push/PushEntry/usePushEntry";
import {
	RecoveryNotice,
	RecoveryState,
} from "../features/recovery/Recovery/index";
import { useRecovery } from "../features/recovery/Recovery/useRecovery";
import { useResumeRefresh } from "../features/recovery/Recovery/useResumeRefresh";

function App() {
	const pair =
		Participants.find(
			(p) => p.id === new URLSearchParams(location.search).get("participant"),
		) ?? Participants[0];
	const query = useContacts(undefined, { recovery: true });
	const settings = useAdminOperationSettings();
	const { connection, service } = useContactRuntime();
	const entry = usePushEntry(!!service.subscribe);
	const resuming = useResumeRefresh({
		contactsAt: query.dataUpdatedAt,
		settingsAt: settings.dataUpdatedAt,
		success: query.isSuccess && settings.isSuccess,
		fetching: query.isFetching || settings.isFetching,
		refresh: () => {
			entry.dismiss();
			void query.refetch();
			void settings.refetch();
		},
	});
	const phase = useRecovery({
		hasData: !!query.data && !resuming,
		isError: query.isError || (resuming && settings.isError),
		pending: query.isPending,
		fetching: query.isFetching || (resuming && settings.isFetching),
		paused: query.fetchStatus === "paused",
		connection,
	});
	const courierContacts = useMemo(
		() => query.data?.filter((c) => c.courierId === pair.courierId) ?? [],
		[query.data, pair.courierId],
	);
	const retry = () => {
		void query.refetch();
		if (resuming) void settings.refetch();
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

			{entry.notice && (
				<output className="courier-target-notice">
					{entry.notice}{" "}
					<button
						type="button"
						onClick={entry.dismiss}
						aria-label="Fechar aviso"
					>
						Fechar
					</button>
				</output>
			)}
			{entry.error && (
				<div role="alert" className="courier-target-notice">
					Não foi possível abrir a solicitação deste aviso.{" "}
					<button type="button" onClick={entry.retry}>
						Tentar novamente
					</button>
				</div>
			)}
			{query.data && !entry.opening && (
				<WorkspaceSession
					key={pair.courierId}
					resuming={resuming}
					pair={pair}
					initialContactId={entry.initialContactId}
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
			)}
			{(!query.data || entry.opening || resuming) &&
				(phase === "unavailable" || phase === "expired" ? (
					<main id="content" className="courier-recovery-initial">
						{recovery}
					</main>
				) : (
					<>
						<WorkspaceSkeleton shared={!!service.subscribe} />
						{phase === "slow" && (
							<output className="courier-loading-detail">
								Está levando um pouco mais de tempo. Aguardando conexão para
								atualizar suas conversas…
							</output>
						)}
					</>
				))}
		</div>
	);
}
export { App };
