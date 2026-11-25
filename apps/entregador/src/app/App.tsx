import {
	useAdminOperationSettings,
	useContactRuntime,
	useContacts,
} from "@chama/data";
import { Participants } from "@chama/domain";
import { useMemo } from "react";
import {
	WorkspaceSession,
	WorkspaceSkeleton,
} from "../features/conversations/index";
import { usePushEntry } from "../features/push/index";
import {
	RecoveryNotice,
	RecoveryState,
	useRecovery,
	useResumeRefresh,
} from "../features/recovery/index";

function App() {
	const pair =
		Participants.find(
			(p) => p.id === new URLSearchParams(location.search).get("participant"),
		) ?? Participants[0];
	const query = useContacts(undefined, { recovery: true });
	const settings = useAdminOperationSettings();
	const { connection, service } = useContactRuntime();
	const entry = usePushEntry(!!service.subscribe);
	const { resuming, refreshing } = useResumeRefresh({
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
		hasData: !!query.data,
		isError: query.isError || (resuming && settings.isError),
		pending: query.isPending,
		fetching: query.isFetching || (resuming && settings.isFetching),
		paused:
			query.fetchStatus === "paused" ||
			(resuming && settings.fetchStatus === "paused"),
		connection,
		refreshing,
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
			pending={query.isFetching || (resuming && settings.isFetching)}
		/>
	);
	return (
		<div
			className={
				"courier-app max-w-120 m-auto bg-(--bg) min-h-[100svh] isolate"
			}
		>
			<a
				className={
					"rounded-lg focus:top-3 skip-link fixed left-3 top-3 transform-[translateY(-180%)] p-3 bg-[#fef3c7] text-[#111] z-100 focus:transform-none"
				}
				href="#content"
			>
				Pular para conteúdo
			</a>

			{entry.notice && (
				<output
					className={
						"courier-target-notice my-2 mx-5.5 py-3 px-3.5 bg-(--surface-raised) text-[#c2cfc8] rounded-[14px] text-size-xs leading-[1.6] [&_button]:min-h-11 [&_button]:underline"
					}
				>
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
				<div
					role="alert"
					className={
						"courier-target-notice my-2 mx-5.5 py-3 px-3.5 bg-(--surface-raised) text-[#c2cfc8] rounded-[14px] text-size-xs leading-[1.6] [&_button]:min-h-11 [&_button]:underline"
					}
				>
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
					recovery={phase === "expired" ? recovery : undefined}
					recoveryNotice={
						<RecoveryNotice
							phase={phase}
							retry={retry}
							pending={query.isFetching || (resuming && settings.isFetching)}
						/>
					}
					unavailable={phase === "expired"}
				/>
			)}
			{(!query.data || entry.opening) &&
				(phase === "unavailable" || phase === "expired" ? (
					<main
						id="content"
						className={
							"courier-recovery-initial pt-[calc(76px_+_env(safe-area-inset-top))]"
						}
					>
						{recovery}
					</main>
				) : (
					<>
						<WorkspaceSkeleton shared={!!service.subscribe} />
						{phase === "slow" && (
							<output
								className={
									"courier-loading-detail my-4 mx-5.5 text-(--muted) text-size-label leading-[1.6]"
								}
							>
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
