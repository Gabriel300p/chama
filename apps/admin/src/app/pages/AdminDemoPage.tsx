const contactScenarios = [
	["normal", "Contatos de exemplo"],
	["empty", "Nenhum contato"],
	["loading", "Carregamento lento"],
	["error", "Falha de consulta"],
	["incoming", "Novo contato após 15 segundos"],
	["long", "Mensagem com 500 caracteres"],
];
const settingsScenarios = [
	["normal", "Configurações iniciais"],
	["read-error", "Falha de leitura com nova tentativa"],
	["save-error", "Falha na primeira alteração"],
	["slow", "Alteração com processamento lento"],
];
function AdminDemoPage() {
	return (
		<main className="mx-auto max-w-3xl space-y-7 px-5 py-10">
			<a
				href={import.meta.env.BASE_URL}
				className="inline-flex min-h-12 items-center text-sm underline underline-offset-4"
			>
				← Voltar ao Admin
			</a>
			<h1 className="max-760:text-size-2xl themed:font-brand-heading themed:font-display font-display text-3xl font-[550]">
				Demonstração do Admin
			</h1>
			<p className="text-sm text-muted-foreground">
				A entrada normal acompanha os contatos da sessão compartilhada. Os
				cenários abaixo usam contatos locais isolados. Os ajustes da plataforma
				e o reinício dos dados ficam em Configurações.
			</p>
			<a
				href={`${import.meta.env.BASE_URL}configuracoes#ajustes-da-plataforma`}
				className="inline-flex min-h-12 items-center underline underline-offset-4"
			>
				Abrir ajustes da plataforma
			</a>
			<section className="rounded-2xl bg-card p-6">
				<h2 className="themed:font-brand-heading themed:font-display font-display text-lg font-[550]">
					Contatos
				</h2>
				<ul className="mt-4 space-y-2">
					{contactScenarios.map(([value, label]) => (
						<li key={value}>
							<a
								className="inline-flex min-h-12 items-center text-sm underline underline-offset-4"
								href={`${import.meta.env.BASE_URL}?scenario=${value}`}
							>
								{label}
							</a>
						</li>
					))}
				</ul>
			</section>
			<section className="rounded-2xl bg-card p-6">
				<h2 className="themed:font-brand-heading themed:font-display font-display text-lg font-[550]">
					Operação
				</h2>
				<p className="mt-2 text-sm text-muted-foreground">
					Os cenários abaixo são locais e isolados. O acesso normal usa as
					configurações compartilhadas pela API.
				</p>
				<ul className="mt-4 space-y-2">
					{settingsScenarios.map(([value, label]) => (
						<li key={value}>
							<a
								className="inline-flex min-h-12 items-center text-sm underline underline-offset-4"
								href={`${import.meta.env.BASE_URL}configuracoes?settingsScenario=${value}`}
							>
								{label}
							</a>
						</li>
					))}
				</ul>
			</section>
		</main>
	);
}
export { AdminDemoPage };
