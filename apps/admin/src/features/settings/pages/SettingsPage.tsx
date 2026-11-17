import { useAdminOperationSettings, useContactRuntime } from "@chama/data";
import { Button } from "@chama/ui/primitives";
import { InfoIcon } from "@phosphor-icons/react";
import { SettingsWorkspace } from "./SettingsWorkspace";

function SettingsPage() {
	const { service } = useContactRuntime();
	const query = useAdminOperationSettings();
	return (
		<>
			<header className="mb-7">
				<h1 className="max-760:text-size-2xl themed:font-brand-heading themed:font-display font-display text-[28px] font-[650] tracking-tight sm:text-[32px]">
					Configurações
				</h1>
				<p className="mt-2 text-sm text-muted-foreground">
					Gerencie lojas e ajustes da plataforma.
				</p>
			</header>
			<div className="mb-7 flex items-start gap-3 rounded-2xl bg-admin-cool p-4 text-sm">
				<InfoIcon
					aria-hidden="true"
					className="mt-0.5 size-5 shrink-0 rounded-full bg-admin-teal p-0.5 text-admin-cream"
				/>
				<p className="text-muted-foreground">
					{service.subscribe
						? "Pausas e tempo de atenção são compartilhados entre os apps desta demonstração e valem para a sessão."
						: "Pausas e atenção são simuladas somente neste Admin e reiniciam ao recarregar."}
				</p>
			</div>
			{query.isPending && (
				<p
					className="rounded-2xl bg-card p-8 text-sm text-muted-foreground"
					aria-live="polite"
					aria-busy="true"
				>
					Carregando configurações…
				</p>
			)}
			{query.isError && (
				<div role="alert" className="mb-5 rounded-2xl bg-card p-6">
					<p>Não foi possível carregar as configurações.</p>
					<Button
						variant="outline"
						className="mt-4 min-h-12"
						disabled={query.isFetching}
						onClick={() => void query.refetch()}
					>
						Tentar novamente
					</Button>
				</div>
			)}
			{query.data && <SettingsWorkspace settings={query.data} />}
		</>
	);
}
export { SettingsPage };
