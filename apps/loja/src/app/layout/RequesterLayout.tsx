import { appPathname } from "@chama/config/navigation";
import { useContactRuntime } from "@chama/data";
import { ServiceNotice } from "@chama/ui/composites";
import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import {
	RequestDetails,
	useRequesterController,
	WorkspaceContext,
} from "../../features/requests";
import { Header } from "./Header";
import { LayoutStyles } from "./styles";

function RequesterLayout() {
	const workspace = useRequesterController();
	const { connection, service } = useContactRuntime();
	const history = useRouterState({
		select: (state) => appPathname(state.location.pathname) === "/contatos",
	});
	return (
		<WorkspaceContext.Provider value={workspace}>
			<a className="skip-link" href="#content">
				Pular para conteúdo
			</a>
			<Header store={workspace.pair.store} />

			<main id="content" tabIndex={-1} className={LayoutStyles.main}>
				<div className={LayoutStyles.heading}>
					<h1 className={LayoutStyles.title}>
						{history ? "Meus contatos" : "Pedir retorno"}
					</h1>
					<p className={LayoutStyles.subtitle}>
						{history
							? "Acompanhe suas solicitações, do envio à conversa."
							: "Conte o que precisa e peça um retorno ao entregador."}
					</p>
				</div>
				<ServiceNotice
					status={connection}
					isolated={!service.subscribe}
					onRestart={() => void service.renewSession?.().catch(() => {})}
				/>
				<Outlet />
				<footer className={LayoutStyles.footer}>
					<span>Chama · {workspace.pair.store}</span>
					<Link to="/__demo" search={workspace.search}>
						Dados de demonstração
					</Link>
				</footer>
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
