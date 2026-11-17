import { appPathname } from "@chama/config/navigation";
import { useContactRuntime } from "@chama/data";
import { ServiceNotice } from "@chama/ui/composites";
import { Outlet, useRouterState } from "@tanstack/react-router";
import {
	RequestDetails,
	useRequesterController,
	WorkspaceContext,
} from "../../features/requests/index";
import { Header } from "./Header";
import { PageEntrance } from "./PageEntrance";

function RequesterLayout() {
	const workspace = useRequesterController();
	const { connection, service } = useContactRuntime();
	const history = useRouterState({
		select: (state) => appPathname(state.location.pathname) === "/contatos",
	});
	return (
		<WorkspaceContext.Provider value={workspace}>
			<a
				className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-foreground focus:px-5 focus:py-3 focus:text-background"
				href="#content"
			>
				Pular para conteúdo
			</a>
			<Header store={workspace.pair.store} />
			<main
				id="content"
				tabIndex={-1}
				className="mx-auto w-full max-w-[1264px] px-4 pb-6 pt-8 md:px-8 md:pt-10"
			>
				<div className="mb-7 space-y-2">
					<h1 className="max-760:text-size-2xl themed:font-brand-heading themed:font-display font-display text-4xl font-medium leading-tight tracking-tight">
						{history
							? "Meus contatos"
							: workspace.selected
								? "Seu chama, de perto."
								: "Pedir retorno"}
					</h1>
					<p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
						{history
							? "Acompanhe suas solicitações, do envio à conversa."
							: workspace.selected
								? "Acompanhe o contato ou comece uma nova solicitação."
								: "Conte o que precisa e peça um retorno ao entregador."}
					</p>
				</div>
				<ServiceNotice
					status={connection}
					onRestart={() => void service.renewSession?.().catch(() => {})}
				/>
				<PageEntrance identity={history ? "history" : "request"}>
					<Outlet />
				</PageEntrance>
			</main>
			<RequestDetails
				contact={workspace.query.data?.find(
					(contact) => contact.id === workspace.detail,
				)}
				close={() => workspace.open(null)}
			/>
		</WorkspaceContext.Provider>
	);
}
export { RequesterLayout };
