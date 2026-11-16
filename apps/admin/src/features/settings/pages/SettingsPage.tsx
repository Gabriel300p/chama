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
				<h1 className="font-display text-[28px] font-[550] tracking-tight sm:text-[32px]">
					Configurações
				</h1>
				<p className="mt-2 text-sm text-muted-foreground">
					Organize a operação e ajuste sua área de trabalho.
				</p>
			</header>
			<div className="mb-7 flex items-start gap-3 rounded-xl bg-[var(--chama-ui-support-background)]/25 p-4 text-sm">
				<InfoIcon className="mt-0.5 size-5 shrink-0 text-[var(--chama-ui-info)]" />
				<p className="text-muted-foreground">
					{service.subscribe
						? "A pausa bloqueia novos envios da loja para todas as pessoas nesta demonstração. Disponibilidade e tempo de atenção permanecem até reiniciar a demonstração ou o serviço; preferências da tabela ficam salvas neste navegador."
						: "A disponibilidade é simulada neste Admin e ainda não altera o app da loja. Pausas e tempo de atenção reiniciam ao recarregar; preferências da tabela ficam salvas neste navegador."}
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
