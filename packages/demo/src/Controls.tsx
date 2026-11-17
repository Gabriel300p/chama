import { Participants } from "@chama/domain";
import { type ReactNode, useState } from "react";

function DemoControls({ children }: { children?: ReactNode }) {
	const runtimeScenario = new URLSearchParams(location.search).get("scenario");
	const isolated = [
		"normal",
		"empty",
		"loading",
		"error",
		"incoming",
		"long",
	].includes(runtimeScenario ?? "");
	const appUrl = (devPort: number, httpsPort: number) => {
		const url = new URL(location.origin);
		if (import.meta.env.VITE_PUBLIC_DEMO === "true") {
			url.pathname =
				devPort === 4320
					? "/loja/"
					: devPort === 4321
						? "/entregador/"
						: "/admin/";
			url.searchParams.set("participant", participant);
			if (runtimeScenario) url.searchParams.set("scenario", runtimeScenario);
			return url.toString();
		}
		url.port =
			location.protocol === "https:"
				? String(httpsPort)
				: String(
						devPort +
							(Number(location.port) >= 4420 && Number(location.port) <= 4424
								? 100
								: 0),
					);
		url.searchParams.set("participant", participant);
		if (runtimeScenario) url.searchParams.set("scenario", runtimeScenario);
		return url.toString();
	};
	const [participant, setParticipant] = useState("esquina");
	return (
		<main
			className={
				"max-w-210 my-16 mx-auto p-8 [&_>_p]:mt-4 [&_>_p]:text-(--muted-foreground) [&_h1]:my-6 [&_h1]:mx-0 [&_h2]:mt-8 [&_label]:block [&_label]:mt-6 [&_label]:mx-0 [&_label]:mb-2 [&_select]:w-full demo-page"
			}
		>
			<a
				href={
					runtimeScenario
						? `${import.meta.env.BASE_URL}?scenario=${runtimeScenario}`
						: import.meta.env.BASE_URL
				}
			>
				← Voltar ao aplicativo
			</a>
			<p className="kicker">Ambiente de revisão</p>
			<h1 className="max-760:text-size-2xl themed:font-brand-heading themed:font-display">
				Três experiências. Os mesmos contatos.
			</h1>
			<p>
				{isolated
					? "Cenário local isolado: alterações aqui não afetam a sessão compartilhada. Recarregar restaura este cenário."
					: "Demonstração compartilhada: os três apps usam os mesmos dados fictícios, com atualização automática. Recarregar preserva os registros enquanto o serviço estiver rodando."}
			</p>
			<nav
				className={
					"[&_a:hover]:border-[#9b402f] flex flex-wrap gap-3 mt-5 [&_a]:block [&_a]:py-3.5 [&_a]:px-5 [&_a]:bg-white [&_a]:border [&_a]:border-solid [&_a]:border-(--border) [&_a]:rounded-[10px] demo-apps"
				}
			>
				<a href={appUrl(4320, 17443)}>Portal da loja ↗</a>
				<a href={appUrl(4321, 21443)}>Entregador ↗</a>
				<a href={appUrl(4322, 20443)}>Operação ↗</a>
			</nav>
			<label htmlFor="demo-pair">Dupla de demonstração</label>
			<select
				className={
					'ui-select in-[[data-chama-theme]]:bg-(--chama-ui-surface) in-[[data-chama-theme]]:text-(--foreground) in-[[data-chama-theme]]:border in-[[data-chama-theme]]:border-solid in-[[data-chama-theme]]:border-(--chama-ui-border-control) in-[[data-chama-theme]]:rounded-lg in-[[data-chama-theme]]:min-h-12 in-[[data-chama-theme]]:focus:border-(--chama-ui-focus) in-[[data-chama-theme]]:focus:outline-2 in-[[data-chama-theme]]:focus:outline-solid in-[[data-chama-theme]]:focus:outline-(--chama-ui-focus) in-[[data-chama-theme]]:focus:outline-offset-3 in-[[data-chama-theme]]:focus:shadow-none in-[[data-chama-theme]]:[&[aria-invalid="true"]]:border-(--chama-ui-error)'
				}
				id="demo-pair"
				value={participant}
				onChange={(e) => setParticipant(e.target.value)}
			>
				{Participants.map((p) => (
					<option key={p.id} value={p.id}>
						{p.store} / {p.courier}
					</option>
				))}
			</select>
			{children}
			<h2 className="themed:font-brand-heading themed:font-display">
				Cenários locais isolados
			</h2>
			<nav
				className={
					"[&_a:hover]:border-[#9b402f] flex flex-wrap gap-3 mt-5 [&_a]:block [&_a]:py-3.5 [&_a]:px-5 [&_a]:bg-white [&_a]:border [&_a]:border-solid [&_a]:border-(--border) [&_a]:rounded-[10px] demo-apps"
				}
			>
				{[
					["normal", "Contatos de exemplo"],
					["empty", "Nenhum contato"],
					["loading", "Carregamento lento"],
					["error", "Falha de consulta"],
					["incoming", "Novo contato após 15 segundos"],
					["long", "Mensagem com 500 caracteres"],
				].map(([value, label]) => (
					<a
						key={value}
						href={`${import.meta.env.BASE_URL}?scenario=${value}&participant=${participant}`}
					>
						{label}
					</a>
				))}
			</nav>
			<p>
				Apenas os cenários acima são locais. O acesso normal usa o serviço
				compartilhado. A identidade visual pertence ao Chama. As configurações
				operacionais do Admin usam a mesma sessão. Apoio integrado continua fora
				desta versão.
			</p>
		</main>
	);
}
export { DemoControls };
