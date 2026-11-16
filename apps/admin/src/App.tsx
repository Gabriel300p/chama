import { appPathname } from "@chama/config/navigation";
import { useContactRuntime, useContacts } from "@chama/data";
import { Participants } from "@chama/domain";
import { Button, ContactDetail, DashboardShell, Feedback } from "@chama/ui";
import { ServiceNotice } from "@chama/ui/composites";
import { ArrowClockwiseIcon } from "@phosphor-icons/react";
import { useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { Activity } from "./Activity";
import { ContactsPage } from "./ContactsPage";
import { Dashboard } from "./Dashboard";
import { DemoPage } from "./DemoPage";
import { useFilters } from "./hooks/useFilters";
import { PeriodPicker } from "./PeriodPicker";
import { Sidebar } from "./Sidebar";

const Titles = {
	overview: "Visão geral",
	contacts: "Contatos",
	activity: "Atividade",
};
const Descriptions = {
	overview: "Um olhar sobre os retornos da sua operação.",
	contacts: "Encontre uma solicitação e acompanhe a conversa.",
	activity: "Veja o que aconteceu, na ordem dos acontecimentos.",
};
function App() {
	const query = useContacts();
	const { connection, service } = useContactRuntime();
	const contacts = query.data ?? [];
	const filter = useFilters(contacts);
	const [collapsed, setCollapsed] = useState(false);
	const [detail, setDetail] = useState<string | null>(null);
	const selected = contacts.find((c) => c.id === detail);
	const path = useRouterState({
		select: (s) => appPathname(s.location.pathname),
	});
	if (path === "/__demo") return <DemoPage />;
	return (
		<>
			<a className="skip-link" href="#admin-content">
				Pular para conteúdo
			</a>
			<DashboardShell
				mainClassName="admin-main"
				sidebar={
					<Sidebar
						view={filter.view}
						collapsed={collapsed}
						toggle={() => setCollapsed((c) => !c)}
					/>
				}
				topBar={
					<header className="admin-topbar">
						<span>Central de operação</span>
						<span className="demo-caption">Dados de demonstração</span>
					</header>
				}
			>
				<div id="admin-content">
					<ServiceNotice
						status={connection}
						isolated={!service.subscribe}
						onRestart={() => void service.renewSession?.().catch(() => {})}
					/>
					<div className="admin-page-heading">
						<div>
							<h1>{Titles[filter.view]}</h1>
							<p>{Descriptions[filter.view]}</p>
						</div>
						<div className="admin-page-actions">
							<PeriodPicker
								value={filter.filters.period}
								change={(period) => filter.update({ period })}
							/>
							<Button
								variant="outline"
								size="icon"
								disabled={query.isFetching}
								onClick={() => void query.refetch()}
								aria-label="Atualizar contatos"
							>
								<ArrowClockwiseIcon size={19} />
							</Button>
						</div>
					</div>
					{!query.data && (query.isPending || query.isError) ? (
						<Feedback
							loading={query.isPending}
							error={query.isError}
							retry={() => void query.refetch()}
						/>
					) : (
						<>
							{filter.view === "overview" && (
								<Dashboard
									contacts={filter.periodContacts}
									allContacts={contacts}
									period={filter.filters.period}
									open={setDetail}
								/>
							)}{" "}
							{filter.view === "contacts" && (
								<ContactsPage
									contacts={filter.visible}
									filters={filter.filters}
									update={filter.update}
									active={filter.active}
									clear={filter.clear}
									open={setDetail}
								/>
							)}{" "}
							{filter.view === "activity" && (
								<Activity
									contacts={contacts}
									period={filter.filters.period}
									full
								/>
							)}
						</>
					)}
					<footer className="review-footer">
						<span>Chama · Operação</span>
						<span>Horários de Brasília</span>
					</footer>
				</div>
			</DashboardShell>
			<ContactDetail
				contact={selected}
				internalPhone={
					Participants.find((p) => p.id === selected?.storeId)?.internalPhone
				}
				close={() => setDetail(null)}
			/>
		</>
	);
}
export { App };
