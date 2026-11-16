import { SharedDemoPage } from "./SharedDemoPage";

function AdminDemoPage() {
	return (
		<SharedDemoPage>
			<section>
				<h2>Cenários locais de configurações</h2>
				<p>
					Estes cenários simulam apenas o Admin. O acesso normal usa as
					configurações compartilhadas pela API.
				</p>
				<nav className="demo-apps">
					{[
						["normal", "Configurações iniciais"],
						["read-error", "Falha de leitura com nova tentativa"],
						["save-error", "Falha na primeira alteração"],
						["slow", "Alteração com processamento lento"],
					].map(([value, label]) => (
						<a
							key={value}
							href={`${import.meta.env.BASE_URL}configuracoes?settingsScenario=${value}`}
						>
							{label}
						</a>
					))}
				</nav>
			</section>
		</SharedDemoPage>
	);
}
export { AdminDemoPage };
