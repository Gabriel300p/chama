import "./styles.css";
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
		<main className="demo-page">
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
			<h1>Três experiências. Os mesmos contatos.</h1>
			<p>
				{isolated
					? "Cenário local isolado: alterações aqui não afetam a sessão compartilhada. Recarregar restaura este cenário."
					: "Demonstração compartilhada: os três apps usam os mesmos dados fictícios, com atualização automática. Recarregar preserva os registros enquanto o serviço estiver rodando."}
			</p>
			<nav className="demo-apps">
				<a href={appUrl(4320, 17443)}>Portal da loja ↗</a>
				<a href={appUrl(4321, 21443)}>Entregador ↗</a>
				<a href={appUrl(4322, 20443)}>Operação ↗</a>
			</nav>
			<label htmlFor="demo-pair">Dupla de demonstração</label>
			<select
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
			<h2>Cenários locais isolados</h2>
			<nav className="demo-apps">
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
